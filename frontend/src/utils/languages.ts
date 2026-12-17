export interface SearchLanguageOption {
  code: string;
  name: string;
  nativeLabel: string;
}

/**
 * Supported semantic search languages (BharatGen Param 2 Embedding 1.4B).
 * Note: Selecting a search language configures the query language metadata;
 * the interface itself remains in English in Phase 4.
 */
export const SEARCH_LANGUAGES: readonly SearchLanguageOption[] = [
  { code: "en", name: "English", nativeLabel: "English" },
  { code: "hi", name: "Hindi", nativeLabel: "हिन्दी" },
  { code: "mr", name: "Marathi", nativeLabel: "मराठी" },
  { code: "bn", name: "Bengali", nativeLabel: "বাংলা" },
  { code: "ta", name: "Tamil", nativeLabel: "தமிழ்" },
  { code: "te", name: "Telugu", nativeLabel: "తెలుగు" },
  { code: "gu", name: "Gujarati", nativeLabel: "ગુજરાતી" },
  { code: "kn", name: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "pa", name: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", nativeLabel: "ଓଡ଼ିଆ" },
  { code: "as", name: "Assamese", nativeLabel: "অসমীয়া" },
  { code: "ur", name: "Urdu", nativeLabel: "اردو" },
  { code: "sa", name: "Sanskrit", nativeLabel: "संस्कृतम्" },
  { code: "ne", name: "Nepali", nativeLabel: "नेपाली" },
  { code: "kok", name: "Konkani", nativeLabel: "कोंकणी" },
  { code: "mai", name: "Maithili", nativeLabel: "मैथिली" },
  { code: "sd", name: "Sindhi", nativeLabel: "سنڌي" },
  { code: "ks", name: "Kashmiri", nativeLabel: "कॉशुर" },
  { code: "doi", name: "Dogri", nativeLabel: "डोगरी" },
  { code: "mni", name: "Manipuri", nativeLabel: "মৈতৈলোন্" },
  { code: "brx", name: "Bodo", nativeLabel: "बड़ो" },
  { code: "sat", name: "Santali", nativeLabel: "ᱥᱟᱱᱛᱟᱲᱤ" },
] as const;

export function getLanguageByCode(code: string | null | undefined): SearchLanguageOption | undefined {
  if (!code) return undefined;
  return SEARCH_LANGUAGES.find((lang) => lang.code === code.toLowerCase());
}

const MARATHI_MARKERS = [
  "साठी",
  "आहे",
  "हवी",
  "हवे",
  "शेतकरी",
  "माझ्या",
  "मला",
  "विद्यार्थ्यांसाठी",
  "शेतकऱ्यांसाठी",
];

/**
 * Detect the likely search language from Unicode script as the user types.
 * Returns null for empty/whitespace-only input.
 */
export function detectInputLanguage(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  for (const ch of trimmed) {
    const code = ch.charCodeAt(0);
    if (code >= 0x0900 && code <= 0x097f) {
      if (MARATHI_MARKERS.some((marker) => trimmed.includes(marker))) {
        return "mr";
      }
      return "hi";
    }
    if (code >= 0x0980 && code <= 0x09ff) return "bn";
    if (code >= 0x0a00 && code <= 0x0a7f) return "pa";
    if (code >= 0x0a80 && code <= 0x0aff) return "gu";
    if (code >= 0x0b00 && code <= 0x0b7f) return "or";
    if (code >= 0x0b80 && code <= 0x0bff) return "ta";
    if (code >= 0x0c00 && code <= 0x0c7f) return "te";
    if (code >= 0x0c80 && code <= 0x0cff) return "kn";
    if (code >= 0x0d00 && code <= 0x0d7f) return "ml";
    if (code >= 0x0600 && code <= 0x06ff) return "ur";
  }

  if (/[a-zA-Z]/.test(trimmed)) {
    return "en";
  }

  return null;
}
