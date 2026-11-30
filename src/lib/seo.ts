
/**
 * Central SEO configuration for Tarudhan Valley.
 * Focus: Tarudhan Valley as the primary brand and search entity.
 *
 * SETUP: Set VITE_SITE_URL in .env before launch.
 */
import { amenities, faqItems, projectFacts } from "@/lib/tarudhan-data";

const env = (import.meta as unknown as {
  env?: Record<string, string | undefined>;
}).env;

export const SITE_URL = (
  env?.VITE_SITE_URL ?? "https://your-domain.com"
).replace(/\/$/, "");

export const SITE_NAME = "Tarudhan Valley Golf Resort";

export const SEO = {
  title: "Tarudhan Valley Manesar | Golf Villas & Resort Living",
  description:
    "Explore Tarudhan Valley, a 65-acre gated golf community in Manesar, Gurugram, featuring ready-to-move studios, 2 & 3 BHK golf villas and a nine-hole golf course.",
  ogTitle: "Tarudhan Valley | Golf Villas, Greenery & Resort Living",
  ogDescription:
    "Discover Tarudhan Valley, a 65-acre golf community in Manesar, Gurugram, featuring golf villas, studio apartments, clubhouse, spa and a nine-hole golf course designed by Graham Cooke.",
  image: `${SITE_URL}/images/tarudhan-og.jpg`,
  imageAlt:
    "Aerial view of golf course, greenery and residences at Tarudhan Valley, Manesar",
  locale: "en_IN",
  lang: "en-IN",
} as const;

/**
 * Keyword strategy:
 * Tarudhan Valley is the primary brand.
 * No unrelated developer or brand-name targeting.
 */
export const KEYWORDS = {
  primary: [
    "tarudhan valley",
    "tarudhan valley manesar",
    "tarudhan valley golf resort",
    "tarudhan valley golf villas",
    "tarudhan valley gurugram",
    "tarudhan valley residences",
    "tarudhan valley properties",
  ],

  commercial: [
    "golf villas in gurugram",
    "golf villas in manesar",
    "golf course villas manesar",
    "gated golf community gurugram",
    "ready to move villas manesar",
    "studio apartments manesar",
    "2 bhk villas in manesar",
    "3 bhk villas in manesar",
    "luxury villas in gurugram",
    "golf course residences near gurgaon",
    "residential property in manesar",
    "weekend homes near gurugram",
  ],

  informational: [
    "tarudhan valley golf course",
    "tarudhan valley golf resort manesar",
    "9 hole golf course gurugram",
    "graham cooke golf course india",
    "golf resort near delhi",
    "weekend home near gurgaon",
    "second home near delhi ncr",
    "golf lifestyle residences in gurugram",
  ],

  local: [
    "manesar",
    "tauru",
    "dadu",
    "bissar akbarpur",
    "gurugram",
    "naurangpur tauru road",
    "golf villas near manesar",
  ],

  hindi: [
    "तरुधन वैली",
    "तरुधन वैली मानेसर",
    "तरुधन वैली गोल्फ रिजॉर्ट",
    "गुरुग्राम गोल्फ विला",
    "मानेसर विला",
  ],
} as const;

/** Keywords meta is retained for completeness; Google does not use it for ranking. */
const metaKeywords = [
  ...KEYWORDS.primary,
  ...KEYWORDS.commercial.slice(0, 6),
].join(", ");

export function seoMeta() {
  return [
    { title: SEO.title },
    { name: "description", content: SEO.description },
    { name: "keywords", content: metaKeywords },
    {
      name: "robots",
      content:
        "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { name: "geo.region", content: "IN-HR" },
    { name: "geo.placename", content: "Manesar, Gurugram" },

    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: SEO.locale },
    { property: "og:url", content: `${SITE_URL}/` },
    { property: "og:title", content: SEO.ogTitle },
    { property: "og:description", content: SEO.ogDescription },
    { property: "og:image", content: SEO.image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: SEO.imageAlt },

    // Twitter / X
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: SEO.ogTitle },
    { name: "twitter:description", content: SEO.ogDescription },
    { name: "twitter:image", content: SEO.image },
    { name: "twitter:image:alt", content: SEO.imageAlt },
  ];
}

export function seoLinks() {
  return [
    { rel: "canonical", href: `${SITE_URL}/` },
    {
      rel: "alternate",
      hrefLang: "en-IN",
      href: `${SITE_URL}/`,
    },
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: `${SITE_URL}/`,
    },
    {
      rel: "preload",
      as: "image",
      href: "/images/tarudhan-hero.webp",
      type: "image/webp",
      fetchPriority: "high",
    },
  ];
}

/**
 * JSON-LD structured data.
 * No fabricated reviews, ratings or coordinates.
 */
export function buildJsonLd() {
  const url = `${SITE_URL}/`;
  const communityId = `${url}#community`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: SITE_NAME,
        inLanguage: SEO.lang,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: SEO.title,
        description: SEO.description,
        isPartOf: { "@id": `${url}#website` },
        about: { "@id": communityId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: SEO.image,
          width: 1200,
          height: 630,
        },
        inLanguage: SEO.lang,
      },
      {
        "@type": "GatedResidenceCommunity",
        "@id": communityId,
        name: SITE_NAME,
        alternateName: [
          "Tarudhan Valley",
          "Tarudhan Valley Manesar",
          "Tarudhan Valley Golf Resort",
        ],
        description: SEO.ogDescription,
        url,
        image: SEO.image,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Village Dadu, Tarudhan Valley Golf Resort, Naurangpur–Tauru Road",
          addressLocality: "Bissar Akbarpur",
          addressRegion: "Haryana",
          postalCode: "122105",
          addressCountry: "IN",
        },
        areaServed: [
          "Manesar",
          "Gurugram",
          "Delhi NCR",
        ],
        telephone: "+91-88820-12012",
        amenityFeature: amenities.map((a) => ({
          "@type": "LocationFeatureSpecification",
          name: a.title,
          value: true,
        })),
        containsPlace: {
          "@type": "GolfCourse",
          name: "Tarudhan Valley Nine-Hole Golf Course",
          description: `Nine-hole golf course designed by ${projectFacts.architect}.`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqItems.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };
}

/** Escape "<" to prevent JSON-LD script-tag injection. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
