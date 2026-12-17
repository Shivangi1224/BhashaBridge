const CATEGORY_IMAGE_MAP: Array<{ match: string; src: string; alt: string }> = [
  {
    match: "agricultur",
    src: "/images/scheme-agriculture.jpg",
    alt: "Indian farmer inspecting green crops in sunlit agricultural fields",
  },
  {
    match: "kisan",
    src: "/images/scheme-agriculture.jpg",
    alt: "Indian farmer inspecting green crops in sunlit agricultural fields",
  },
  {
    match: "health",
    src: "/images/scheme-health.jpg",
    alt: "Doctor consulting an Indian family at a modern community health center",
  },
  {
    match: "pmjay",
    src: "/images/scheme-health.jpg",
    alt: "Doctor consulting an Indian family at a modern community health center",
  },
  {
    match: "business",
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
  {
    match: "mudra",
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
  {
    match: "pmmy",
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
];

const FALLBACK_SCHEME_IMAGE = {
  src: "/images/banner-civic.jpg",
  alt: "Sunlit Indian civic courtyard representing public welfare access",
};

export function getSchemeImage(
  categoryName?: string | null,
  schemeName?: string | null,
): { src: string; alt: string } {
  const haystack = `${categoryName ?? ""} ${schemeName ?? ""}`.toLowerCase();
  for (const entry of CATEGORY_IMAGE_MAP) {
    if (haystack.includes(entry.match)) {
      return { src: entry.src, alt: entry.alt };
    }
  }
  return FALLBACK_SCHEME_IMAGE;
}
