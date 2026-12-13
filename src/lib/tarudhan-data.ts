
export const projectFacts = {
  communityAcres: 65,
  resortAcres: 72,
  courseHoles: 9,
  homes: 141,
  developer: "Tarudhan Valley",
  architect: "Graham Cooke",
  operator: "Lemon Tree Hotels",
  status: "Completed",
} as const;

export const overviewCards = [
  {
    index: "01",
    image: "/images/tarudhan-hero.webp",
    imageAlt: "Aerial view of Tarudhan Valley golf community and landscaped fairways",
    imagePosition: "center 40%",
    label: "A greener address",
    value: "65 acres",
    note: "Gated golf community",
    description:
      "Discover Tarudhan Valley, a 65-acre gated golf community in Manesar, Gurugram, surrounded by landscaped greens, residences and open spaces.",
  },
  {
    index: "02",
    image: "/images/tarudhan-course.webp",
    imageAlt: "Nine-hole golf course at Tarudhan Valley",
    imagePosition: "center",
    label: "Golf, in your backyard",
    value: "09 holes",
    note: "Designed by Graham Cooke",
    description:
      "Experience a nine-hole golf course designed by renowned golf architect Graham Cooke, complemented by a driving range and beautiful green surroundings.",
  },
  {
    index: "03",
    image: "/images/tarudhan-villa.webp",
    imageAlt: "Independent villa at Tarudhan Valley",
    imagePosition: "center",
    label: "Room to belong",
    value: "141 homes",
    note: "Residences across the community",
    description:
      "A collection of 141 residences set within the Tarudhan Valley community, surrounded by golf fairways, landscaped gardens and peaceful open spaces.",
  },
  {
    index: "04",
    image: "/images/tarudhan-villa.webp",
    imageAlt: "Golf villa terrace at Tarudhan Valley",
    imagePosition: "80% 60%",
    label: "A considered collection",
    value: "3 choices",
    note: "Studios · 2 & 3 BHK",
    description:
      "Choose from thoughtfully planned studio apartments and independent two- and three-bedroom villas designed for comfortable resort-style living.",
  },
  {
    index: "05",
    image: "/images/tarudhan-hero.webp",
    imageAlt: "Completed residential community at Tarudhan Valley",
    imagePosition: "85% 70%",
    label: "Here, already",
    value: "Complete",
    note: "Ready-to-move community",
    description:
      "Tarudhan Valley is a completed residential community, offering an established setting with residences, leisure facilities and landscaped surroundings.",
  },
  {
    index: "06",
    image: "/images/tarudhan-pool.webp",
    imageAlt: "Swimming pool and resort leisure facilities at Tarudhan Valley",
    imagePosition: "center",
    label: "Hospitality, handled",
    value: "Since 2016",
    note: "Lemon Tree Hotels",
    description:
      "Enjoy the hospitality setting of the Lemon Tree resort hotel, with dining and leisure experiences. Hotel accommodation and residential ownership are separate offerings.",
  },
] as const;

export const homes = [
  {
    title: "Studio apartments",
    number: "01",
    detail: "Smart and comfortable studio living",
    src: "/images/tarudhan-pool.webp",
    alt: "Resort pool and leisure facilities at Tarudhan Valley",
  },
  {
    title: "Two-bedroom villas",
    number: "02",
    detail: "Space to settle in and unwind",
    src: "/images/tarudhan-villa.webp",
    alt: "Independent villa opening onto landscaped grounds",
  },
  {
    title: "Three-bedroom villas",
    number: "03",
    detail: "More space for the way you live",
    src: "/images/tarudhan-hero.webp",
    alt: "Aerial view of golf fairways and residences",
  },
] as const;

export const amenities = [
  {
    number: "01",
    title: "Golf course & driving range",
    description:
      "Enjoy a nine-hole golf course designed by Graham Cooke, complemented by a driving range and expansive green surroundings.",
    image: "/images/tarudhan-course.webp",
    alt: "Green golf course at Tarudhan Valley",
  },
  {
    number: "02",
    title: "Outdoor swimming pool",
    description:
      "Relax and refresh beside the swimming pool in a peaceful resort-inspired setting.",
    image: "/images/tarudhan-pool.webp",
    alt: "Outdoor swimming pool at Tarudhan Valley",
  },
  {
    number: "03",
    title: "Independent villas",
    description:
      "Experience independent villa living surrounded by landscaped gardens, leafy pathways and golf course views.",
    image: "/images/tarudhan-villa.webp",
    alt: "Independent villa surrounded by greenery",
  },
  {
    number: "04",
    title: "Clubhouse",
    description:
      "A welcoming social destination for leisure, relaxation and spending quality time together.",
    image: "/images/tarudhan-pool.webp",
    alt: "Resort grounds and clubhouse architecture",
  },
  {
    number: "05",
    title: "Tatva spa",
    description:
      "Unwind with spa, sauna and steam facilities designed to bring relaxation into everyday life.",
    image: "/images/tarudhan-villa.webp",
    alt: "Peaceful landscaped surroundings at Tarudhan Valley",
  },
  {
    number: "06",
    title: "Restaurant & bar",
    description:
      "Explore dining and bar experiences at the Lemon Tree Hotels resort.",
    image: "/images/tarudhan-pool.webp",
    alt: "Hospitality and dining setting beside the pool",
  },
  {
    number: "07",
    title: "Sports & fitness",
    description:
      "Make time for an active lifestyle with indoor and outdoor recreational facilities.",
    image: "/images/tarudhan-course.webp",
    alt: "Landscaped green recreational grounds",
  },
  {
    number: "08",
    title: "Celebrations & play",
    description:
      "Enjoy spaces for social gatherings, celebrations, outdoor activities and family time.",
    image: "/images/tarudhan-hero.webp",
    alt: "Aerial view of the Tarudhan Valley community",
  },
] as const;

export const galleryImages = [
  {
    src: "/images/tarudhan-course.webp",
    alt: "Golf course, water features and landscaped fairways at Tarudhan Valley",
    category: "The course",
    shape: "gallery-wide",
  },
  {
    src: "/images/tarudhan-villa.webp",
    alt: "Contemporary independent villa surrounded by greenery",
    category: "The residences",
    shape: "gallery-tall",
  },
  {
    src: "/images/tarudhan-pool.webp",
    alt: "Outdoor swimming pool and resort leisure facilities",
    category: "The retreat",
    shape: "gallery-tall",
  },
  {
    src: "/images/tarudhan-hero.webp",
    alt: "Aerial panorama of Tarudhan Valley golf community",
    category: "The landscape",
    shape: "gallery-wide",
  },
] as const;

export const faqItems = [
  {
    question: "What is Tarudhan Valley?",
    answer:
      "Tarudhan Valley is a completed 65-acre gated golf community in Manesar, Gurugram, featuring residential villas, studio apartments, landscaped greens and a nine-hole golf course.",
  },
  {
    question: "Is Tarudhan Valley complete?",
    answer:
      "Yes. Tarudhan Valley is listed as a completed residential community. Contact the sales team to confirm current residence availability and arrange a visit.",
  },
  {
    question: "What types of residences are available at Tarudhan Valley?",
    answer:
      "The residential categories featured at Tarudhan Valley include studio apartments and independent two- and three-bedroom villas. Please confirm current availability directly with the sales team.",
  },
  {
    question: "Where is Tarudhan Valley located?",
    answer:
      "Tarudhan Valley Golf Resort is located near Sector 79, Gurugram, Haryana, in the Manesar region, offering convenient connectivity to New Gurugram and surrounding areas.",
  },
  {
    question: "How large is Tarudhan Valley?",
    answer:
      "The gated residential golf community is described as approximately 65 acres. The separate resort hotel property has been described as approximately 72 acres.",
  },
  {
    question: "Does Tarudhan Valley have a golf course?",
    answer:
      "Yes. Tarudhan Valley features a nine-hole golf course designed by golf-course architect Graham Cooke, along with a driving range.",
  },
  {
    question: "What amenities are available at Tarudhan Valley?",
    answer:
      "The community and resort setting feature a golf course, driving range, swimming pool, clubhouse, Tatva spa, restaurant, bar, sports and fitness facilities, and spaces for celebrations.",
  },
  {
    question: "Who operates the resort hotel at Tarudhan Valley?",
    answer:
      "Lemon Tree Hotels operates the resort hotel. Hotel accommodation and residential property ownership are separate offerings.",
  },
  {
    question: "What are the two acreage figures about?",
    answer:
      "The 65-acre figure refers to the gated residential golf community, while approximately 72 acres refers to the resort property described separately in Lemon Tree Hotels' hotel information.",
  },
  {
    question: "How can I arrange a site visit to Tarudhan Valley?",
    answer:
      "Call the sales enquiry team at +91 9999012392 to discuss residence availability, get property details and arrange a site visit.",
  },
] as const;

/**
 * Replace every placeholder with a real, permitted testimonial
 * before publishing. Never publish fabricated resident reviews.
 */
export const testimonials = [
  {
    id: "resident-1",
    name: "[Resident name]",
    role: "Resident · Independent villa",
    group: "Resident",
    stat: "141",
    statLabel: "homes across the community",
    quote:
      "[Add an authentic resident review about everyday living at Tarudhan Valley.]",
    image: "/images/tarudhan-villa.webp",
    alt: "Independent villa opening onto landscaped grounds",
  },
  {
    id: "golfer-1",
    name: "[Golfer name]",
    role: "Resident · Golfer",
    group: "Golf",
    stat: "9",
    statLabel: "holes designed by Graham Cooke",
    quote:
      "[Add an authentic review about the golf course and driving range.]",
    image: "/images/tarudhan-course.webp",
    alt: "Golf course and water features",
  },
  {
    id: "guest-1",
    name: "[Guest name]",
    role: "Guest · Resort",
    group: "Guest",
    stat: "2016",
    statLabel: "resort hotel opening year",
    quote:
      "[Add an authentic guest review about the resort stay, dining or spa.]",
    image: "/images/tarudhan-pool.webp",
    alt: "Resort swimming pool and clubhouse",
  },
  {
    id: "family-1",
    name: "[Family name]",
    role: "Resident · Family",
    group: "Family",
    stat: "65",
    statLabel: "acres of gated community",
    quote:
      "[Add an authentic family review about the surroundings and lifestyle.]",
    image: "/images/tarudhan-hero.webp",
    alt: "Aerial view of golf fairways and residences",
  },
  {
    id: "owner-1",
    name: "[Owner name]",
    role: "Owner · Studio apartment",
    group: "Owner",
    stat: "3",
    statLabel: "residence categories",
    quote:
      "[Add an authentic review from a studio apartment or villa owner.]",
    image: "/images/tarudhan-villa.webp",
    alt: "Contemporary villa among landscaped greenery",
  },
  {
    id: "visitor-1",
    name: "[Visitor name]",
    role: "Visited the community",
    group: "Visitor",
    stat: "Ready",
    statLabel: "completed residential community",
    quote:
      "[Add an authentic visitor review about the site visit and experience.]",
    image: "/images/tarudhan-course.webp",
    alt: "Landscaped green surroundings",
  },
] as const;
