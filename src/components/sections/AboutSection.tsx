import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { ArrowUpRight, Building2, Flag, Hotel, Home, KeyRound, MapPin, ShieldCheck, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { residences } from "@/lib/residences";
import { SectionLabel } from "./section-label";
import TarudhanHotel from "../../assets/Tarudhan-hotel.png";
import TarudhanAerial from "../../assets/Tarudhan-Aerial.png"
import TarudhanArea from "../../assets/Tarudhan-area.png"
import Tarudhanfront from "../../assets/Tarudhan-hotel-front.png"
import TarudhanVilla from "../../assets/Tarudhan-Villas-new.png"
import TarudhanCourse from "../../assets/Tarudhan-golf.png"
import TarudhanAll from "../../assets/645200c9-33d2-4771-8d1c-4ca2b77d3ab8 (1).png"
import TarudhanValley from "/images/tarudhan-hero.webp"

/* ------------------------------------------------------------------ data
 * Facts come from the developer's project page and the hotel operator's fact sheet.
 * Investment copy is deliberately non-promissory: no return figures are stated.
 * ------------------------------------------------------------------------ */

type Feature = {
  icon: LucideIcon;
  tag: string;
  title: string;
  text: string;
  src: string;
  pos: string;
  alt: string;
  shape: string;
};

/* Different silhouettes so the marquee feels like a collage, not a row of boxes. */
const SHAPES = {
  arch: "rounded-t-[999px] rounded-b-[1.75rem]",
  leaf: "rounded-tl-[5rem] rounded-tr-[1.75rem] rounded-b-[1.75rem]",
  soft: "rounded-[1.75rem]",
  scoop: "rounded-tr-[5rem] rounded-tl-[1.75rem] rounded-b-[1.75rem]",
} as const;

const features: Feature[] = [
  {
    icon: TrendingUp,
    tag: "Investment",
    title: "Strong ROI potential",
    text: "Limited inventory: 141 units across 65 acres in a golf-led community. Ask for current pricing and resale data; returns are not guaranteed.",
    src: TarudhanAerial,
    pos: "70% 45%",
    alt: "Illustrative aerial view of the Tarudhan Valley community",
    shape: SHAPES.arch,
  },
  {
    icon: Building2,
    tag: "Commercial",
    title: "Commercial & hospitality scope",
    text: "A resort hotel, conferencing facilities and banquet lawns on site support events and hospitality use. Confirm permitted use for each unit.",
    src: TarudhanArea,
    pos: "40% 60%",
    alt: "Illustrative view of the resort leisure area",
    shape: SHAPES.leaf,
  },
  {
    icon: KeyRound,
    tag: "Ready",
    title: "Ready to move",
    text: "The community is completed, so you can move in or put the home to use without waiting on construction timelines.",
    src: TarudhanVilla,
    pos: "80% 55%",
    alt: "Illustrative view of a completed villa",
    shape: SHAPES.soft,
  },
  {
    icon: Hotel,
    tag: "Hospitality",
    title: "Branded hotel on site",
    text: "Lemon Tree Hotels operates the resort hotel, bringing an established hospitality name into the valley.",
    src: Tarudhanfront,
    pos: "20% 50%",
    alt: "Illustrative view across the course towards the resort",
    shape: SHAPES.scoop,
  },
  {
    icon: Flag,
    tag: "Lifestyle",
    title: "Golf lifestyle, built in",
    text: "A nine-hole course by Graham Cooke and a driving range: the draw for weekend-home and second-home buyers.",
    src: TarudhanCourse,
    pos: "center",
    alt: "Illustrative view of the nine-hole golf course",
    shape: SHAPES.arch,
  },
  {
    icon: Home,
    tag: "Choice",
    title: "A home for every plan",
    text: "Studio apartments, villas and Balinese-style wooden cottages suit different budgets, uses and stages of life.",
    src: TarudhanAll,
    pos: "25% 60%",
    alt: "Illustrative view of villa terraces",
    shape: SHAPES.leaf,
  },
  {
    icon: ShieldCheck,
    tag: "Community",
    title: "Gated, green, amenity-rich",
    text: "65 landscaped acres with a clubhouse, spa, swimming pool and sports facilities inside a gated community.",
    src: TarudhanValley,
    pos: "20% 60%",
    alt: "Illustrative view of the landscaped community",
    shape: SHAPES.soft,
  },
  {
    icon: MapPin,
    tag: "Location",
    title: "Manesar, Gurugram",
    text: "On Naurangpur–Tauru Road in the Manesar area of Gurugram district, within reach of the wider Delhi NCR.",
    src: TarudhanHotel,
    pos: "70% 40%",
    alt: "Illustrative view of the valley setting",
    shape: SHAPES.scoop,
  },
];

const facts = [
  ["Type", "Studio apartments, villas"],
  ["Price", "On request"],
  ["Area", "65 acres"],
  ["Units", "141"],
  ["Status", "Completed"],
  ["RERA", "N/A, as listed"],
] as const;

const onProperty = ["Apartments", "Villas", "Balinese-style wooden cottages", "Clubhouse", "Resort hotel", "Conferencing facilities", "Golf driving range"] as const;

/* ------------------------------------------------------------------ motion helpers */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Passes the parent's "hidden / show" state down to the image and caption variants below. */
const pass: Variants = { hidden: {}, show: {} };
/** `custom` on the card is a delay in seconds. */
const wipe: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: (d: number = 0) => ({ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, delay: d, ease: EASE } }),
};
const settle: Variants = {
  hidden: { scale: 1.22 },
  show: (d: number = 0) => ({ scale: 1, transition: { duration: 1.8, delay: d, ease: EASE } }),
};
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (d: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: d + 0.6, ease: EASE } }),
};

/**
 * Headline: every word slides up out of its own mask when the heading scrolls into view.
 * The observed element is the (unclipped) parent, so the reveal always fires.
 */
function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.span
      aria-label={text}
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className="inline-block" variants={{ hidden: { y: "112%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

function Word({ word, i, n, progress, still }: { word: string; i: number; n: number; progress: MotionValue<number>; still: boolean }) {
  const start = (i / n) * 0.8;
  const opacity = useTransform(progress, [start, Math.min(start + 0.2, 1)], still ? [1, 1] : [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">{word}</motion.span>{" "}
    </>
  );
}

/** Statement that fills in word by word as you scroll past it. */
function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={`${w}-${i}`} word={w} i={i} n={words.length} progress={scrollYProgress} still={reduce} />)}
    </p>
  );
}

/**
 * Image with a shimmer while it loads, a wipe-up reveal, a slow settle-zoom, a gentle scroll
 * parallax, and a clean fallback (no broken-image icon or alt text) if the file is missing.
 * Must sit inside a parent that has initial="hidden" whileInView="show" (see HomeCard).
 */
function RevealImage({ src, alt, pos, custom = 0 }: { src: string; alt: string; pos: string; custom?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["-32px", "32px"]);

  return (
    <motion.div ref={ref} variants={wipe} custom={custom} className="absolute inset-0 overflow-hidden bg-deep">
      {!loaded && !failed && <span className="absolute inset-0 animate-pulse bg-muted/70" aria-hidden="true" />}
      {failed ? (
        <span className="absolute inset-0 bg-gradient-to-br from-deep via-primary/80 to-deep" aria-hidden="true" />
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          variants={settle}
          custom={custom}
          style={{ y, objectPosition: pos }}
          className={`absolute left-0 top-[-2rem] h-[calc(100%+4rem)] w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </motion.div>
  );
}

type Residence = (typeof residences)[number];

function HomeCard({ r, n, delay, className = "" }: { r: Residence; n: number; delay: number; className?: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={pass} custom={delay} className={`h-full ${className}`}>
      <Link
        to="/residences/$slug"
        params={{ slug: r.slug }}
        aria-label={`View details of ${r.title}`}
        className="group relative block h-full min-h-[260px] overflow-hidden rounded-[1.5rem] bg-deep"
      >
        <RevealImage src={r.image} alt={r.imageAlt} pos={r.imagePos} custom={delay} />
        <div className="bg-image-scrim absolute inset-0" />
        <motion.span variants={rise} custom={delay} className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-lime text-deep transition-transform duration-300 group-hover:rotate-45 md:right-4 md:top-4 md:size-11">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </motion.span>
        <motion.div variants={rise} custom={delay} className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground md:p-5">
          <span className="block text-[11px] tracking-[0.16em] text-primary-foreground/70">{String(n).padStart(2, "0")}</span>
          <span className="serif-display mt-1 block text-xl leading-tight md:text-2xl">{r.title}</span>
          <span className="mt-1 block text-xs text-primary-foreground/80 md:text-[13px]">{r.cardLine}</span>
          <span className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-lime">View details</span>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function FeatureCard({ f, index }: { f: Feature; index: number }) {
  const Icon = f.icon;
  return (
    <article
      className={`about-feature group relative mr-4 flex min-h-[430px] w-[272px] shrink-0 flex-col justify-end overflow-hidden bg-deep sm:min-h-[470px] sm:w-[310px] lg:min-h-[510px] lg:w-[350px] ${f.shape} ${index % 2 ? "translate-y-6 lg:translate-y-8" : ""}`}
    >
      <img src={f.src} alt={f.alt} loading="lazy" decoding="async" width={680} height={1000} style={{ objectPosition: f.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <div className="bg-image-scrim absolute inset-0" />
      <span className="absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">{f.tag}</span>
      {/* In normal flow with an even margin, so the panel always sits inside the card's rounded corners */}
      <div className="relative m-3 rounded-2xl border border-white/20 bg-black/40 p-4 text-primary-foreground backdrop-blur-md sm:m-4 sm:p-5">
        <span className="flex size-9 items-center justify-center rounded-full bg-lime text-deep"><Icon className="size-4" aria-hidden="true" /></span>
        <h3 className="serif-display mt-3 text-xl leading-tight sm:text-2xl">{f.title}</h3>
        <p className="mt-2 text-[13px] leading-5 text-primary-foreground/85">{f.text}</p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ section */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export function AboutSection() {
  // Layout order: the villas are the large feature image; Orchard Homes and Studio Apartments sit beside the text.
  const [orchard, villas, studio] = [residences[0], residences[1], residences[2]];

  return (
    <section id="about" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1520px] px-6 md:px-12 lg:px-16">
        {/* ---------- Editorial intro ---------- */}
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[1.2fr_1fr] lg:gap-x-14">
          {/* Left: headline + large feature image */}
          <div className="flex min-w-0 flex-col gap-7 md:gap-9">
            <div>
              <motion.p {...fadeUp(0)} className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />About Tarudhan Valley
              </motion.p>
              <h2 className="serif-display mt-4 text-[clamp(2.4rem,1.2rem+4.6vw,5rem)] leading-[1.02] tracking-[-0.035em]">
                <RevealWords text="Live where golf is part of the view." delay={0.1} />
              </h2>
            </div>
            {villas && <HomeCard r={villas} n={2} delay={0.1} className="min-h-[300px] flex-1 sm:min-h-[400px] lg:min-h-[440px]" />}
          </div>

          {/* Right: two tall cards, about text, scroll-filled statement */}
          <div className="flex min-w-0 flex-col gap-8 md:gap-10">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {orchard && <HomeCard r={orchard} n={1} delay={0.2} className="aspect-[3/4]" />}
              {studio && <HomeCard r={studio} n={3} delay={0.35} className="aspect-[3/4]" />}
            </div>

            <motion.div {...fadeUp(0.1)} className="grid gap-5 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-foreground">About us</p>
                <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                  Spread across 65 lush green acres in Manesar, Gurugram, Tarudhan Valley is an exclusive gated golf community surrounded by scenic landscapes and tranquil open spaces.
                </p>
              </div>
              <p className="text-[15px] leading-7 text-muted-foreground sm:pt-[1.65rem]">
                A nine-hole golf course designed by Graham Cooke anchors an exceptional blend of golf homes, luxury villas, apartments and Balinese-inspired wooden cottages.
              </p>
            </motion.div>

            <ScrollWords
              text="Golf homes, a resort hotel and 65 green acres, all in one gated valley."
              className="serif-display text-[clamp(1.7rem,1rem+2.4vw,3.1rem)] leading-[1.08] tracking-[-0.03em]"
            />

            <motion.div {...fadeUp(0.1)} className="flex items-center gap-4 border-t border-border pt-5">
              <span className="flex -space-x-2" aria-hidden="true">
                {["S", "G"].map((letter, i) => (
                  <span key={letter} className={`flex size-10 items-center justify-center rounded-full border-2 border-background text-sm font-medium ${i === 0 ? "bg-primary text-primary-foreground" : "bg-lime text-deep"}`}>{letter}</span>
                ))}
              </span>
              <p className="text-sm leading-5 text-muted-foreground">
                <strong className="font-medium text-foreground">Tarudhan Valley Golf Resort</strong>
                <br />
                Nine-hole golf course by Graham Cooke
              </p>
            </motion.div>
          </div>
        </div>

        {/* ---------- Row 2: heading for the key-feature marquee ---------- */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
          <div>
            <SectionLabel>Key features</SectionLabel>
            <h2 className="serif-display mt-5 max-w-2xl text-4xl leading-[1.02] md:text-6xl">Why buyers and investors look twice.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:text-base lg:justify-self-end">
            A completed golf community with a branded hotel, flexible home types and room for hospitality and events. Hover to pause, or just watch it glide.
          </p>
        </motion.div>
      </div>

      {/* ---------- Infinite marquee: full-bleed, drifts in from the right ---------- */}
      <motion.div initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="about-marquee mt-10 md:mt-14" role="region" aria-label="Key features of Tarudhan Valley">
        <div className="about-marquee-track pb-12 lg:pb-14">
          {features.map((f, i) => <FeatureCard key={f.title} f={f} index={i} />)}
          {/* duplicate set makes the loop seamless; hidden from assistive tech */}
          <div className="flex" aria-hidden="true">
            {features.map((f, i) => <FeatureCard key={`dup-${f.title}`} f={f} index={i} />)}
          </div>
        </div>
      </motion.div>

      <div className="mx-auto max-w-[1520px] px-6 md:px-12 lg:px-16">
        {/* CTA */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={reveal} className="flex flex-col gap-4 rounded-[1.75rem] bg-deep p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="serif-display text-2xl md:text-3xl">Pricing is on request.</p>
            <p className="mt-1 text-sm text-primary-foreground/75">Ask about current availability, unit types and permitted use.</p>
          </div>
          <a href="#location" className="inline-flex h-[3.1rem] w-full items-center justify-center gap-3 rounded-full bg-lime px-6 text-[15px] font-medium text-deep transition-transform duration-300 hover:-translate-y-0.5 md:w-auto"><span className="size-2 rounded-full bg-deep" />Request details<ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </motion.div>

        {/* ---------- Details table ---------- */}
        <motion.dl initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={reveal} className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-14 md:grid-cols-3 xl:grid-cols-6">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-card p-4 md:p-5">
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary/70">{label}</dt>
              <dd className="serif-display mt-1.5 text-lg md:text-xl">{value}</dd>
            </div>
          ))}
        </motion.dl>

        {/* ---------- On the property ---------- */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
          <p className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">On the property</p>
          <ul className="flex flex-wrap gap-2">
            {onProperty.map((item) => (
              <li key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">{item}</li>
            ))}
          </ul>
        </motion.div>

        <p className="mt-6 max-w-3xl text-[12px] leading-5 text-muted-foreground">
          Details are as published by the developer and hotel operator and may change; please verify directly before making any decision. Real estate returns are not guaranteed, and permitted use varies by unit. Images are illustrative.
        </p>
      </div>
    </section>
  );
}