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
    <section className="relative overflow-hidden bg-navy-deep text-surface">
      {/* Authentic Indian architectural photography */}
      <img
        src="/images/hero-india.jpg"
        alt="Sunlit Indian sandstone civic colonnade and public promenade"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Controlled deep navy overlay for strong contrast */}
      <div
        className="absolute inset-0 bg-navy-deep/80"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pt-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={UI_TRANSITION_FAST}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-surface/20 bg-navy-primary/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-surface">
            <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
            <span>One India. Many Languages. Equal Opportunities.</span>
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-surface sm:text-5xl">
            Discover Government Schemes in Your Language
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/90 sm:text-lg">
            Find scholarships, financial assistance, and public welfare opportunities
            using the language you&apos;re most comfortable with.
          </p>

          <div className="mt-8 max-w-2xl text-text-primary">
            <SearchBar
              query={query}
              language={language}
              onQueryChange={setQuery}
              onLanguageChange={setLanguage}
              onSubmit={handleSearchSubmit}
            />
          </div>

          <p className="mt-3 text-xs text-surface/75">
            Supports semantic queries in English, हिन्दी, मराठी, বাংলা, தமிழ், and 18+
            Indian languages. Interface labels are in English.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
