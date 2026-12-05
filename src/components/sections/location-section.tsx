import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";

/* SEO: TODO your real domain and business name (used only in the structured data below). */
const SITE_URL = "https://www.yourdomain.com";
const BUSINESS_NAME = "Your Business Name";

/* SEO: TODO right-click the exact spot in Google Maps, copy the two numbers, and set e.g. { lat: 28.xxxx, lng: 76.xxxx }.
   Leave null until you have them: wrong coordinates are worse than none. */
const GEO: { lat: number; lng: number } | null = null;

const MAP_EMBED = "https://www.google.com/maps?q=Tarudhan+Valley+Golf+Resort,+Village+Dadu,+Haryana+122105&output=embed";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Tarudhan+Valley+Golf+Resort+Village+Dadu+Haryana+122105";

/* SEO: ONE canonical address. Use these exact lines in the footer, the Google Business Profile and anywhere
   else the address appears (consistent NAP). TODO: replace with the address exactly as Google Maps shows it. */
const ADDRESS = {
  street: "Village Dadu, Tarudhan Valley Golf Resort, Naurangpur–Tauru Road",
  locality: "Bissar Akbarpur",
  region: "Haryana",
  postalCode: "122105",
  country: "IN",
} as const;

/* SEO: road links, from published sources. No distances or drive times are stated here on purpose:
   TODO measure them on Google Maps (to Gurugram, IGI Airport, Cyber City) and add them as extra lines. */
const access = [
  { title: "NH48 (Delhi–Jaipur highway)", text: "Manesar sits on NH48, the main road link towards Gurugram and Delhi." },
  { title: "Dwarka Expressway and Southern Peripheral Road", text: "The Kherki Daula interchange connects NH48 with both, opening alternate routes towards Delhi and the airport." },
  { title: "Western Peripheral Expressway", text: "Manesar is also on the Western Peripheral Expressway (KMP), useful for routes that avoid central Gurugram." },
] as const;

const amenityNames = [
  "Gym", "Sauna", "Clubhouse", "Cafeteria", "Children's play area", "Security systems",
  "Fire fighting systems", "Power backup", "Rain water harvesting", "Car parking", "Nine-hole golf course",
] as const;

/* SEO: structured data. "Place" describes the community; "Organization" is whoever runs THIS website.
   Do not describe your business as the developer unless it is. */
const locationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      "@id": `${SITE_URL}/#place`,
      name: "Tarudhan Valley Golf Resort",
      description: "Gated golf community with villas, Orchard Homes and studio apartments around a nine-hole golf course, near Manesar, Gurugram, Haryana.",
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS.street,
        addressLocality: ADDRESS.locality,
        addressRegion: ADDRESS.region,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.country,
      },
      ...(GEO ? { geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng } } : {}),
      hasMap: MAP_LINK,
      amenityFeature: amenityNames.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_NAME,
      url: SITE_URL,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.phoneDisplay,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    },
  ],
};

const styles = `
.loc { position: relative; overflow: hidden; padding: 2rem 0; }
.loc-wrap { max-width: 1520px; margin: 0 auto; padding: 0 1.25rem; }

.loc-head { display: grid; gap: 0.9rem; }
.loc-title { margin: 0.6rem 0 0; max-width: 24ch; text-wrap: balance; font-size: clamp(1.9rem, 1.2rem + 2.4vw, 3.1rem); line-height: 1.08; }
.loc-text { margin: 0; max-width: 38rem; font-size: 14.5px; line-height: 1.7; color: var(--muted-foreground); }

.loc-cards { display: grid; gap: 0.85rem; margin-top: 1.5rem; }
.loc-card {
  position: relative; display: flex; min-width: 0; flex-direction: column; overflow: hidden;
  padding: 1.35rem; border-radius: 1.25rem; transition: box-shadow 0.35s;
}
.loc-card:hover { box-shadow: 0 22px 40px -24px rgb(8 38 24 / 0.5); }
.loc-num { font-size: 2rem; line-height: 1; }
.loc-card h3 { margin: 0; font-size: 1.45rem; line-height: 1.2; }
.loc-kicker { margin: 1.5rem 0 0.35rem; font-size: 12.5px; opacity: 0.75; }

/* map card */
.loc-card-map { padding: 0.5rem; background: var(--card); border: 1px solid var(--border); }
.loc-map {
  position: relative; isolation: isolate; overflow: hidden; flex: 1;
  min-height: 240px; border-radius: 0.85rem; background: var(--muted);
}
.loc-skeleton {
  position: absolute; inset: 0;
  background: linear-gradient(100deg, var(--muted) 30%, color-mix(in oklab, var(--muted) 55%, white) 50%, var(--muted) 70%);
  background-size: 200% 100%; animation: loc-shimmer 1.6s ease-in-out infinite;
}
@keyframes loc-shimmer { to { background-position: -200% 0; } }
.loc-iframe {
  position: absolute; inset: 0; width: 100%; height: 100%; border: 0; opacity: 0;
  filter: grayscale(0.3) saturate(0.95); transition: opacity 0.8s, filter 0.6s;
}
.loc-iframe.is-ready { opacity: 1; }
.loc-map:hover .loc-iframe { filter: grayscale(0) saturate(1); }
.loc-where { padding: 0.9rem 0.6rem 0.4rem; }
.loc-where h3 { display: flex; align-items: center; gap: 0.45rem; font-size: 1.1rem; }
.loc-where h3 svg { flex: none; color: var(--primary); }
.loc-where address { margin-top: 0.35rem; font-size: 13px; font-style: normal; line-height: 1.6; color: var(--muted-foreground); }

/* contact card */
.loc-card-cta { background: var(--deep); color: var(--primary-foreground); }
.loc-card-cta .loc-num { color: var(--lime); }
.loc-card-cta::before {
  content: ""; position: absolute; right: -5rem; top: -5rem; width: 15rem; height: 15rem; pointer-events: none;
  border-radius: 9999px; background: radial-gradient(circle, color-mix(in oklab, var(--lime) 30%, transparent), transparent 70%);
  animation: loc-glow 5s ease-in-out infinite alternate;
}
@keyframes loc-glow { to { transform: translate(-2rem, 1.5rem) scale(1.15); } }
.loc-checks { display: grid; gap: 0.55rem; margin: 1rem 0 1.25rem; padding: 0; list-style: none; font-size: 13.5px; }
.loc-checks li { display: flex; align-items: center; gap: 0.55rem; }
.loc-checks svg { flex: none; color: var(--lime); }
.loc-actions { display: grid; gap: 0.55rem; margin-top: auto; text-align: center; }
.loc-number { font-size: 13px; opacity: 0.85; }
.loc-number:hover { text-decoration: underline; text-underline-offset: 4px; }

/* points card */
.loc-card-points { background: var(--lime); color: #0c3b25; }
.loc-card-points h3 { margin-top: 1.5rem; }
.loc-points { margin: 0.9rem 0 0; padding: 0; list-style: none; }
.loc-points li { padding: 0.7rem 0; border-top: 1px solid rgb(12 59 37 / 0.2); font-size: 13px; line-height: 1.55; }
.loc-points li:last-child { padding-bottom: 0; }
.loc-points strong { display: block; font-weight: 600; }

.loc-btn, .loc-dir {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem;
  height: 2.75rem; padding: 0 1.1rem; border-radius: 9999px;
  font-size: 13px; font-weight: 500; white-space: nowrap; transition: transform 0.3s;
}
.loc-btn:hover, .loc-dir:hover { transform: translateY(-2px); }
.loc-btn-primary { background: var(--lime); color: #0c3b25; --ripple: 200 241 80; }
.loc-btn-ghost { border: 1px solid rgb(255 255 255 / 0.3); --ripple: 37 211 102; }
.loc-dir { width: 100%; margin-top: 0.8rem; background: var(--primary); color: var(--primary-foreground); }
.loc-dir svg:last-child { transition: transform 0.3s; }
.loc-dir:hover svg:last-child { transform: translate(2px, -2px); }

/* Call + WhatsApp take turns every 1.2s */
.loc-pulse { position: relative; }
.loc-pulse::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  animation: loc-ripple 2.4s ease-out infinite;
}
.loc-btn-ghost::after, .loc-btn-ghost svg { animation-delay: 1.2s; }
.loc-ring { animation: loc-ring 2.4s ease-in-out infinite; }
.loc-pop { animation: loc-pop 2.4s ease-in-out infinite; }
@keyframes loc-ripple {
  0% { box-shadow: 0 0 0 0 rgb(var(--ripple) / 0.6); }
  55%, 100% { box-shadow: 0 0 0 9px rgb(var(--ripple) / 0); }
}
@keyframes loc-ring {
  0%, 45%, 100% { transform: rotate(0); }
  5%, 15%, 25% { transform: rotate(-18deg); }
  10%, 20%, 30% { transform: rotate(18deg); }
}
@keyframes loc-pop {
  0%, 40%, 100% { transform: scale(1); }
  10% { transform: scale(1.3) rotate(-10deg); }
  30% { transform: scale(1.15); }
}

@media (min-width: 640px) { .loc-wrap { padding: 0 2rem; } }
@media (min-width: 768px) {
  .loc { padding: 2.75rem 0; }
  .loc-wrap { padding: 0 3rem; }
  .loc-head { grid-template-columns: 1.1fr 1fr; align-items: end; gap: 2rem; }
  .loc-cards { grid-template-columns: 1fr 1fr; }
  .loc-card-map { grid-column: 1 / -1; }
  .loc-map { min-height: 300px; }
}
@media (min-width: 1024px) {
  .loc-wrap { padding: 0 4rem; }
  .loc-cards { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, 1.1fr); }
  .loc-card-map { grid-column: auto; }
  .loc-map { min-height: 260px; }
}
@media (prefers-reduced-motion: reduce) {
  .loc-card-cta::before, .loc-skeleton, .loc-ring, .loc-pop, .loc-pulse::after { animation: none; }
  .loc-iframe, .loc-card, .loc-btn, .loc-dir, .loc-dir svg { transition: none; }
}
`;

const enquiryTags = ["Sales enquiries", "Current availability", "Site visits"] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

export function LocationSection() {
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();
  const waLink = whatsappLink("Hi, I'd like to plan a visit to Tarudhan Valley.");

  /* cards rise one after another, then lift slightly on hover */
  const card = (i: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.12, ease: EASE } },
    whileHover: reduceMotion ? undefined : { y: -5, transition: { duration: 0.3, ease: EASE } },
    viewport: { once: true, amount: 0.2 },
  });

  return (
    <section id="location" aria-labelledby="location-heading" className="location-section loc bg-secondary/45">
      <style>{styles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }} />

      <div className="loc-wrap">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="loc-head">
          <div>
            <SectionLabel>Location and contact</SectionLabel>
            <h2 id="location-heading" className="serif-display loc-title">Find your way to Tarudhan Valley, Manesar.</h2>
          </div>
          <p className="loc-text">
            Tarudhan Valley Golf Resort is at Village Dadu, on the Naurangpur–Tauru Road near Manesar, Gurugram, in Haryana. Plan a
            site visit to walk through the golf community, see the villas and the surroundings, and ask about current availability.
            Call or WhatsApp us before you set out.
          </p>
        </motion.div>

        <div className="loc-cards">
          {/* ---------- 1: map ---------- */}
          <motion.div {...card(0)} className="loc-card loc-card-map">
            <div className="loc-map">
              {!ready && <div className="loc-skeleton" aria-hidden="true" />}
              <iframe
                title="Map showing Tarudhan Valley Golf Resort, Village Dadu, Naurangpur–Tauru Road, Haryana"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setReady(true)}
                className={`loc-iframe ${ready ? "is-ready" : ""}`}
              />
            </div>
            <div className="loc-where">
              <h3 className="serif-display"><MapPin size={18} aria-hidden="true" /> Tarudhan Valley Golf Resort</h3>
              <address>
                Village Dadu, Tarudhan Valley Golf Resort, Naurangpur–Tauru Road,<br />
                Bissar Akbarpur, Haryana 122105, India.
              </address>
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Open directions to Tarudhan Valley Golf Resort in Google Maps" className="loc-dir">
                <Navigation size={16} aria-hidden="true" /> Open directions <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* ---------- 2: contact ---------- */}
          <motion.div {...card(1)} className="loc-card loc-card-cta">
            <span className="serif-display loc-num" aria-hidden="true">01</span>
            <p className="loc-kicker">Ask about a visit</p>
            <h3 className="serif-display">Speak with Tarudhan Valley.</h3>
            <ul className="loc-checks">
              {enquiryTags.map((tag) => (
                <li key={tag}><Check size={15} aria-hidden="true" /> {tag}</li>
              ))}
            </ul>
            <div className="loc-actions">
              <a href={CONTACT.phoneTel} aria-label={`Call Tarudhan Valley on ${CONTACT.phoneDisplay}`} className="loc-btn loc-btn-primary loc-pulse">
                <Phone className="loc-ring" size={16} aria-hidden="true" /> Call now
              </a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us to plan a Tarudhan Valley site visit" className="loc-btn loc-btn-ghost loc-pulse">
                <MessageCircle className="loc-pop" size={16} aria-hidden="true" /> WhatsApp
              </a>
              <a href={CONTACT.phoneTel} className="loc-number">{CONTACT.phoneDisplay}</a>
            </div>
          </motion.div>

          {/* ---------- 3: road links ---------- */}
          {/* SEO: real text about how to reach the place, which map embeds cannot give crawlers */}
          <motion.div {...card(2)} className="loc-card loc-card-points">
            <span className="serif-display loc-num" aria-hidden="true">02</span>
            <h3 className="serif-display">Getting to Tarudhan Valley</h3>
            <ul className="loc-points">
              {access.map((a, i) => (
                <motion.li
                  key={a.title}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.14, ease: EASE }}
                >
                  <strong>{a.title}.</strong> {a.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}