from concurrent.futures import ThreadPoolExecutor
import json
import logging
from pathlib import Path
from threading import Lock
from typing import Any

import httpx

logger = logging.getLogger(__name__)

_MARATHI_MARKERS = ("साठी", "आहे", "हवी", "हवे", "शेतकरी", "योजना", "माझ्या", "मला")
_CACHE_PATH = Path(__file__).resolve().parents[2] / "data" / "translation_cache.json"
_CACHE_LOCK = Lock()
_TRANSLATION_CACHE: dict[str, str] = {}


def _load_cache() -> None:
    if _CACHE_PATH.is_file():
        try:
            data = json.loads(_CACHE_PATH.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                _TRANSLATION_CACHE.update(
                    {str(k): str(v) for k, v in data.items() if isinstance(v, str)}
                )
        except Exception as exc:
            logger.debug("Could not load translation cache: %s", type(exc).__name__)


def _save_cache() -> None:
    try:
        _CACHE_PATH.parent.mkdir(parents=True, exist_ok=True)
        _CACHE_PATH.write_text(
            json.dumps(_TRANSLATION_CACHE, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
    except Exception as exc:
        logger.debug("Could not persist translation cache: %s", type(exc).__name__)


_load_cache()


def _cache_key(text: str, target_lang: str) -> str:
    return f"{target_lang}::{text.strip()}"


def detect_query_language(query: str, explicit_language: str | None) -> str:
    """Resolve the target response language from explicit choice or Unicode script."""
    if explicit_language and explicit_language.strip():
        return explicit_language.strip().lower()

    for ch in query:
        code = ord(ch)
        if 0x0900 <= code <= 0x097F:
            if any(marker in query for marker in _MARATHI_MARKERS):
                return "mr"
            return "hi"
        if 0x0980 <= code <= 0x09FF:
            return "bn"
        if 0x0A00 <= code <= 0x0A7F:
            return "pa"
        if 0x0A80 <= code <= 0x0AFF:
            return "gu"
        if 0x0B00 <= code <= 0x0B7F:
            return "or"
        if 0x0B80 <= code <= 0x0BFF:
            return "ta"
        if 0x0C00 <= code <= 0x0C7F:
            return "te"
        if 0x0C80 <= code <= 0x0CFF:
            return "kn"
        if 0x0D00 <= code <= 0x0D7F:
            return "ml"
        if 0x0600 <= code <= 0x06FF:
            return "ur"

    return "en"


def _translate_single_upstream(cleaned: str, target_lang: str) -> str | None:
    """Try MyMemory first (<=450 chars), then Google GTX fallback."""
    if len(cleaned) <= 450:
        try:
            r = httpx.get(
                "https://api.mymemory.translated.net/get",
                params={"q": cleaned, "langpair": f"en|{target_lang}"},
                timeout=8.0,
            )
            if r.status_code == 200:
                data = r.json()
                translated = (data.get("responseData") or {}).get("translatedText")
                if (
                    isinstance(translated, str)
                    and translated.strip()
                    and "MYMEMORY WARNING" not in translated.upper()
                ):
                    return translated.strip()
        except Exception:
            pass

    try:
        r2 = httpx.post(
            "https://translate.googleapis.com/translate_a/single",
            params={"client": "gtx", "sl": "en", "tl": target_lang, "dt": "t"},
            data={"q": cleaned},
            timeout=8.0,
        )
        if r2.status_code == 200:
            payload = r2.json()
            out = "".join(
                seg[0] for seg in payload[0] if isinstance(seg, list) and seg and seg[0]
            ).strip()
            if out:
                return out
    except Exception:
        pass

    return None


def translate_many(texts: list[str], target_lang: str) -> dict[str, str]:
    """
    Translate unique strings into `target_lang` using persistent cache +
    concurrent upstream calls, with safe English fallback.
    """
    result: dict[str, str] = {}
    if not texts or not target_lang or target_lang == "en":
        return {t: t for t in texts}

    missing: list[str] = []
    with _CACHE_LOCK:
        for raw in texts:
            cleaned = raw.strip()
            if not cleaned:
                result[raw] = raw
                continue
            cached = _TRANSLATION_CACHE.get(_cache_key(cleaned, target_lang))
            if cached is not None:
                result[raw] = cached
            elif raw not in missing:
                missing.append(raw)

    if not missing:
        return result

    newly_translated: dict[str, str] = {}

    def _worker(raw_text: str) -> tuple[str, str | None]:
        return raw_text, _translate_single_upstream(raw_text.strip(), target_lang)

    with ThreadPoolExecutor(max_workers=6) as pool:
        for raw_text, translated in pool.map(_worker, missing):
            if translated:
                newly_translated[raw_text] = translated
                result[raw_text] = translated
            else:
                result[raw_text] = raw_text

    if newly_translated:
        with _CACHE_LOCK:
            for raw_text, translated in newly_translated.items():
                _TRANSLATION_CACHE[_cache_key(raw_text, target_lang)] = translated
            _save_cache()

    return result


def translate_text(text: str, target_lang: str) -> str:
    """Translate a single text string into `target_lang`."""
    return translate_many([text], target_lang).get(text, text)


def _collect_strings(value: Any, out: list[str]) -> None:
    if isinstance(value, str) and value.strip():
        out.append(value)
    elif isinstance(value, list):
        for item in value:
            _collect_strings(item, out)
    elif isinstance(value, dict):
        for k, v in value.items():
            out.append(str(k))
            _collect_strings(v, out)


def _apply_translations(value: Any, mapping: dict[str, str]) -> Any:
    if isinstance(value, str):
        return mapping.get(value, value)
    if isinstance(value, list):
        return [_apply_translations(item, mapping) for item in value]
    if isinstance(value, dict):
        return {
            mapping.get(str(k), str(k)): _apply_translations(v, mapping)
            for k, v in value.items()
        }
    return value


def translate_structured_field(value: Any, target_lang: str) -> Any:
    """Translate list or dict structured scheme fields in a single batch."""
    if value is None or target_lang == "en":
        return value
    strings: list[str] = []
    _collect_strings(value, strings)
    mapping = translate_many(strings, target_lang)
    return _apply_translations(value, mapping)
