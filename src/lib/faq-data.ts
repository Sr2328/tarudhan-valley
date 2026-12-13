
/**
 * Paste this block over the existing `export const faqItems = [ ... ] as const;` in
 * src/lib/tarudhan-data.ts (nothing else in that file changes).
 *
 * It feeds both the visible FAQ accordion and the FAQPage structured data in seo.ts.
 * The "What are the two acreage figures about?" question is kept word-for-word because
 * src/test/tarudhan-data.test.ts looks it up.
 */

export const faqItems = [
  {
    question: "What is Tarudhan Valley Golf Resort?",
    answer: "Tarudhan Valley Golf Resort is a completed, gated golf community near Sector 79, Gurugram, Haryana. Spread across 65 acres, it features a nine-hole golf course designed by Graham Cooke and is known for its distinctive golf lifestyle, landscaped surroundings and resort-style living."
  },
  {
    question: "Where is Tarudhan Valley located?",
    answer: "Tarudhan Valley Golf Resort is located at Village Dadu, on Naurangpur–Tauru Road, near Sector 79, Gurugram, Haryana 122105. Use the Location section on this page for the map and directions."
  },
  {
    question: "What types of homes are available at Tarudhan Valley?",
    answer: "Tarudhan Valley offers studio apartments, 2 BHK and 3 BHK golf villas, and Bali-style Orchard Homes. The community also features Balinese-style wooden cottages among its distinctive accommodation options. Availability changes, so enquire about the options currently available."
  },
  {
    question: "What are the sizes of the golf villas and apartments?",
    answer: "Approximate sizes: 2 BHK golf villas are about 2,600 sq ft on a 250 sq yard plot; 3 BHK golf villas are about 3,200 sq ft on a 350 sq yard plot; Orchard Homes are about 3,500 sq ft; studio apartments range from about 950 to 1,100 sq ft. Please confirm exact sizes with the sales team."
  },
  {
    question: "Is Tarudhan Valley ready to move?",
    answer: "Tarudhan Valley is a completed golf community, with its residential surroundings and amenities already in place. Please confirm possession status, documents and approvals for the specific home you are considering."
  },
  {
    question: "What is the price of a villa or apartment at Tarudhan Valley?",
    answer: "Pricing is on request and depends on the home type and availability. Call the Tarudhan Valley sales-enquiry line on +91 9999012392 or request details through this page for current prices and offers."
  },
  {
    question: "What amenities does Tarudhan Valley have?",
    answer: "The community has a nine-hole golf course and driving range, a clubhouse, swimming pool, Tatva Spa with sauna and steam, a restaurant and bar, conference and banquet lawns, and sports facilities including tennis, squash, badminton, table tennis, billiards, yoga and a gym, plus a children's play area."
  },
  {
    question: "Who designed the golf course?",
    answer: "The nine-hole course was designed by golf-course architect Graham Cooke and is laid out around the homes of the community, with a driving range alongside."
  },
  {
    question: "Who operates the resort hotel at Tarudhan Valley?",
    answer: "Lemon Tree Hotels operates the resort hotel at Tarudhan Valley. Hotel accommodation and the residential golf community are related, distinct offerings, so book rooms, events and conferences through the hotel."
  },
  {
    question: "What are the two acreage figures about?",
    answer: "Tarudhan Valley's gated golf community is described as 65 acres. The separate resort hotel property is described as approximately 72 acres; the figures refer to different property descriptions."
  },
  {
    question: "Is Tarudhan Valley a good place to invest in?",
    answer: "Buyers often look at a completed community, a limited number of units (141 are listed), an on-site resort hotel and a golf lifestyle. Returns are never guaranteed and this is not financial advice, so ask the sales team for current pricing, resale and rental information and compare options before deciding."
  },
  {
    question: "Can a home at Tarudhan Valley be used commercially or rented out?",
    answer: "Permitted use varies by home type and unit, and the community includes a resort hotel plus conference and banquet facilities. Please confirm with the Tarudhan Valley sales team whether commercial use or renting out is allowed for the specific unit you are considering."
  },
  {
    question: "Is Tarudhan Valley RERA registered?",
    answer: "The available project listing shows RERA as N/A. Please ask the sales team for the current registration and approval details, and verify them on the official Haryana RERA website before you decide."
  },
  {
    question: "How can I arrange a site visit?",
    answer: "Call the Tarudhan Valley sales-enquiry line at +91 9999012392, message on WhatsApp, or use the Arrange a Visit button on this page. Share your preferred day and the home type you are interested in, and the team will confirm a time."
  },
] as const;
