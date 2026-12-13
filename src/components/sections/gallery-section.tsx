import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { SectionLabel } from "./section-label";
import SwimmingPool from "../../assets/gallery/swimming-pool.webp";
import LeisureClub from "../../assets/gallery/leisure-club.webp";
import OrchardHomes from "../../assets/gallery/orchard-homes.webp";
import StudioApartments from "../../assets/Studio-Appart.png";
import GolfVillas from "../../assets/gallery/golf-villas.webp";
import Hotel from "../../assets/gallery/club-house.webp";
import Restaurant from "../../assets/gallery/restaurant.webp";
import GolfCourse from "../../assets/gallery/golf-course.webp";
import AerialView from "../../assets/gallery/aerial-view.webp";
import Courtyard from "../../assets/gallery/courtyard.webp";

const DURATION = 6; // seconds each slide stays on screen

/* SEO: used only for the image gallery structured data below. TODO: your real domain. */
const SITE_URL = "https://www.yourdomain.com";
const absolute = (src: string) => {
  try {
    return new URL(src, SITE_URL).href;
  } catch {
    return src;
  }
};

type Slide = { src: string; pos: string; alt: string; tag: string; title: string; desc: string };

/* SEO: each alt names what the picture shows plus the project. Titles match the Residences, Amenities
   and Ownership sections (Clubhouse, Orchard Homes, Golf villas, Studio apartments). Verify the sizes
   in the descriptions with the developer before publishing. */
const slides: Slide[] = [
  {
    src: SwimmingPool, pos: "50% 60%",
    alt: "Swimming pool with loungers and lawns at sunset, Tarudhan Valley, Manesar",
    tag: "Leisure", title: "Swimming pool",
    desc: "A resort-style pool framed by lawns, loungers and umbrellas, made for slow afternoons and golden-hour evenings.",
  },
  {
    src: LeisureClub, pos: "50% 60%",
    alt: "Round plunge pool in a terracotta courtyard with green awnings at the Tarudhan Valley leisure club",
    tag: "Leisure", title: "Sports & leisure club",
    desc: "Sports facilities, a spa and a plunge-pool courtyard to unwind in, all part of the community's leisure offering.",
  },
  {
    src: OrchardHomes, pos: "50% 55%",
    alt: "Landscaped lane lined with hedges and villas, Orchard Homes at Tarudhan Valley",
    tag: "Residences", title: "Orchard Homes",
    desc: "Bali-style homes set among the greens, with generous living space on quiet, hedge-lined lanes.",
  },
  {
    src: StudioApartments, pos: "50% 50%",
    alt: "Studio apartment balcony with seating overlooking the golf course at Tarudhan Valley",
    tag: "Residences", title: "Studio apartments",
    desc: "Compact, easy living from 950 to 1,100 sq ft, with balconies that open onto the greens.",
  },
  {
    src: GolfVillas, pos: "30% 50%",
    alt: "Row of golf villas along a tree-lined road at Tarudhan Valley, Manesar",
    tag: "Residences", title: "Golf villas",
    desc: "2 BHK and 3 BHK villas by the course, on 250 and 350 sq yd plots.",
  },
  {
    src: Hotel,
    pos: "50% 55%",
    alt: "Lemon Tree Hotel at Tarudhan Valley Golf Resort, Manesar, Gurugram, showcasing its welcoming hotel entrance and resort architecture.",
    tag: "Hospitality",
    title: "Lemon Tree Hotel",
    desc: "Discover a relaxing hospitality experience at Lemon Tree Hotel, Tarudhan Valley, surrounded by lush greenery, golf course views and the tranquil charm of a resort setting.",
  }, {
    src: Restaurant, pos: "50% 55%",
    alt: "Restaurant with buffet counter and floor-to-ceiling windows over the golf course at Tarudhan Valley",
    tag: "Community", title: "The restaurant",
    desc: "An airy dining hall with a buffet counter and floor-to-ceiling windows that look out over the greens.",
  },
  {
    src: GolfCourse, pos: "50% 60%",
    alt: "Golf course fairway with a stone bridge over the water at Tarudhan Valley, Manesar",
    tag: "Golf", title: "The golf course",
    desc: "A nine-hole course designed by Graham Cooke, with a driving range alongside and water features along the fairways.",
  },
  {
    src: AerialView, pos: "45% 50%",
    alt: "Aerial view of the Tarudhan Valley community, golf fairways and villas",
    tag: "Community", title: "The valley from above",
    desc: "Homes, fairways, water bodies and the clubhouse, all within one green, planned community.",
  },
  {
    src: Courtyard, pos: "50% 50%",
    alt: "Shaded courtyard with frangipani trees and terracotta paving at Tarudhan Valley",
    tag: "Community", title: "Garden courtyards",
    desc: "Shaded courtyards of frangipani and terracotta, a quiet pause between the clubhouse and the greens.",
  },
];

/* SEO: structured data so search engines know the whole set of pictures, even though the carousel
   only keeps one picture in the page at a time. Gives context only; Google shows no special result for it. */
const gallerySchema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Tarudhan Valley photo gallery",
  description: "Pictures of the golf villas, Orchard Homes, studio apartments, clubhouse, pool and golf course at Tarudhan Valley, Manesar, Gurugram.",
  associatedMedia: slides.map((s) => ({
    "@type": "ImageObject",
    contentUrl: absolute(s.src),
    name: s.title,
    description: s.alt,
  })),
};

const styles = `
.gv-skel { position:absolute; inset:0; z-index:30; background:linear-gradient(100deg,oklch(.2 .03 151) 30%,oklch(.3 .04 151) 50%,oklch(.2 .03 151) 70%); background-size:200% 100%; animation:gv-shimmer 1.4s ease-in-out infinite; }
@keyframes gv-shimmer { to { background-position:-200% 0; } }
.gv-bar { display:block; height:100%; width:100%; transform-origin:left; transform:scaleX(0); background:var(--lime); animation:gv-progress ${DURATION}s linear forwards; }
@keyframes gv-progress { to { transform:scaleX(1); } }
.gv-fade { -webkit-mask-image:linear-gradient(90deg,#000 82%,transparent); mask-image:linear-gradient(90deg,#000 82%,transparent); }
.gv-title-line { display:inline-block; overflow:hidden; vertical-align:top; padding-bottom:0.08em; margin-right:0.25em; }
@media (prefers-reduced-motion: reduce) { .gv-skel { animation:none; } .gv-bar { animation:none; transform:scaleX(1); } }
`;

function useMedia(query: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [query]);
  return m;
}

export function GallerySection() {
  const items = slides;
  const n = items.length;

  const reduce = useReducedMotion();
  const desktop = useMedia("(min-width: 1024px)");

  /* `z` grows on every change so the incoming image always stacks above the outgoing one */
  const [view, setView] = useState({ active: 0, z: 1 });
  const { active, z } = view;
  const [ready, setReady] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const frameRef = useRef<HTMLDivElement>(null);

  const running = !reduce && !userPaused && !hover && inView && tabVisible && ready;

  const step = useCallback(
    (d: number) => setView((v) => ({ active: (((v.active + d) % n) + n) % n, z: v.z + 1 })),
    [n],
  );
  const jump = useCallback(
    (i: number) => setView((v) => (v.active === i ? v : { active: i, z: v.z + 1 })),
    [],
  );
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  /* never leave the section blank: reveal content even if the first image's onLoad never fires */
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  /* pause when off-screen or tab hidden */
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    const vis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  /* preload the next two images */
  useEffect(() => {
    [1, 2].forEach((d) => {
      const it = items[(active + d) % n];
      if (it) new Image().src = it.src;
    });
  }, [active, items, n]);

  const upcoming = useMemo(() => Array.from({ length: n - 1 }, (_, k) => (active + 1 + k) % n), [active, n]);
  const cur = items[active]!;

  /* where the incoming image starts: roughly where the first small card sits */
  const from = desktop ? { t: 40, r: 40, b: 14, l: 46 } : { t: 62, r: 64, b: 8, l: 5 };
  const endClip = "inset(0% 0% 0% 0% round 0px)";
  const startClip = reduce ? endClip : `inset(${from.t}% ${from.r}% ${from.b}% ${from.l}% round 24px)`;

  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) next();
    else if (info.offset.x > 60) prev();
  };

  const words = cur.title.split(" ");

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="overflow-hidden bg-background pt-10 md:pt-16">
      <style>{styles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }} />

      <motion.div
        ref={frameRef}
        role="region"
        tabIndex={0}
        onPanEnd={onPanEnd}
        style={{ touchAction: "pan-y" }}
        /* hover-pause for real mice only (touch taps would otherwise leave it stuck paused),
           focus-pause for keyboard focus only (mouse clicks on buttons must not freeze it) */
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
        onFocus={(e) => {
          if ((e.target as HTMLElement).matches(":focus-visible")) setHover(true);
        }}
        onBlur={() => setHover(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        initial={{ opacity: 0, y: reduce ? 0 : 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="film-frame relative isolate h-auto min-h-[min(92svh,780px)] w-full overflow-hidden bg-deep text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime md:h-[92svh] md:min-h-[680px] md:max-h-[920px]"
        aria-roledescription="carousel"
        aria-label="Tarudhan Valley photo gallery"
      >
        {/* ---------- Background stack ---------- */}
        <div className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.div
              key={cur.title}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: z }}
              initial={{ clipPath: startClip }}
              animate={{ clipPath: endClip }}
              exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.5 } }}
              transition={{ duration: reduce ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.img
                src={cur.src}
                alt={cur.alt}
                ref={(el) => {
                  if (el?.complete) setReady(true); // already cached: onLoad won't fire
                }}
                width={1728}
                height={1152}
                decoding="async"
                draggable={false}
                onLoad={() => setReady(true)}
                onError={() => setReady(true)}
                initial={{ scale: reduce ? 1 : 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: reduce ? 0 : DURATION + 1.5, ease: "easeOut" }}
                style={{ objectPosition: cur.pos }}
                className="size-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {/* stronger bottom scrim on small screens, where text sits over more of the image */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/25 to-black/40 md:from-black/75 md:via-black/15 md:to-black/35" />
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
          <AnimatePresence>
            {!ready && <motion.span key="skel" className="gv-skel" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} aria-hidden="true" />}
          </AnimatePresence>
        </div>

        {/* ---------- Content ---------- */}
        <div className="relative z-10 mx-auto flex h-full min-h-[inherit] w-full max-w-[1920px] flex-col justify-between gap-8 px-5 pb-5 pt-6 sm:px-8 md:gap-10 md:px-12 md:pb-9 md:pt-10 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <SectionLabel light>Photo gallery</SectionLabel>
            <h2 id="gallery-heading" className="serif-display mt-2 text-xl leading-tight sm:text-2xl md:text-3xl">Tarudhan Valley, in view.</h2>
          </motion.div>

          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
            {/* ----- Title block. Announced politely only when the slideshow is paused, so it does not
                   interrupt a screen-reader user every few seconds. ----- */}
            <div className="min-w-0" aria-live={running ? "off" : "polite"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={cur.title} exit={{ opacity: 0, y: -14, transition: { duration: 0.3 } }}>
                  <motion.p
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: ready ? 1 : 0, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-sm text-primary-foreground/85"
                  >
                    Tarudhan Valley, Manesar · {cur.tag}
                  </motion.p>

                  <h3 className="serif-display mt-3 max-w-4xl text-[clamp(2.1rem,1rem+5.6vw,6rem)] font-medium leading-[0.98]">
                    {words.map((w, i) => (
                      <span key={i} className="gv-title-line">
                        <motion.span
                          className="inline-block"
                          initial={{ y: "110%" }}
                          animate={{ y: ready ? "0%" : "110%" }}
                          transition={{ duration: 0.8, delay: 0.55 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {w}
                        </motion.span>
                      </span>
                    ))}
                  </h3>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: ready ? 1 : 0, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.85 }}
                    className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/90 md:text-base md:leading-7"
                  >
                    {cur.desc}
                  </motion.p>

                  <motion.a
                    href="#location"
                    aria-label="Plan a visit to Tarudhan Valley"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: ready ? 1 : 0, y: 0 }}
                    transition={{ duration: 0.7, delay: 1 }}
                    className="mt-5 inline-flex h-11 items-center gap-3 rounded-full border border-white/40 bg-white/10 pl-5 pr-2 text-sm backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    Plan a visit
                    <span className="flex size-7 items-center justify-center rounded-full bg-lime text-deep"><ArrowRight className="size-3.5" aria-hidden="true" /></span>
                  </motion.a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ----- Cards + controls ----- */}
            <div className="min-w-0 lg:w-[min(48vw,760px)]">
              <div className="gv-fade -mr-5 overflow-hidden pr-5 sm:-mr-8 sm:pr-8 md:-mr-12 md:pr-12 lg:-mr-16 lg:pr-16">
                {/* `relative` is required so AnimatePresence popLayout positions exiting cards correctly */}
                <div className="relative flex gap-2.5 sm:gap-3 md:gap-4">
                  <AnimatePresence mode="popLayout" initial>
                    {upcoming.map((idx, k) => {
                      const it = items[idx]!;
                      return (
                        <motion.button
                          key={it.title}
                          type="button"
                          layout={!reduce}
                          onClick={() => jump(idx)}
                          aria-label={`Show ${it.title}`}
                          initial={{ opacity: 0, x: reduce ? 0 : 60, scale: reduce ? 1 : 0.92 }}
                          animate={{ opacity: ready ? 1 : 0, x: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 28, delay: k * 0.05 }}
                          className="group relative h-[140px] w-[100px] shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-black/30 text-left shadow-xl sm:h-[190px] sm:w-[130px] md:h-[220px] md:w-[150px] lg:h-[250px] lg:w-[172px]"
                        >
                          {/* decorative thumbnail: the button's label already names it */}
                          <img src={it.src} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: it.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                          <span className="absolute inset-x-2.5 bottom-2.5 md:inset-x-3 md:bottom-3">
                            <span className="block truncate text-[11px] text-white/70">{it.tag}</span>
                            <span className="serif-display mt-0.5 block line-clamp-2 text-[14px] leading-[1.1] text-white md:text-[17px]">{it.title}</span>
                          </span>
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 sm:gap-2.5 md:mt-5 md:gap-3">
                <button type="button" onClick={prev} aria-label="Previous image" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-colors hover:bg-lime hover:text-deep"><ArrowLeft className="size-4" aria-hidden="true" /></button>
                <button type="button" onClick={next} aria-label="Next image" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-colors hover:bg-lime hover:text-deep"><ArrowRight className="size-4" aria-hidden="true" /></button>

                <div className="h-px min-w-0 flex-1 overflow-hidden bg-white/25" role="presentation">
                  <span
                    key={`${active}-${reduce}`}
                    className="gv-bar"
                    style={{ animationPlayState: running ? "running" : "paused" }}
                    onAnimationEnd={next}
                  />
                </div>

                {!reduce && (
                  <button type="button" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? "Play slideshow" : "Pause slideshow"} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/35 text-white/90 transition-colors hover:bg-white/15">
                    {userPaused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
                  </button>
                )}

                <p role="img" className="serif-display shrink-0 text-3xl leading-none tabular-nums md:text-5xl" aria-label={`Image ${active + 1} of ${n}`}>
                  {String(active + 1).padStart(2, "0")}
                  <span className="ml-1 align-top text-xs text-white/55 md:text-sm">/{String(n).padStart(2, "0")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* SEO + accessibility: the carousel keeps only one slide in the page at a time, so this text-only
          index lists every view for crawlers and screen-reader users. No pictures, so no extra downloads. */}
      <ul className="sr-only" aria-label="All Tarudhan Valley gallery views">
        {items.map((it) => (
          <li key={it.title}>{it.title}: {it.desc}</li>
        ))}
      </ul>

      {/* <p className="mx-auto max-w-[1520px] px-5 py-3 text-[12px] leading-5 text-muted-foreground sm:px-8 md:px-12 lg:px-16">Illustrative imagery, not a verified photograph of the property.</p> */}
    </section>
  );
}