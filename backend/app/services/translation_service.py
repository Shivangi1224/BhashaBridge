import logging
from typing import Any

import httpx

logger = logging.getLogger(__name__)

_MARATHI_MARKERS = ("साठी", "आहे", "हवी", "हवे", "शेतकरी", "योजना", "माझ्या", "मला")
_TRANSLATION_CACHE: dict[tuple[str, str], str] = {}
_BATCH_SEP = "\n###\n"
_TRANSLATE_ENDPOINT = "https://translate.googleapis.com/translate_a/single"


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


def translate_many(texts: list[str], target_lang: str) -> dict[str, str]:
    """
    Batch-translate unique strings in a single upstream call, using an in-memory
    cache and safe English fallback on network/rate-limit errors.
    """
    result: dict[str, str] = {}
    if not texts or not target_lang or target_lang == "en":
        return {t: t for t in texts}

    missing: list[str] = []
    for raw in texts:
        cleaned = raw.strip()
        if not cleaned:
            result[raw] = raw
            continue
        cached = _TRANSLATION_CACHE.get((cleaned, target_lang))
        if cached is not None:
            result[raw] = cached
        elif raw not in missing:
            missing.append(raw)

    if not missing:
        return result

    try:
        joined = _BATCH_SEP.join(m.strip() for m in missing)
        response = httpx.post(
            _TRANSLATE_ENDPOINT,
            params={"client": "gtx", "sl": "en", "tl": target_lang, "dt": "t"},
            data={"q": joined},
            timeout=10.0,
        )
        if response.status_code == 200:
            payload = response.json()
            translated_joined = "".join(
                seg[0] for seg in payload[0] if isinstance(seg, list) and seg and seg[0]
            )
            parts = [p.strip() for p in translated_joined.split("###")]
            if len(parts) == len(missing):
                for orig, trans in zip(missing, parts):
                    final_text = trans or orig
                    _TRANSLATION_CACHE[(orig.strip(), target_lang)] = final_text
                    result[orig] = final_text
                return result
    except Exception as exc:
        logger.debug("Batch translation fallback (%s): %s", target_lang, type(exc).__name__)

    for orig in missing:
        result[orig] = orig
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
