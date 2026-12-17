import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { UI_TRANSITION_FAST } from "../../animations/motion/transitions";

const SERVICE_ITEMS = [
  {
    title: "Education & Scholarships",
    subtitle: "Higher education & student aid",
    to: "/search?q=Scholarships+for+students",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "Agriculture & Farmers",
    subtitle: "Income support & crop welfare",
    to: "/categories?category=agriculture-rural-environment",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22v-9" />
        <path d="M12 13C12 8 16 5 21 5c0 5-3 8-9 8z" />
        <path d="M12 13C12 8 8 5 3 5c0 5 3 8 9 8z" />
      </svg>
    ),
  },
  {
    title: "Women Empowerment",
    subtitle: "Welfare, health & livelihoods",
    to: "/search?q=Women+empowerment+and+welfare+schemes",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    ),
  },
  {
    title: "Business & Employment",
    subtitle: "Micro-credit & enterprise loans",
    to: "/categories?category=business-entrepreneurship",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 13h18" />
      </svg>
    ),
  },
] as const;

export function ServicePanel() {
  return (
    <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:-mt-12 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-lg">
        <div className="grid grid-cols-1 divide-y divide-border-subtle sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SERVICE_ITEMS.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -2 }}
              transition={UI_TRANSITION_FAST}
            >
              <Link
                to={item.to}
                className="group flex items-start gap-3.5 px-5 py-5 transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy-primary sm:py-6"
              >
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-secondary text-navy-primary transition-colors group-hover:border-saffron group-hover:text-saffron">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-navy-primary group-hover:underline">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-text-secondary">{item.subtitle}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
