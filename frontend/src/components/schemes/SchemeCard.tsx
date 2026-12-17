import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { UI_TRANSITION_FAST } from "../../animations/motion/transitions";
import { getSchemeImage } from "../../utils/schemeImages";

export interface SchemeCardProps {
  id: number;
  slug?: string;
  name: string;
  description: string | null;
  categoryName?: string | null;
  state?: string | null;
  officialUrl?: string | null;
  similarityScore?: number;
  lang?: string | null;
}

export function SchemeCard({
  id,
  slug,
  name,
  description,
  categoryName,
  state,
  officialUrl,
  similarityScore,
  lang,
}: SchemeCardProps) {
  const image = getSchemeImage(categoryName, name, slug);
  const detailPath = lang && lang !== "en" ? `/schemes/${id}?lang=${encodeURIComponent(lang)}` : `/schemes/${id}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={UI_TRANSITION_FAST}
      className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-xs transition-colors hover:border-navy-primary/40"
    >
      <Link to={detailPath} className="relative block aspect-video overflow-hidden bg-surface-secondary">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {typeof similarityScore === "number" ? (
          <span
            className="absolute top-3 right-3 rounded-full bg-surface/95 px-2.5 py-1 text-xs font-semibold text-indian-green shadow-xs"
            title="Semantic similarity score (does not indicate eligibility)"
          >
            Relevance: {(similarityScore * 100).toFixed(0)}%
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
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

          <h3 className="mt-3 text-lg font-bold leading-snug text-navy-primary">
            <Link to={detailPath} className="hover:underline">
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
            to={detailPath}
            className="inline-flex items-center rounded-lg bg-navy-primary px-3.5 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
          >
            View details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
