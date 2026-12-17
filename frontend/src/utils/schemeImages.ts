const SCHEME_IMAGE_MAP: Array<{ keywords: string[]; src: string; alt: string }> = [
  {
    keywords: [
      "agricultur",
      "kisan",
      "pm-kisan",
      "pmfby",
      "kcc",
      "kusum",
      "soil",
      "crop",
      "farmer",
    ],
    src: "/images/scheme-agriculture.jpg",
    alt: "Indian farmer inspecting green crops in sunlit agricultural fields",
  },
  {
    keywords: [
      "health",
      "wellness",
      "pmjay",
      "ab-pmjay",
      "janani",
      "jsy",
      "janaushadhi",
      "pmbjp",
      "hospital",
      "medical",
    ],
    src: "/images/scheme-health.jpg",
    alt: "Doctor consulting an Indian family at a modern community health center",
  },
  {
    keywords: [
      "business",
      "entrepreneur",
      "mudra",
      "pmmy",
      "stand-up",
      "pmegp",
      "vishwakarma",
      "svanidhi",
      "loan",
      "micro-credit",
    ],
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
  {
    keywords: [
      "education",
      "scholarship",
      "learning",
      "nsp",
      "csss",
      "pragati",
      "yasasvi",
      "vidyalaxmi",
      "college",
      "student",
    ],
    src: "/images/scheme-education.jpg",
    alt: "Indian college students studying together in a sunlit university library",
  },
  {
    keywords: [
      "women",
      "child",
      "sukanya",
      "ssy",
      "pmmvy",
      "matru",
      "lakhpati",
      "nrlm",
      "girl",
      "shg",
    ],
    src: "/images/scheme-women.jpg",
    alt: "Indian women collaborating in a rural self-help group and empowerment center",
  },
  {
    keywords: [
      "skill",
      "employment",
      "kaushal",
      "pmkvy",
      "mgnrega",
      "apprentice",
      "naps",
      "training",
      "job",
    ],
    src: "/images/scheme-skills.jpg",
    alt: "Indian youth learning technical skills in a modern vocational training workshop",
  },
  {
    keywords: [
      "housing",
      "shelter",
      "awas",
      "pmay",
      "ujjwala",
      "pmuy",
      "home",
      "lpg",
    ],
    src: "/images/scheme-housing.jpg",
    alt: "Indian family standing outside their newly built modern home in warm sunlight",
  },
  {
    keywords: [
      "social",
      "pension",
      "atal",
      "apy",
      "ignoaps",
      "old age",
      "senior",
      "suraksha",
      "jeevan",
      "pmsby",
      "pmjjby",
    ],
    src: "/images/scheme-social.jpg",
    alt: "Elderly Indian couple smiling peacefully on a sunlit home veranda",
  },
];

const FALLBACK_SCHEME_IMAGE = {
  src: "/images/banner-civic.jpg",
  alt: "Sunlit Indian civic courtyard representing public welfare access",
};

export function getSchemeImage(
  categoryName?: string | null,
  schemeName?: string | null,
  slug?: string | null,
): { src: string; alt: string } {
  const haystack = `${slug ?? ""} ${categoryName ?? ""} ${schemeName ?? ""}`.toLowerCase();
  for (const entry of SCHEME_IMAGE_MAP) {
    if (entry.keywords.some((kw) => haystack.includes(kw))) {
      return { src: entry.src, alt: entry.alt };
    }
  }
  return FALLBACK_SCHEME_IMAGE;
}
