import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/DropdownMenu";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/Tooltip";
import { getLanguageByCode, SEARCH_LANGUAGES } from "../../utils/languages";

interface LanguageSelectorProps {
  value: string | null;
  onChange: (languageCode: string | null) => void;
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  const selected = getLanguageByCode(value);

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Select search query language"
              className="inline-flex h-11 items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface-secondary px-3.5 text-sm font-medium text-navy-primary transition-colors hover:border-navy-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-primary"
            >
              <span className="truncate">
                {selected ? `${selected.nativeLabel} (${selected.code.toUpperCase()})` : "All Languages"}
              </span>
              <svg
                className="h-4 w-4 shrink-0 text-text-secondary"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>
          Search query language (UI remains in English)
        </TooltipContent>
      </Tooltip>

      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => onChange(null)}>
          <span className="font-medium">All Languages (Auto)</span>
          {value === null ? (
            <span className="text-xs font-semibold text-indian-green">Active</span>
          ) : null}
        </DropdownMenuItem>

        {SEARCH_LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onSelect={() => onChange(lang.code)}
          >
            <span>
              <span className="font-medium">{lang.nativeLabel}</span>{" "}
              <span className="text-xs text-text-secondary">({lang.name})</span>
            </span>
            {value === lang.code ? (
              <span className="text-xs font-semibold text-indian-green">Active</span>
            ) : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
