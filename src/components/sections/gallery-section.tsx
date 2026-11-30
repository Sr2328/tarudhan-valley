import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { SectionLabel } from "./section-label";

const DURATION = 6; // seconds each slide stays on screen

type Slide = { src: string; pos: string; alt: string; tag: string; title: string; desc: string };

/* TODO: replace each src with its own photo, e.g. /images/gallery/orchard-homes.webp.
   Until then these reuse your existing images with different crops. */
const slides: Slide[] = [
  {
    src: "/images/tarudhan-pool.webp", pos: "50% 55%",
    alt: "Illustrative view of the swimming pool and loungers",
    tag: "Leisure", title: "Swimming pool",
    desc: "A resort-style pool with loungers and shaded seating, made for slow afternoons inside the gates.",
  },
  {
    src: "/images/tarudhan-pool.webp", pos: "20% 40%",
    alt: "Illustrative view of the sports and leisure club",
    tag: "Leisure", title: "Sports & leisure club",
    desc: "Sports facilities, a spa and spaces to unwind, all part of the community's leisure offering.",
  },
  {
    src: "/images/tarudhan-hero.webp", pos: "62% 55%",
    alt: "Illustrative view of Orchard Homes set among trees",
    tag: "Residences", title: "Orchard Homes",
    desc: "Bali-style homes set among the greens, with generous living space and a calm, leafy outlook.",
  },
  {
    src: "/images/tarudhan-pool.webp", pos: "85% 50%",
    alt: "Illustrative view near the studio apartments",
    tag: "Residences", title: "Studio apartments",
    desc: "Compact, easy living from 950 to 1,100 sq ft, close to the pool and the clubhouse.",
  },
  {
    src: "/images/tarudhan-villa.webp", pos: "center",
    alt: "Illustrative view of a golf villa",
    tag: "Residences", title: "Golf villas",
    desc: "2 BHK and 3 BHK villas by the course, on 250 and 350 sq yd plots.",
  },
  {
    src: "/images/tarudhan-hero.webp", pos: "30% 60%",
    alt: "Illustrative view of the clubhouse and grounds",
    tag: "Community", title: "Club house",
    desc: "The social heart of the community, for gatherings, leisure and weekend get-togethers.",
  },
  {
    src: "/images/tarudhan-course.webp", pos: "center",
    alt: "Illustrative view of the nine-hole golf course",
    tag: "Golf", title: "The golf course",
    desc: "A nine-hole course designed by Graham Cooke, with a driving range alongside.",
  },
];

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

  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const zRef = useRef(1);
  const frameRef = useRef<HTMLDivElement>(null);

  const running = !reduce && !userPaused && !hover && inView && tabVisible && ready;

  const go = useCallback(
    (i: number) => {
      const target = ((i % n) + n) % n;
      setActive((cur) => {
        if (cur === target) return cur;
        zRef.current += 1;
        return target;
      });
    },
    [n],
  );
  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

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
  const cur = items[active];

  /* where the incoming image starts: roughly where the first small card sits */
  const from = desktop ? { t: 40, r: 40, b: 14, l: 46 } : { t: 62, r: 64, b: 8, l: 5 };
  const startClip = `inset(${from.t}% ${from.r}% ${from.b}% ${from.l}% round 24px)`;
  const endClip = "inset(0% 0% 0% 0% round 0px)";

  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) next();
    else if (info.offset.x > 60) prev();
  };

  const words = cur.title.split(" ");

  return (
    <section id="gallery" className="overflow-hidden bg-background pt-10 md:pt-16">
      <style>{styles}</style>

      <motion.div
        ref={frameRef}
        onPanEnd={onPanEnd}
        style={{ touchAction: "pan-y" }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="film-frame relative isolate h-[92svh] min-h-[660px] max-h-[920px] w-full overflow-hidden bg-deep text-primary-foreground"
        aria-roledescription="carousel"
        aria-label="Tarudhan Valley gallery"
      >
        {/* ---------- Background stack ---------- */}
        <div className="absolute inset-0 -z-10">
          <AnimatePresence initial={false}>
            <motion.div
              key={cur.title}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: zRef.current }}
              initial={{ clipPath: startClip }}
              animate={{ clipPath: endClip }}
              exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.img
                src={cur.src}
                alt={cur.alt}
                width={1728}
                height={1152}
                decoding="async"
                draggable={false}
                onLoad={() => setReady(true)}
                onError={() => setReady(true)}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: DURATION + 1.5, ease: "easeOut" }}
                style={{ objectPosition: cur.pos }}
                className="size-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/75 via-black/15 to-black/35" />
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
          <AnimatePresence>
            {!ready && <motion.span key="skel" className="gv-skel" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} aria-hidden="true" />}
          </AnimatePresence>
        </div>

        {/* ---------- Content ---------- */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1920px] flex-col justify-between px-5 pb-5 pt-6 sm:px-8 md:px-12 md:pb-9 md:pt-10 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <SectionLabel light>A closer look</SectionLabel>
            <h2 className="serif-display mt-2 text-xl leading-tight sm:text-2xl md:text-3xl">The valley, in view.</h2>
          </motion.div>

          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
            {/* ----- Title block ----- */}
            <div className="min-w-0" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={cur.title} exit={{ opacity: 0, y: -14, transition: { duration: 0.3 } }}>
                  <motion.p
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: ready ? 1 : 0, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex items-center gap-3 text-sm text-primary-foreground/85"
                  >
                    {/* <span className="h-px w-8 bg-lime" aria-hidden="true" /> */}
                    Manesar, Gurugram · {cur.tag}
                  </motion.p>

                  <h3 className="serif-display mt-3 max-w-4xl text-[clamp(2.4rem,1.1rem+5.6vw,6rem)] font-medium leading-[0.98]">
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
                    className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/85 md:text-base md:leading-7"
                  >
                    {cur.desc}
                  </motion.p>

                  <motion.a
                    href="#location"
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
                <div className="flex gap-2.5 sm:gap-3 md:gap-4">
                  <AnimatePresence mode="popLayout" initial>
                    {upcoming.map((idx, k) => {
                      const it = items[idx];
                      return (
                        <motion.button
                          key={it.title}
                          type="button"
                          layout
                          onClick={() => go(idx)}
                          aria-label={`Show ${it.title}`}
                          initial={{ opacity: 0, x: 60, scale: 0.92 }}
                          animate={{ opacity: ready ? 1 : 0, x: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ type: "spring", stiffness: 220, damping: 28, delay: k * 0.05 }}
                          className="group relative h-[150px] w-[104px] shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-black/30 text-left shadow-xl sm:h-[190px] sm:w-[130px] md:h-[220px] md:w-[150px] lg:h-[250px] lg:w-[172px]"
                        >
                          <img src={it.src} alt="" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: it.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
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

              <div className="mt-4 flex items-center gap-2.5 md:mt-5 md:gap-3">
                <button type="button" onClick={prev} aria-label="Previous image" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-colors hover:bg-lime hover:text-deep"><ArrowLeft className="size-4" /></button>
                <button type="button" onClick={next} aria-label="Next image" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-colors hover:bg-lime hover:text-deep"><ArrowRight className="size-4" /></button>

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
                    {userPaused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                  </button>
                )}

                <p className="serif-display shrink-0 text-3xl leading-none tabular-nums md:text-5xl" aria-label={`Image ${active + 1} of ${n}`}>
                  {String(active + 1).padStart(2, "0")}
                  <span className="ml-1 align-top text-xs text-white/55 md:text-sm">/{String(n).padStart(2, "0")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <p className="mx-auto max-w-[1520px] px-5 py-3 text-[12px] leading-5 text-muted-foreground sm:px-8 md:px-12 lg:px-16">Illustrative imagery, not a verified photograph of the property.</p>
    </section>
  );
}