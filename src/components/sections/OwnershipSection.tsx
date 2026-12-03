import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowUpRight, BedDouble, Home, PartyPopper, Sun, type LucideIcon } from "lucide-react";
import HolidayImg from "../../assets/Tarudhan-Villas-new.png";
import SecondHomeImg from "../../assets/Tarudhan-Aerial.png";
import StaysImg from "../../assets/645200c9-33d2-4771-8d1c-4ca2b77d3ab8 (1).png";
import PartyImg from "../../assets/Tarudhan-area.png";

/* =====================================================================
 * EDIT THIS SECTION'S CONTENT HERE.
 * ===================================================================== */

const content = {
  label: "Own your way",
  titleLines: ["One home,", "many good uses."],
  text: [
    "A home at Tarudhan Valley can be your weekend escape, your second address or a place to bring people together.",
    "Short stays and events depend on permitted use and community rules, so confirm both before you plan.",
  ],
};

type Use = { title: string; text: string; icon: LucideIcon; src: string; alt: string };
const uses: Use[] = [
  { title: "Holiday home", text: "Slow mornings, green views and a break close to Delhi NCR.", icon: Sun, src: HolidayImg, alt: "Illustrative view of a villa at Tarudhan Valley" },
  { title: "Second home", text: "A calm address beside the greens for weekends and longer stays.", icon: Home, src: SecondHomeImg, alt: "Illustrative aerial view of Tarudhan Valley" },
  { title: "Airbnb stays", text: "Host short stays where permitted use and community rules allow.", icon: BedDouble, src: StaysImg, alt: "Illustrative view of villa terraces" },
  { title: "Party place", text: "Celebrate with family and friends, within community guidelines.", icon: PartyPopper, src: PartyImg, alt: "Illustrative view of the resort leisure area" },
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

/** Large picture: shimmer while loading, crossfade between uses, gentle scroll parallax. */
function Showcase({ use }: { use: Use }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-2xl bg-white/10">
      <span className="absolute inset-0 animate-pulse bg-white/10 motion-reduce:animate-none" aria-hidden="true" />
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
        <AnimatePresence initial={false}>
          <motion.img
            key={use.title}
            src={use.src}
            alt={use.alt}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
      </motion.div>
      <span className="absolute bottom-3 left-3 rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground">{use.title}</span>
    </div>
  );
}

export function OwnershipSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="ownership" className="overflow-hidden bg-background py-12 sm:py-16 md:py-20">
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

          <h2 className="serif-display order-1 text-[clamp(2.1rem,1.4rem+2.8vw,3.9rem)] leading-[1.05] md:order-none lg:justify-self-end">
            {content.titleLines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={lineUp} className="block">{line}</motion.span>
              </span>
            ))}
          </h2>
        </motion.div>

        {/* ---------- Frame: four use cards + picture ---------- */}
        <div className="mt-8 grid gap-2.5 rounded-3xl bg-deep p-2.5 shadow-[0_32px_60px_-32px_rgba(8,38,24,0.65)] md:mt-12 md:gap-3 md:p-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <ul className="order-2 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 md:gap-3 lg:order-1">
            {uses.map((u, i) => {
              const Icon = u.icon;
              const on = i === active;
              const tone = TONES[i % TONES.length];
              return (
                <motion.li key={u.title} {...slideUp(i * 0.1)} className="min-w-0">
                  <button
                    type="button"
                    aria-pressed={on}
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

          <motion.div {...slideUp(0.15)} className="order-1 h-[240px] min-w-0 sm:h-[340px] lg:order-2 lg:h-auto lg:min-h-[430px]">
            <Showcase use={uses[active]} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}