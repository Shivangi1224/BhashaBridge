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
