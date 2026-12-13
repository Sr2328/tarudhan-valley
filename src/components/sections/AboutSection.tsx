import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Building2, Flag, Hotel, Home, KeyRound, MapPin, ShieldCheck, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";
import TarudhanHotel from "../../assets/Tarudhan-hotel.png";
import TarudhanAerial from "../../assets/Tarudhan-Aerial.png"
import TarudhanArea from "../../assets/Tarudhan-area.png"
import Tarudhanfront from "../../assets/Tarudhan-hotel-front.png"
import TarudhanVilla from "../../assets/Tarudhan-Villas-new.png"
import TarudhanCourse from "../../assets/Tarudhan-golf.png"
import TarudhanAll from "../../assets/645200c9-33d2-4771-8d1c-4ca2b77d3ab8 (1).png"
import orchandhomes from "../../assets/Orchand-Homes-Tarudhan.png"

/** Files in /public are used by URL, not imported. */
const TarudhanValley = "/images/tarudhan-hero.webp";

/* =====================================================================
 * UPPER PART: "About + legacy". EDIT ITS CONTENT HERE.
 * Facts come from the developer's project page and the hotel operator's fact sheet.
 * SEO: verify the 65 acres / 141 units figures with the developer before publishing.
 * ===================================================================== */


const intro = {
  label: "About Tarudhan Valley Golf Resort",
  heading: "A gated golf community, grown on the greens.",
  aboutTitle: "About Tarudhan Valley",
  /** One paragraph: who we are and where the legacy comes from. */
  aboutText:
    "Spread across 65 lush green acres in Tauru, near Sector 79, Gurugram, Tarudhan Valley Golf Resort is an exclusive gated golf community of villas, studio apartments and Balinese-style cottages, set around a nine-hole course designed by Graham Cooke. Developed by Silverglades and described by its developer as India's first gated golf community, it brings a completed residential community together with a clubhouse, spa and a resort hotel operated by Lemon Tree Hotels.",
  statement: "Shaped around nine holes of golf and 65 green acres, in one gated valley near Sector 79, Gurugram.",
} as const;


type Story = { src: string; alt: string; pos: string; n: string; title: string; line: string };

/** The three pictures: one large, two tall. */
const stories: { big: Story; tallOne: Story; tallTwo: Story } = {
  big: { src: TarudhanAerial, alt: "Illustrative aerial view of the Tarudhan Valley gated golf community in Manesar, Gurugram", pos: "70% 45%", n: "01", title: "The valley", line: "65 gated acres in Manesar" },
  tallOne: { src: TarudhanCourse, alt: "Illustrative view of the nine-hole golf course at Tarudhan Valley, designed by Graham Cooke", pos: "center", n: "02", title: "The course", line: "Nine holes by Graham Cooke" },
  tallTwo: { src: Tarudhanfront, alt: "Illustrative view of the Lemon Tree resort hotel at Tarudhan Valley, Manesar", pos: "20% 50%", n: "03", title: "The resort hotel", line: "Operated by Lemon Tree Hotels" },
};

/** Three short highlights shown in one compact row. */
const milestones = [
  { value: "9 holes", label: "Designed by Graham Cooke" },
  { value: "65 acres", label: "Gated and green" },
  { value: "2016", label: "Resort hotel opened" },
] as const;

/* ------------------------------------------------------------------ marquee / lower content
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
    title: "Limited inventory, golf-led community",
    text: "Only 141 units across 65 acres in a golf-led gated community. Ask for current pricing and resale data; returns are not guaranteed.",
    src: TarudhanAerial,
    pos: "70% 45%",
    alt: "Illustrative aerial view of the Tarudhan Valley community in Manesar",
    shape: SHAPES.arch,
  },
  {
    icon: Building2,
    tag: "Commercial",
    title: "Hospitality and events scope",
    text: "A resort hotel, conferencing facilities and banquet lawns on site support events and hospitality use. Confirm permitted use for each unit.",
    src: TarudhanArea,
    pos: "40% 60%",
    alt: "Illustrative view of the resort leisure area at Tarudhan Valley",
    shape: SHAPES.leaf,
  },
  {
    icon: KeyRound,
    tag: "Ready",
    title: "Ready-to-move villas in Manesar",
    text: "The community is completed, so you can move in or put the home to use without waiting on construction timelines.",
    src: TarudhanVilla,
    pos: "80% 55%",
    alt: "Illustrative view of a completed golf villa at Tarudhan Valley",
    shape: SHAPES.soft,
  },
  {
    icon: Hotel,
    tag: "Hospitality",
    title: "Lemon Tree resort hotel on site",
    text: "Lemon Tree Hotels operates the resort hotel, bringing an established hospitality name into the valley.",
    src: Tarudhanfront,
    pos: "20% 50%",
    alt: "Illustrative view across the golf course towards the Lemon Tree resort at Tarudhan Valley",
    shape: SHAPES.scoop,
  },
  {
    icon: Flag,
    tag: "Lifestyle",
    title: "Golf course homes, built in",
    text: "A nine-hole course by Graham Cooke and a driving range: the draw for weekend-home and second-home buyers in Gurugram.",
    src: TarudhanCourse,
    pos: "center",
    alt: "Illustrative view of the nine-hole golf course at Tarudhan Valley",
    shape: SHAPES.arch,
  },
  {
    icon: Home,
    tag: "Choice",
    title: "Villas, studios and cottages",
    text: "Studio apartments, villas and Balinese-style wooden cottages suit different budgets, uses and stages of life.",
    src: TarudhanAll,
    pos: "25% 60%",
    alt: "Illustrative view of villa terraces at Tarudhan Valley",
    shape: SHAPES.leaf,
  },
  {
    icon: ShieldCheck,
    tag: "Community",
    title: "Gated community with clubhouse and spa",
    text: "65 landscaped acres with a clubhouse, spa, swimming pool and sports facilities inside a gated community.",
    src: TarudhanValley,
    pos: "20% 60%",
    alt: "Illustrative view of the landscaped gated community at Tarudhan Valley",
    shape: SHAPES.soft,
  },
  {
    icon: MapPin,
    tag: "Location",
    title: "Naurangpur–Tauru Road, Manesar",
    text: "On Naurangpur–Tauru Road in the Manesar area of Gurugram district, within reach of the wider Delhi NCR.",
    src: TarudhanHotel,
    pos: "70% 40%",
    alt: "Illustrative view of the Tarudhan Valley setting near Manesar",
    shape: SHAPES.scoop,
  },
];

/** The four cards beside the photo in the "key facts" block. */
const keyFacts = [
  { label: "Project area", value: "65 acres", note: "Gated, landscaped and green.", tone: "plain" },
  {
    label: "Total units",
    value: "212",
    note: "130 villas and 82 studio apartments.",
    tone: "plain"
  },
  { label: "Status", value: "Completed", note: "The community is built and ready.", tone: "lime" },
  { label: "Price", value: "On request", note: "Ask about current availability.", tone: "dark" },
] as const;

const TONES = {
  plain: "border border-border bg-card text-foreground",
  lime: "bg-lime text-deep",
  dark: "bg-deep text-primary-foreground",
} as const;

const factStagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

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
 * SEO: the words are real, readable text (no aria-label / aria-hidden), so crawlers and
 * screen readers both get the heading as normal text.
 */
function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.span
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.14em] align-bottom">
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
 * Must sit inside a parent that has initial="hidden" whileInView="show" (see StoryCard).
 */
function RevealImage({ src, alt, pos, custom = 0 }: { src: string; alt: string; pos: string; custom?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  // A cached image can finish loading before React attaches onLoad, so also check it on mount.
  const checkImage = useCallback((img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    if (img.naturalWidth > 0) setLoaded(true);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["-32px", "32px"]);

  return (
    <motion.div ref={ref} variants={wipe} custom={custom} className="absolute inset-0 overflow-hidden bg-deep">
      {!loaded && !failed && <span className="absolute inset-0 animate-pulse bg-muted/70" aria-hidden="true" />}
      {failed ? (
        <span className="absolute inset-0 bg-gradient-to-br from-deep via-primary/80 to-deep" aria-hidden="true" />
      ) : (
        <motion.img
          ref={checkImage}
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
          className={`absolute left-0 top-[-2rem] h-[calc(100%+4rem)] w-full object-cover`}
        />
      )}
    </motion.div>
  );
}

/** A picture with a caption. Not a link: this part of the page is about the valley, not a listing. */
function StoryCard({ s, delay, className = "" }: { s: Story; delay: number; className?: string }) {
  return (
    <motion.figure initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={pass} custom={delay} className={`relative m-0 h-full min-h-[200px] overflow-hidden rounded-[1.25rem] bg-deep sm:rounded-[1.5rem] ${className}`}>
      <RevealImage src={s.src} alt={s.alt} pos={s.pos} custom={delay} />
      <div className="bg-image-scrim absolute inset-0" />
      <motion.figcaption variants={rise} custom={delay} className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground md:p-5">
        <span className="block text-[11px] tracking-[0.16em] text-primary-foreground/70">{s.n}</span>
        <span className="serif-display mt-1 block text-xl leading-tight md:text-2xl">{s.title}</span>
        <span className="mt-1 block text-xs text-primary-foreground/80 md:text-[13px]">{s.line}</span>
      </motion.figcaption>
    </motion.figure>
  );
}

/**
 * SEO: the marquee renders every card twice for a seamless loop. The duplicate set is
 * `decorative`: a plain <div>/<p> with empty alt, so crawlers don't see repeated headings,
 * repeated images and repeated text.
 */
function FeatureCard({ f, index, decorative = false }: { f: Feature; index: number; decorative?: boolean }) {
  const Icon = f.icon;
  const Wrapper = decorative ? "div" : "article";
  const Heading = decorative ? "p" : "h3";
  return (
    <Wrapper
      className={`about-feature group relative mr-4 flex min-h-[430px] w-[272px] shrink-0 flex-col justify-end overflow-hidden bg-deep sm:min-h-[470px] sm:w-[310px] lg:min-h-[510px] lg:w-[350px] ${f.shape} ${index % 2 ? "translate-y-6 lg:translate-y-8" : ""}`}
    >
      <img src={f.src} alt={decorative ? "" : f.alt} loading="lazy" decoding="async" width={680} height={1000} style={{ objectPosition: f.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <div className="bg-image-scrim absolute inset-0" />
      <span className="absolute left-1/2 top-7 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">{f.tag}</span>
      {/* In normal flow with an even margin, so the panel always sits inside the card's rounded corners */}
      <div className="relative m-3 rounded-2xl border border-white/20 bg-black/40 p-4 text-primary-foreground backdrop-blur-md sm:m-4 sm:p-5">
        <span className="flex size-9 items-center justify-center rounded-full bg-lime text-deep"><Icon className="size-4" aria-hidden="true" /></span>
        <Heading className="serif-display mt-3 text-xl leading-tight sm:text-2xl">{f.title}</Heading>
        <p className="mt-2 text-[13px] leading-5 text-primary-foreground/85">{f.text}</p>
      </div>
    </Wrapper>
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
  return (
    <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden bg-background py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        {/* ---------- About + legacy ---------- */}
        <div className="grid gap-x-10 gap-y-7 lg:grid-cols-[1.15fr_1fr] lg:gap-x-12">
          {/* Left: headline + large picture */}
          <div className="flex min-w-0 flex-col gap-5 md:gap-6">
            <div>
              <motion.p {...fadeUp(0)} className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                <Sparkles className="size-4 text-primary" aria-hidden="true" />{intro.label}
              </motion.p>
              <h2 id="about-heading" className="serif-display mt-4 text-[clamp(2.1rem,1rem+4vw,4.25rem)] leading-[1.02] tracking-[-0.035em]">
                <RevealWords text={intro.heading} delay={0.1} />
              </h2>
            </div>
            <StoryCard s={stories.big} delay={0.1} className="aspect-[4/3] flex-1 lg:aspect-auto lg:min-h-[320px]" />
          </div>

          {/* Right: two tall pictures, about + legacy text, scroll-filled statement, highlights */}
          <div className="flex min-w-0 flex-col gap-5 md:gap-6">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <StoryCard s={stories.tallOne} delay={0.2} className="aspect-[4/5] sm:aspect-[5/4]" />
              <StoryCard s={stories.tallTwo} delay={0.35} className="aspect-[4/5] sm:aspect-[5/4]" />
            </div>

            <motion.div {...fadeUp(0.1)}>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-foreground">{intro.aboutTitle}</p>
              <p className="mt-2.5 text-[15px] leading-7 text-muted-foreground md:text-base md:leading-7">{intro.aboutText}</p>
            </motion.div>

            <ScrollWords
              text={intro.statement}
              className="serif-display text-[clamp(1.5rem,0.9rem+2vw,2.6rem)] leading-[1.1] tracking-[-0.03em]"
            />

            <motion.dl {...fadeUp(0.1)} className="grid grid-cols-2 divide-x divide-border border-t border-border pt-4">
              {milestones.slice(0, 2).map((m, i) => (
                <div key={m.value} className={i === 0 ? "pr-4 sm:pr-6" : "pl-4 sm:pl-6"}>
                  <dt className="serif-display text-3xl leading-none text-primary sm:text-4xl md:text-[2.6rem]">{m.value}</dt>
                  <dd className="mt-2 text-[13px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">{m.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>

        {/* ---------- Row 2: heading for the key-feature marquee ---------- */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
          <div>
            <SectionLabel>Key features of Tarudhan Valley</SectionLabel>
            <h2 className="serif-display mt-5 max-w-2xl text-4xl leading-[1.02] md:text-6xl">Why Tarudhan Valley appeals to buyers and investors.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground md:text-base lg:justify-self-end">
            A completed golf community in Manesar with a branded hotel, flexible home types and room for hospitality and events.
          </p>
        </motion.div>
      </div>

      {/* ---------- Infinite marquee: full-bleed, drifts in from the right ---------- */}
      <motion.div initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="about-marquee mt-10 md:mt-14" role="region" aria-label="Key features of Tarudhan Valley">
        <div className="about-marquee-track pb-12 lg:pb-14">
          {features.map((f, i) => <FeatureCard key={f.title} f={f} index={i} />)}
          {/* duplicate set makes the loop seamless; hidden from assistive tech and rendered without headings or alt text */}
          <div className="flex" aria-hidden="true">
            {features.map((f, i) => <FeatureCard key={`dup-${f.title}`} f={f} index={i} decorative />)}
          </div>
        </div>
      </motion.div>

      <div className="mx-auto mt-6 max-w-[1520px] px-5 sm:px-8 md:mt-10 md:px-12 lg:px-16">
        {/* ---------- Key facts: tall photo, stat cards, large heading ---------- */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={factStagger} className="grid gap-x-8 gap-y-12 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.6fr)] lg:gap-x-12">
          {/* Photo with the round button sitting on its bottom edge */}
          <motion.div variants={reveal} className="relative min-w-0">
            <div className="relative h-[320px] overflow-hidden rounded-3xl bg-deep shadow-[0_28px_50px_-28px_rgba(8,38,24,0.6)] sm:h-[380px] md:h-full md:min-h-[420px]">
              <img src={orchandhomes} alt="Illustrative view of homes at the Tarudhan Valley golf community, Manesar" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            </div>
            <a href="#location" data-magnetic aria-label="Request Tarudhan Valley villa details" className="absolute -bottom-7 left-1/2 -ml-8 flex size-16 items-center justify-center rounded-full border-[6px] border-background bg-deep text-lime">
              <span className="flex size-full items-center justify-center rounded-full border border-lime">
                <ArrowDown className="size-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
              </span>
            </a>
          </motion.div>

          <div className="flex min-w-0 flex-col justify-between gap-8">
            <dl className="grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
              {keyFacts.map((f) => (
                <motion.div key={f.label} variants={reveal} className="min-w-0">
                  <div className={`flex h-full min-h-[150px] flex-col rounded-2xl p-4 shadow-[0_14px_30px_-22px_rgba(8,38,24,0.45)] sm:min-h-[170px] sm:p-5 ${TONES[f.tone]}`}>
                    <dt className="text-[13px] font-medium leading-5">{f.label}</dt>
                    <dd className="mt-2 flex flex-1 flex-col justify-between gap-3">
                      <span className="serif-display break-words text-[1.6rem] leading-none sm:text-3xl">{f.value}</span>
                      <span className="text-xs leading-5 opacity-75">{f.note}</span>
                    </dd>
                  </div>
                </motion.div>
              ))}
            </dl>

            <motion.div variants={reveal}>
              <h2 className="serif-display max-w-3xl text-balance text-[clamp(2.1rem,1.4rem+2.8vw,3.9rem)] leading-[1.05]">Tarudhan Valley key facts: size, units and price</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground md:text-base">
                Tarudhan Valley studio apartments and golf villas at Village Dadu, near Sector 79, Tauru Road, Gurugram, are priced on request. Ask about unit types, current availability and permitted use. RERA: N/A, as listed.
              </p>
              <ul aria-label="On the property" className="mt-5 flex flex-wrap gap-2">
                {onProperty.map((item) => (
                  <li key={item} className="rounded-lg border border-border bg-card px-3 py-1.5 text-[13px] text-foreground">{item}</li>
                ))}
              </ul>
              <a href="#location" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto">
                Request Tarudhan Valley details<ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}