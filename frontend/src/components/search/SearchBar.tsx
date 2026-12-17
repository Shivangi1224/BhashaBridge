import { useRef, useState, type FormEvent } from "react";
import { detectInputLanguage } from "../../utils/languages";
import { LanguageSelector } from "./LanguageSelector";

interface SearchBarProps {
  query: string;
  language: string | null;
  onQueryChange: (value: string) => void;
  onLanguageChange: (language: string | null) => void;
  onSubmit: (query: string, language: string | null) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function SearchBar({
  query,
  language,
  onQueryChange,
  onLanguageChange,
  onSubmit,
  isLoading = false,
  placeholder = "Search schemes in English, हिन्दी, मराठी, বাংলা, தமிழ்...",
}: SearchBarProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const manualSelectionRef = useRef(false);

  function handleQueryInput(nextValue: string) {
    onQueryChange(nextValue);
    if (validationError) setValidationError(null);

    if (!nextValue.trim()) {
      manualSelectionRef.current = false;
      onLanguageChange(null);
      return;
    }

    if (!manualSelectionRef.current) {
      const detected = detectInputLanguage(nextValue);
      if (detected !== language) {
        onLanguageChange(detected);
      }
    }
  }

  function handleManualLanguageChange(nextLang: string | null) {
    manualSelectionRef.current = nextLang !== null;
    onLanguageChange(nextLang);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError("Please enter a search query in any supported language.");
      return;
    }
    if (trimmed.length > 1000) {
      setValidationError("Search query must be 1000 characters or fewer.");
      return;
    }
    setValidationError(null);
    const resolvedLanguage =
      manualSelectionRef.current ? language : (detectInputLanguage(trimmed) ?? language);
    onSubmit(trimmed, resolvedLanguage);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
        <div className="relative flex-1">
          <label htmlFor="bhashabridge-search-input" className="sr-only">
            Search government schemes
          </label>
          <input
            id="bhashabridge-search-input"
            type="search"
            value={query}
            onChange={(e) => handleQueryInput(e.target.value)}
            placeholder={placeholder}
            maxLength={1000}
            className="h-11 w-full rounded-xl border border-border-subtle bg-surface px-4 text-sm text-text-primary placeholder:text-text-secondary focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/20 sm:text-base"
          />
        </div>

        <div className="flex items-stretch gap-2">
          <LanguageSelector value={language} onChange={handleManualLanguageChange} />

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-navy-primary px-5 text-sm font-semibold text-surface transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>

      {validationError ? (
        <p className="mt-2 text-xs font-medium text-saffron" role="alert">
          {validationError}
        </p>
      ) : null}
    </form>
  );
}
