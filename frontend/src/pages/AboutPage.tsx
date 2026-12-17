import { SEARCH_LANGUAGES } from "../utils/languages";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <section>
        <h1 className="text-2xl font-bold tracking-tight text-navy-primary sm:text-3xl">
          About BhashaBridge
        </h1>
        <p className="mt-3 text-base text-text-secondary">
          BhashaBridge is a multilingual Indian government scheme discovery platform
          built to help citizens find relevant public welfare information across
          language barriers.
        </p>
      </section>

      <section className="rounded-2xl border border-border-subtle bg-surface-secondary p-6">
        <h2 className="text-lg font-semibold text-navy-primary">
          How Semantic Discovery Works
        </h2>
        <p className="mt-2 text-sm text-text-secondary">
          Instead of relying solely on exact English keywords, BhashaBridge uses
          multilingual embeddings (configured for BharatGen Param 2 Embedding) and
          vector similarity in PostgreSQL to match natural-language queries with
          verified scheme descriptions.
        </p>
        <p className="mt-2 text-sm text-text-secondary">
          Semantic similarity reflects conceptual relevance only and does not
          independently determine scheme eligibility.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-navy-primary">
          Supported Search Languages ({SEARCH_LANGUAGES.length})
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Search queries support English and India&apos;s 22 scheduled languages.
          Interface navigation remains in English.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SEARCH_LANGUAGES.map((lang) => (
            <span
              key={lang.code}
              className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-navy-primary"
            >
              {lang.nativeLabel} ({lang.name})
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-saffron/40 bg-surface-secondary p-5 text-sm text-text-secondary">
        <strong className="text-navy-primary">Independent Project Disclaimer:</strong>{" "}
        BhashaBridge is an independent educational and hackathon project. It is not
        affiliated with, sponsored by, or endorsed by the Government of India. Always
        verify eligibility, required documents, and deadlines on official portals
        before applying.
      </section>
    </div>
  );
}
