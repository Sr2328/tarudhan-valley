/**
 * Central SEO configuration for Tarudhan Valley.
 * Focus: Tarudhan Valley as the primary brand and search entity.
 * Location focus: Village Dadu, Near Sector 79, Gurugram.
 *
 * VITE_SITE_URL in .env overrides the default domain below.
 */
import { amenities, faqItems, projectFacts } from "@/lib/tarudhan-data";

const env = (import.meta as unknown as {
  env?: { [key: string]: string | undefined };
}).env;

export const SITE_URL = (
  env?.["VITE_SITE_URL"] || "https://www.tarudhanvalleyvillas.com"
).replace(/\/$/, "");

export const SITE_NAME = "Tarudhan Valley Golf Resort";

export const SEO = {
  title: "Tarudhan Valley Golf Villas near Sector 79, Gurugram",
  description:
    "Golf villas, Orchard Homes and studios at Tarudhan Valley, a 65-acre gated golf community near Sector 79, Gurugram. Arrange a site visit.",
  ogTitle: "Tarudhan Valley | Golf Villas Near Sector 79, Gurugram",
  ogDescription:
    "Discover Tarudhan Valley, a 65-acre gated golf community near Sector 79, Gurugram, featuring golf villas, Orchard Homes, studio apartments, clubhouse, spa and a nine-hole golf course designed by Graham Cooke.",
  image: `${SITE_URL}/images/tarudhan-og.jpg`,
  imageAlt:
    "Aerial view of golf course, greenery and residences at Tarudhan Valley, Village Dadu, near Sector 79, Gurugram",
  locale: "en_IN",
  lang: "en-IN",
} as const;

/**
 * Keyword strategy:
 * Tarudhan Valley is the primary brand.
 * Location targeting focuses on Sector 79 and Gurugram.
 */
export const KEYWORDS = {
  primary: [
    "tarudhan valley",
    "tarudhan valley near sector 79",
    "tarudhan valley golf resort",
    "tarudhan valley golf villas",
    "tarudhan valley gurugram",
    "tarudhan valley residences",
    "tarudhan valley properties",
  ],

  commercial: [
    "golf villas in gurugram",
    "golf villas near sector 79 gurgaon",
    "golf villas in manesar",
    "orchard homes in manesar",
    "golf course villas gurugram",
    "gated golf community gurugram",
    "ready to move villas gurugram",
    "studio apartments gurugram",
    "2 bhk villas in gurugram",
    "3 bhk villas in gurugram",
    "luxury villas in gurugram",
    "golf course residences near gurgaon",
    "residential property near sector 79 gurgaon",
    "weekend homes near gurugram",
  ],

  informational: [
    "tarudhan valley golf course",
    "tarudhan valley golf resort gurugram",
    "9 hole golf course gurugram",
    "graham cooke golf course india",
    "golf resort near delhi",
    "weekend home near gurgaon",
    "second home near delhi ncr",
    "golf lifestyle residences in gurugram",
  ],

  local: [
    "sector 79 gurugram",
    "near sector 79 gurgaon",
    "village dadu gurugram",
    "dadu gurugram",
    "naurangpur tauru road",
    "golf villas near sector 79",
    "golf resort gurugram",
    "manesar",
    "gurugram",
    "gurgaon",
  ],

  hindi: [
    "तरुधन वैली",
    "तरुधन वैली गुरुग्राम",
    "तरुधन वैली गोल्फ रिजॉर्ट",
    "सेक्टर 79 गुरुग्राम गोल्फ विला",
    "गुरुग्राम गोल्फ विला",
  ],
} as const;

/** Keywords meta is retained for completeness; Google does not use it for ranking. */
const metaKeywords = [
  ...KEYWORDS.primary,
  ...Array.from(KEYWORDS.commercial).slice(0, 6),
].join(", ");

/** Absolute URL for a site path, e.g. "/residences/golf-villas". */
export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function seoMeta(path = "/") {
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
    { name: "geo.placename", content: "Village Dadu, Near Sector 79, Gurugram" },

    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: SEO.locale },
    { property: "og:url", content: absoluteUrl(path) },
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

export function seoLinks(path = "/") {
  const href = absoluteUrl(path);

  return [
    { rel: "canonical", href },
    { rel: "alternate", hrefLang: "en-IN", href },
    { rel: "alternate", hrefLang: "x-default", href },
    // Homepage hero only, so other pages don't download it early
    ...(path === "/"
      ? [
        {
          rel: "preload",
          as: "image",
          href: "/images/tarudhan-hero.webp",
          type: "image/webp",
          fetchPriority: "high" as const,
        },
      ]
      : []),
  ];
}

/**
 * JSON-LD structured data for the homepage.
 * No fabricated reviews, ratings or coordinates.
 */
export function buildJsonLd() {
  const url = absoluteUrl("/");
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
          "Tarudhan Valley Near Sector 79",
          "Tarudhan Valley Golf Resort",
        ],
        description: SEO.ogDescription,
        url,
        image: SEO.image,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Village Dadu, Tarudhan Valley Golf Resort, Naurangpur–Tauru Road",
          addressLocality: "Near Sector 79, Gurugram",
          addressRegion: "Haryana",
          postalCode: "122105",
          addressCountry: "IN",
        },
        telephone: "+91-99990-12392",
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