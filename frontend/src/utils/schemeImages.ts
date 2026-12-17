const EXACT_SLUG_IMAGES: Record<string, { src: string; alt: string }> = {
  "pm-kisan": {
    src: "/images/scheme-agriculture.jpg",
    alt: "Indian farmer inspecting green crops in sunlit agricultural fields",
  },
  pmfby: {
    src: "/images/schemes/pmfby.jpg",
    alt: "Golden agricultural crop harvest field representing crop insurance",
  },
  "kisan-credit-card": {
    src: "/images/schemes/kisan-credit-card.jpg",
    alt: "Rural cooperative agricultural banking support for farmers",
  },
  "pm-kusum": {
    src: "/images/schemes/pm-kusum.jpg",
    alt: "Solar photovoltaic panels powering an agricultural irrigation pump in India",
  },
  "soil-health-card": {
    src: "/images/schemes/soil-health-card.jpg",
    alt: "Agricultural soil testing and nutrient analysis in farmland",
  },
  "ab-pmjay": {
    src: "/images/scheme-health.jpg",
    alt: "Doctor consulting an Indian family at a modern community health center",
  },
  "janani-suraksha-yojana": {
    src: "/images/schemes/janani-suraksha-yojana.jpg",
    alt: "Maternal and newborn healthcare support at a hospital",
  },
  pmmvy: {
    src: "/images/schemes/pmmvy.jpg",
    alt: "Maternity nutrition and community health care for mothers and infants",
  },
  pmbjp: {
    src: "/images/schemes/pmbjp.jpg",
    alt: "Affordable generic medicines at a community pharmacy counter",
  },
  pmmy: {
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
  "stand-up-india": {
    src: "/images/schemes/stand-up-india.jpg",
    alt: "Entrepreneur leading a modern small-scale enterprise",
  },
  pmegp: {
    src: "/images/schemes/pmegp.jpg",
    alt: "Small-scale manufacturing and micro-enterprise workshop",
  },
  "pm-vishwakarma": {
    src: "/images/schemes/pm-vishwakarma.jpg",
    alt: "Traditional Indian potter crafting clay vessels on a wheel",
  },
  "pm-svanidhi": {
    src: "/images/schemes/pm-svanidhi.jpg",
    alt: "Indian street vendor selling fresh produce at a local market",
  },
  "nsp-post-matric-scholarship": {
    src: "/images/schemes/nsp-post-matric-scholarship.jpg",
    alt: "Indian college students pursuing higher education",
  },
  "csss-college-scholarship": {
    src: "/images/scheme-education.jpg",
    alt: "Indian university students studying together in a sunlit library",
  },
  "aicte-pragati-scholarship": {
    src: "/images/schemes/aicte-pragati-scholarship.jpg",
    alt: "Women students conducting research in a technical engineering laboratory",
  },
  "pm-yasasvi": {
    src: "/images/schemes/pm-yasasvi.jpg",
    alt: "High school students studying in a classroom",
  },
  "pm-vidyalaxmi": {
    src: "/images/schemes/pm-vidyalaxmi.jpg",
    alt: "Higher education university campus and academic building",
  },
  "sukanya-samriddhi-yojana": {
    src: "/images/schemes/sukanya-samriddhi-yojana.jpg",
    alt: "Young girl student smiling with books for future education",
  },
  "day-nrlm-lakhpati-didi": {
    src: "/images/scheme-women.jpg",
    alt: "Indian women collaborating in a rural self-help group center",
  },
  pmkvy: {
    src: "/images/scheme-skills.jpg",
    alt: "Indian youth learning technical skills in a vocational training workshop",
  },
  mgnrega: {
    src: "/images/schemes/mgnrega.jpg",
    alt: "Rural community infrastructure and employment work",
  },
  "naps-2": {
    src: "/images/schemes/naps-2.jpg",
    alt: "Industrial apprenticeship and technical equipment training",
  },
  "pm-ujjwala-yojana": {
    src: "/images/schemes/pm-ujjwala-yojana.jpg",
    alt: "Clean LPG cooking gas connection in an Indian household kitchen",
  },
  "pmay-urban": {
    src: "/images/schemes/pmay-urban.jpg",
    alt: "Modern urban residential apartment housing",
  },
  "pmay-gramin": {
    src: "/images/scheme-housing.jpg",
    alt: "Indian family standing outside their newly built modern home",
  },
  "atal-pension-yojana": {
    src: "/images/scheme-social.jpg",
    alt: "Elderly Indian couple smiling peacefully on a sunlit home veranda",
  },
  ignoaps: {
    src: "/images/schemes/ignoaps.jpg",
    alt: "Senior citizens supported by old-age pension welfare",
  },
  "pmsby-pmjjby": {
    src: "/images/schemes/pmsby-pmjjby.jpg",
    alt: "Banking and social security insurance support at a branch desk",
  },
};

const CATEGORY_FALLBACKS: Array<{ keywords: string[]; src: string; alt: string }> = [
  {
    keywords: ["agricultur", "kisan", "farmer"],
    src: "/images/scheme-agriculture.jpg",
    alt: "Indian farmer inspecting green crops in sunlit agricultural fields",
  },
  {
    keywords: ["health", "wellness", "medical"],
    src: "/images/scheme-health.jpg",
    alt: "Doctor consulting an Indian family at a modern community health center",
  },
  {
    keywords: ["business", "entrepreneur", "loan"],
    src: "/images/scheme-business.jpg",
    alt: "Indian entrepreneur working in a bright micro-enterprise workshop",
  },
  {
    keywords: ["education", "scholarship", "learning"],
    src: "/images/scheme-education.jpg",
    alt: "Indian college students studying together in a sunlit university library",
  },
  {
    keywords: ["women", "child", "girl"],
    src: "/images/scheme-women.jpg",
    alt: "Indian women collaborating in a rural self-help group center",
  },
  {
    keywords: ["skill", "employment", "training"],
    src: "/images/scheme-skills.jpg",
    alt: "Indian youth learning technical skills in a vocational training workshop",
  },
  {
    keywords: ["housing", "shelter", "awas"],
    src: "/images/scheme-housing.jpg",
    alt: "Indian family standing outside their newly built modern home",
  },
  {
    keywords: ["social", "pension", "senior"],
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
  const normalizedSlug = slug?.trim().toLowerCase();
  if (normalizedSlug && EXACT_SLUG_IMAGES[normalizedSlug]) {
    return EXACT_SLUG_IMAGES[normalizedSlug];
  }

  const haystack = `${categoryName ?? ""} ${schemeName ?? ""}`.toLowerCase();
  for (const entry of CATEGORY_FALLBACKS) {
    if (entry.keywords.some((kw) => haystack.includes(kw))) {
      return { src: entry.src, alt: entry.alt };
    }
  }
  return FALLBACK_SCHEME_IMAGE;
}
