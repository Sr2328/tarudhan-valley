import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";

const PHONE_DISPLAY = "+91 9999012392";
const PHONE_TEL = "+919999012392";
const WHATSAPP = "919999012392"; // TODO: confirm this number is on WhatsApp, or replace

const MAP_EMBED = "https://www.google.com/maps?q=Tarudhan+Valley+Golf+Resort,+Village+Dadu,+Haryana+122105&output=embed";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Tarudhan+Valley+Golf+Resort+Village+Dadu+Haryana+122105";

const styles = `
.loc-frame {
  display: flex; flex-direction: column; height: 100%;
  padding: 0.6rem;
  border: 1px solid var(--border);
  border-radius: 1.5rem;
  background: var(--card);
  box-shadow: 0 2px 6px rgb(8 38 24 / 0.06), 0 18px 36px -18px rgb(8 38 24 / 0.28), 0 40px 70px -40px rgb(8 38 24 / 0.5);
}
.loc-map {
  position: relative; isolation: isolate; overflow: hidden;
  height: clamp(300px, 70vw, 380px);
  border-radius: 1rem;
  background: var(--muted);
}
@media (min-width: 768px) {
  .loc-map { height: auto; flex: 1; min-height: 420px; }
}
.loc-skeleton {
  position: absolute; inset: 0; z-index: 0;
  background: linear-gradient(100deg, var(--muted) 30%, color-mix(in oklab, var(--muted) 55%, white) 50%, var(--muted) 70%);
  background-size: 200% 100%;
  animation: loc-shimmer 1.6s ease-in-out infinite;
}
@keyframes loc-shimmer { to { background-position: -200% 0; } }
.loc-iframe {
  position: absolute; inset: 0; z-index: 1;
  width: 100%; height: 100%; border: 0;
  filter: grayscale(0.3) saturate(0.95);
  opacity: 0;
  transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.6s;
}
.loc-iframe.is-ready { opacity: 1; }
.loc-map:hover .loc-iframe { filter: grayscale(0) saturate(1); }

.loc-bar {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 0.75rem; padding: 0.75rem 0.35rem 0.2rem;
}
.loc-place { display: flex; min-width: 0; align-items: center; gap: 0.6rem; }
.loc-place-icon {
  display: flex; width: 2.25rem; height: 2.25rem; flex: none;
  align-items: center; justify-content: center;
  border-radius: 0.75rem; background: var(--lime); color: #0c3b25;
}

.loc-dir {
  display: inline-flex; width: 100%; align-items: center; justify-content: center; gap: 0.5rem;
  height: 2.75rem; padding: 0 1.2rem; border-radius: 9999px;
  background: var(--primary); color: var(--primary-foreground);
  font-size: 13px; font-weight: 500;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.loc-dir:hover { transform: translateY(-2px); }
@media (min-width: 640px) { .loc-dir { width: auto; } }

.loc-contact {
  position: relative; overflow: hidden;
  border-radius: 1.5rem; padding: 1.5rem;
  box-shadow: 0 22px 40px -22px rgb(8 38 24 / 0.6);
  background: var(--deep); color: var(--primary-foreground);
}
.loc-contact::before {
  content: ""; position: absolute; right: -4rem; top: -4rem; width: 14rem; height: 14rem;
  border-radius: 9999px; pointer-events: none;
  background: radial-gradient(circle, color-mix(in oklab, var(--lime) 28%, transparent), transparent 70%);
}
@media (min-width: 640px) { .loc-contact { padding: 1.9rem; } }

.loc-btn {
  display: inline-flex; width: 100%; align-items: center; justify-content: center; gap: 0.55rem;
  height: 3.1rem; padding: 0 1.25rem; border-radius: 9999px;
  font-size: 14px; font-weight: 500;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s, color 0.3s;
}
.loc-btn:hover { transform: translateY(-2px); }
.loc-btn:active { transform: scale(0.98); }
.loc-btn-primary { background: var(--lime); color: #0c3b25; }
.loc-btn-ghost { border: 1px solid rgb(255 255 255 / 0.3); color: var(--primary-foreground); }
.loc-btn-ghost:hover { background: rgb(255 255 255 / 0.1); }
.loc-btn .loc-arrow { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.loc-btn:hover .loc-arrow { transform: translate(2px, -2px); }

/* Automatic call + WhatsApp animation: the two buttons take turns every 1.2s */
.loc-pulse { position: relative; }
.loc-pulse::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  animation: loc-ripple 2.4s ease-out infinite;
}
.loc-btn-primary { --ripple: 200 241 80; }
.loc-btn-ghost { --ripple: 37 211 102; }
.loc-btn-ghost::after, .loc-btn-ghost svg { animation-delay: 1.2s; }
.loc-ring { transform-origin: 50% 50%; animation: loc-ring 2.4s ease-in-out infinite; }
.loc-pop { animation: loc-pop 2.4s ease-in-out infinite; }
@keyframes loc-ripple {
  0% { box-shadow: 0 0 0 0 rgb(var(--ripple) / 0.65); }
  55%, 100% { box-shadow: 0 0 0 11px rgb(var(--ripple) / 0); }
}
@keyframes loc-ring {
  0%, 45%, 100% { transform: rotate(0); }
  5%, 15%, 25% { transform: rotate(-18deg); }
  10%, 20%, 30% { transform: rotate(18deg); }
  35% { transform: rotate(-8deg); }
  40% { transform: rotate(4deg); }
}
@keyframes loc-pop {
  0%, 40%, 100% { transform: scale(1) rotate(0); }
  10% { transform: scale(1.3) rotate(-10deg); }
  20% { transform: scale(0.95) rotate(6deg); }
  30% { transform: scale(1.15) rotate(0); }
}

@media (prefers-reduced-motion: reduce) {
  .loc-skeleton, .loc-ring, .loc-pop, .loc-pulse::after { animation: none; }
  .loc-iframe, .loc-btn, .loc-dir { transition: none; }
}
`;

export function LocationSection() {
  const [ready, setReady] = useState(false);
  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi, I'd like to plan a visit to Tarudhan Valley.")}`;

  return (
    <section id="location" className="location-section overflow-hidden bg-secondary/45 py-12 md:py-20">
      <style>{styles}</style>

      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="mb-7 flex items-end justify-between gap-6 md:mb-10">
          <div className="min-w-0">
            <SectionLabel>A little outside the ordinary</SectionLabel>
            <h2 className="serif-display mt-4 text-[clamp(2.1rem,1.4rem+2.8vw,3.9rem)] leading-[1.05]">Find your way here.</h2>
          </div>
          <MapPin className="mb-2 hidden size-6 shrink-0 text-primary md:block" aria-hidden="true" />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-stretch md:gap-8 lg:gap-12">
          {/* ---------- Left: address + contact ---------- */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={reveal} className="order-2 flex min-w-0 flex-col gap-6 md:order-1 md:justify-between">
            <div>
              <p className="mb-5 max-w-xl text-[15px] leading-7 text-muted-foreground md:text-base">
                Tarudhan Valley Golf Resort is at Village Dadu, on the Naurangpur–Tauru Road in Haryana. Plan a site visit to walk
                through the community, see the surroundings and ask about current availability. Call or WhatsApp us before you set out.
              </p>
              <span className="text-[12px] uppercase tracking-[0.17em] text-muted-foreground">The address</span>
              <address className="mt-3 max-w-md text-[15px] not-italic leading-7 text-foreground">
                Village Dadu, Tarudhan Valley Golf Resort,<br />
                Naurangpur–Tauru Road,<br />
                Bissar Akbarpur, Haryana 122105,<br />
                India.
              </address>
            </div>

            <div className="loc-contact">
              <div className="relative">
                <p className="text-[11px] uppercase tracking-[0.16em] text-lime">Ask about a visit</p>
                <h3 className="serif-display mt-2 text-[1.9rem] leading-[1.05] sm:text-3xl">Speak with Tarudhan Valley.</h3>
                <p className="mt-2 text-sm leading-6 text-primary-foreground/70">Sales enquiries · Current availability · Site visits</p>

                <div className="mt-5 grid gap-3 min-[420px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  <a href={`tel:${PHONE_TEL}`} className="loc-btn loc-btn-primary loc-pulse">
                    <Phone className="loc-ring size-4" aria-hidden="true" /> Call now
                  </a>
                  <a href={waLink} target="_blank" rel="noreferrer" className="loc-btn loc-btn-ghost loc-pulse">
                    <MessageCircle className="loc-pop size-4" aria-hidden="true" /> WhatsApp
                  </a>
                </div>
                <a href={`tel:${PHONE_TEL}`} className="mt-4 inline-block text-sm text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline">{PHONE_DISPLAY}</a>
              </div>
            </div>
          </motion.div>

          {/* ---------- Right: map ---------- */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={reveal} className="order-1 min-w-0 md:order-2">
            <div className="loc-frame">
              <div className="loc-map">
                {!ready && <div className="loc-skeleton" aria-hidden="true" />}
                <iframe
                  title="Map showing Tarudhan Valley Golf Resort near Village Dadu, Haryana"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setReady(true)}
                  className={`loc-iframe ${ready ? "is-ready" : ""}`}
                />
              </div>
              {/* Sits under the map so nothing covers Google's own info box or controls */}
              <div className="loc-bar">
                <div className="loc-place">
                  <span className="loc-place-icon"><MapPin className="size-4" aria-hidden="true" /></span>
                  <span className="min-w-0 text-[13px] font-medium leading-5">Tarudhan Valley Golf Resort</span>
                </div>
                <a href={MAP_LINK} target="_blank" rel="noreferrer" className="loc-dir">
                  <Navigation className="size-4" aria-hidden="true" /> Open directions <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}