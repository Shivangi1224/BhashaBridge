import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { UI_TRANSITION_FAST } from "../../animations/motion/transitions";
import { SearchBar } from "../search/SearchBar";

export function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string | null>(null);

  function handleSearchSubmit(submittedQuery: string, selectedLang: string | null) {
    const params = new URLSearchParams();
    params.set("q", submittedQuery);
    if (selectedLang) {
      params.set("lang", selectedLang);
    }
    navigate(`/search?${params.toString()}`);
  }

  return (
    <section className="border-b border-border-subtle bg-surface-secondary">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={UI_TRANSITION_FAST}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 text-xs font-semibold text-navy-primary">
            <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
            <span>One India. Many Languages. Equal Opportunities.</span>
          </p>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-primary sm:text-5xl">
            Discover Government Schemes in Your Language
          </h1>

          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            Breaking Language Barriers, One Search at a Time. Search welfare schemes
            using natural language in English, Hindi, Marathi, and other supported
            Indian languages.
          </p>

          <div className="mt-8">
            <SearchBar
              query={query}
              language={language}
              onQueryChange={setQuery}
              onLanguageChange={setLanguage}
              onSubmit={handleSearchSubmit}
            />
          </div>

          <p className="mt-3 text-xs text-text-secondary">
            Supports multilingual search queries across 23 languages. Interface labels
            are currently in English.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
