import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { UI_TRANSITION_FAST } from "../../animations/motion/transitions";

export interface SchemeCardProps {
  id: number;
  name: string;
  description: string | null;
  categoryName?: string | null;
  state?: string | null;
  officialUrl?: string | null;
  similarityScore?: number;
}

export function SchemeCard({
  id,
  name,
  description,
  categoryName,
  state,
  officialUrl,
  similarityScore,
}: SchemeCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={UI_TRANSITION_FAST}
      className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-navy-primary/35"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {categoryName ? (
              <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-xs font-medium text-navy-primary">
                {categoryName}
              </span>
            ) : null}
            {state ? (
              <span className="rounded-full border border-border-subtle px-2.5 py-0.5 text-xs text-text-secondary">
                {state}
              </span>
            ) : null}
          </div>

          {typeof similarityScore === "number" ? (
            <span
              className="rounded-full bg-indian-green/10 px-2.5 py-0.5 text-xs font-semibold text-indian-green"
              title="Semantic similarity score (does not indicate eligibility)"
            >
              Relevance: {(similarityScore * 100).toFixed(0)}%
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-navy-primary">
          <Link to={`/schemes/${id}`} className="hover:underline">
            {name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm text-text-secondary">
          {description?.trim() || "Official scheme summary is available on the detail page."}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        {officialUrl ? (
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-text-secondary hover:text-navy-primary hover:underline"
          >
            Official portal ↗
          </a>
        ) : (
          <span className="text-xs text-text-secondary">Official link not listed</span>
        )}

        <Link
          to={`/schemes/${id}`}
          className="inline-flex items-center rounded-lg bg-navy-primary px-3.5 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
        >
          View details
        </Link>
      </div>
    </motion.article>
  );
}
