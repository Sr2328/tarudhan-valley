import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowUpRight, BedDouble, Home, PartyPopper, Sun, type LucideIcon } from "lucide-react";
import HolidayImg from "../../assets/HolidayHomes.png";
import SecondHomeImg from "../../assets/SecondHome.png";
import StaysImg from "../../assets/Airbnb.png";
import PartyImg from "../../assets/PartyPlace.png";

/* =====================================================================
 * EDIT THIS SECTION'S CONTENT HERE.
 * SEO: short stays and events depend on permitted use and community rules.
 * Keep the wording non-promissory unless the developer confirms what is allowed.
 *
 * Per-image fit controls (optional):
 *   pos  = which part of the photo stays in view (CSS object-position)
 *   zoom = scale-up to crop away empty margins baked into a file (1 = none, 1.3 = crop 23%)
 * ===================================================================== */

const content = {
  label: "Ownership at Tarudhan Valley",
  titleLines: ["Tarudhan Valley villas:", "one home, many good uses."],
  text: [
    "A villa or apartment at Tarudhan Valley in Manesar can be your holiday home near Delhi NCR, your second home beside the golf course, or a place to bring family and friends together.",
    "Short stays (Airbnb-style rentals) and events depend on permitted use and community rules, so confirm both with the developer before you plan.",
  ],
};

type Use = { title: string; text: string; icon: LucideIcon; src: string; alt: string; pos?: string; zoom?: number };
const uses: Use[] = [
  {
    title: "Holiday home",
    text: "Slow mornings, green views and a weekend break close to Delhi NCR.",
    icon: Sun,
    src: HolidayImg,
    alt: "Illustrative view of a golf villa used as a holiday home at Tarudhan Valley, Manesar",
    pos: "center",
    zoom: 1,
  },
  {
    title: "Second home",
    text: "A calm second home in Gurugram, beside the greens, for weekends and longer stays.",
    icon: Home,
    src: SecondHomeImg,
    alt: "Illustrative view of a second home beside the greens at the Tarudhan Valley gated golf community, Manesar",
    pos: "center",
    zoom: 1,
  },
  {
    title: "Short stays",
    text: "Host Airbnb-style short stays only where permitted use and community rules allow.",
    icon: BedDouble,
    src: StaysImg,
    alt: "Illustrative view of a villa living room opening to the golf course, suited to short stays at Tarudhan Valley",
    pos: "center",
    zoom: 1,
  },
  {
    title: "Party place",
    text: "Celebrate with family and friends, within community guidelines.",
    icon: PartyPopper,
    src: PartyImg,
    alt: "Illustrative view of the resort leisure area for gatherings at Tarudhan Valley",
    pos: "center",
    zoom: 1,
  },
];

/* ===================================================================== */

const EASE = [0.22, 1, 0.36, 1] as const;
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const lineUp: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** Scroll entrance that moves only. Opacity is left alone, so content is always visible. */
const slideUp = (delay: number) => ({
  initial: { y: 36 },
  whileInView: { y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** One solid colour per card, in order: card, then its icon. */
const TONES = [
  { card: "bg-lime text-deep", icon: "bg-deep text-lime" },
  { card: "bg-primary text-primary-foreground", icon: "bg-lime text-deep" },
  { card: "bg-secondary text-foreground", icon: "bg-primary text-lime" },
  { card: "bg-card text-foreground", icon: "bg-lime text-deep" },
];

/**
 * Large picture. Fills its parent completely (absolute inset-0), so it never depends on a
 * percentage height. All four pictures are stacked and crossfaded with plain CSS: the old
 * one stays fully opaque until the new one has faded in on top, so there is no ghosting and
 * no dark flash. Every picture stays in the DOM (with its alt text) for crawlers; only the
 * active one is exposed to screen readers.
 */
function Showcase({ active }: { active: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // wrapper below is 116% tall (8% spare top and bottom), so a +/-6% drift never exposes an edge
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);
  const current = uses[active]!;

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden rounded-2xl bg-deep">
      <span className="absolute inset-0 animate-pulse bg-white/10 motion-reduce:animate-none" aria-hidden="true" />
      <motion.div style={{ y }} className="absolute inset-x-0 top-[-8%] h-[116%]">
        {uses.map((u, i) => {
          const on = i === active;
          const zoom = u.zoom ?? 1;
          return (
            <img
              key={u.title}
              src={u.src}
              alt={u.alt}
              aria-hidden={!on}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                objectPosition: u.pos ?? "center",
                transform: `scale(${on ? zoom : zoom * 1.08})`,
                zIndex: on ? 2 : 1,
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${on ? "opacity-100" : "opacity-0"}`}
            />
          );
        })}
      </motion.div>
      <span aria-hidden="true" className="absolute bottom-3 left-3 z-10 rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground">{current.title}</span>
    </div>
  );
}

export function OwnershipSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="ownership" aria-labelledby="ownership-heading" className="overflow-hidden bg-background py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        {/* ---------- Header: pill, text, large title ---------- */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="grid gap-5 md:grid-cols-2 md:gap-8 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start lg:gap-10">
          <motion.div variants={rise} className="md:col-span-2 lg:col-span-1">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-deep py-1.5 pl-1.5 pr-5 text-sm font-medium text-white">
              <span className="flex size-8 items-center justify-center rounded-full bg-lime text-deep"><ArrowUpRight className="size-4" aria-hidden="true" /></span>
              {content.label}
            </span>
          </motion.div>

          <motion.div variants={rise} className="order-2 max-w-md space-y-3 text-sm leading-6 text-muted-foreground md:order-none">
            {content.text.map((p) => <p key={p}>{p}</p>)}
          </motion.div>

          <h2 id="ownership-heading" className="serif-display order-1 text-balance text-[clamp(1.9rem,1.3rem+2.6vw,3.6rem)] leading-[1.05] md:order-none lg:justify-self-end">
            {content.titleLines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={lineUp} className="block">{line}</motion.span>
                {/* a real space between the two lines, so the heading reads as one sentence to crawlers */}
                {" "}
              </span>
            ))}
          </h2>
        </motion.div>

        {/* ---------- Frame: four use cards + picture ---------- */}
        <div className="mt-8 grid gap-2.5 rounded-3xl bg-deep p-2.5 shadow-[0_32px_60px_-32px_rgba(8,38,24,0.65)] md:mt-12 md:gap-3 md:p-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <ul aria-label="Ways to use a home at Tarudhan Valley" className="order-2 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 md:gap-3 lg:order-1">
            {uses.map((u, i) => {
              const Icon = u.icon;
              const on = i === active;
              const tone = TONES[i % TONES.length]!;
              return (
                <motion.li key={u.title} {...slideUp(i * 0.1)} className="min-w-0">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={`${u.title}: show picture`}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    className={`flex h-full min-h-[190px] w-full flex-col items-start justify-start rounded-2xl border-2 p-4 text-left transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 motion-reduce:transition-none sm:min-h-[210px] sm:p-5 ${tone.card} ${on ? "border-white shadow-[0_18px_34px_-16px_rgba(0,0,0,0.7)]" : "border-transparent"}`}
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full sm:size-11 ${tone.icon}`}>
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="serif-display mt-4 block text-xl leading-tight sm:text-2xl">{u.title}</span>
                    <span className="mt-2 block text-[13px] leading-5 opacity-80 sm:text-sm sm:leading-6">{u.text}</span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* relative + Showcase's absolute inset-0 = the picture always fills this box exactly */}
          <motion.div {...slideUp(0.15)} className="relative order-1 h-[240px] min-w-0 sm:h-[340px] lg:order-2 lg:h-auto lg:min-h-[430px]">
            <Showcase active={active} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}