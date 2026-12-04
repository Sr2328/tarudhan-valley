import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Coffee, Dumbbell, HeartPulse, Leaf, Lock, ShieldCheck, Users, Zap, type LucideIcon } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { AmenityPic } from "./Amenitypic";
import { SectionLabel } from "./section-label";
import TarudhanEntrance from "../../assets/Jarudhan Valley Resort Entrance.png";
import TarudhdhanPool from "../../assets/Sunset Serenity at the Luxury Resort Pool.png"

/* =====================================================================
 * EDIT THIS PART'S CONTENT HERE (headline, text, collage images, groups).
 * This section owns its own content; the marquee and "at a glance" parts
 * have theirs in their own files.
 * SEO: keep the amenity names and the "10 amenities across 4 groups" count
 * in sync with the marquee / at-a-glance parts.
 * ===================================================================== */

const content = {
  label: "Clubhouse, pool and spa",
  titleLines: ["Tarudhan Valley amenities:", "gated living, built in."],
  text: "Villa living with leisure close by. From a quiet sauna to a lively clubhouse, plus a swimming pool, spa and a nine-hole golf course, everyday amenities sit inside the gates of Tarudhan Valley in Manesar.",
  cta: { label: "Explore Tarudhan Valley amenities", href: "#amenity-marquee" },
  summary: { strong: "10 amenities", rest: "across 4 groups" },
  /** [large left image, top-right image, bottom-right image] */
  collage: [
    { src: TarudhanEntrance, alt: "Illustrative view of the gated entrance to the Tarudhan Valley golf community, Manesar", pos: "62% 55%" },
    { src: "/images/tarudhan-hero.webp", alt: "Illustrative view of a villa among the greens at Tarudhan Valley", pos: "center" },
    { src: TarudhdhanPool, alt: "Illustrative view of the swimming pool area at Tarudhan Valley, Manesar", pos: "center" },
  ],
} as const;

/** Icons shown as the little overlapping badges next to the button. */
const badgeIcons: LucideIcon[] = [Dumbbell, Coffee, ShieldCheck, Zap];

type Group = { title: string; desc: string; count: number; icon: LucideIcon };
const groups: Group[] = [
  { title: "Wellness & Leisure", desc: "Stay active, unwind and meet the neighbours.", count: 3, icon: HeartPulse },
  { title: "Family & Dining", desc: "Easy spaces for children, coffee and company.", count: 2, icon: Users },
  { title: "Safe & Secure", desc: "Safety systems that work quietly in the background.", count: 2, icon: Lock },
  { title: "Smart Utilities", desc: "Power, water and parking, taken care of.", count: 3, icon: Leaf },
];

/* ===================================================================== */

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

/** How long each group card stays highlighted (ms). */
const HIGHLIGHT_MS = 2000;

function GroupCards() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Moves the highlight to the next card, only while the cards are on screen.
  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % groups.length), HIGHLIGHT_MS);
    return () => window.clearTimeout(timer);
  }, [active, inView, paused, reduceMotion]);

  return (
    <motion.ul
      ref={ref}
      aria-label="Tarudhan Valley amenity groups"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:gap-4 lg:grid-cols-4"
    >
      {groups.map((g, i) => {
        const Icon = g.icon;
        return (
          // Outer element handles the scroll reveal, inner one the highlight, so their transforms don't clash.
          <motion.li key={g.title} variants={reveal} className="min-w-0">
            <div
              data-active={i === active}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setPaused(true);
                setActive(i);
              }}
              onPointerLeave={() => setPaused(false)}
              onClick={() => setActive(i)}
              className="group h-full rounded-2xl border border-border bg-card p-3.5 shadow-[0_8px_24px_-14px_rgba(0,0,0,0.22)] transition-all duration-700 ease-out data-[active=true]:-translate-y-1 data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:shadow-[0_22px_36px_-16px_rgba(0,0,0,0.45)] motion-reduce:transition-none sm:p-4 md:p-5"
            >
              <span className="flex size-10 items-center justify-center rounded-xl border border-border text-primary transition-colors duration-700 group-data-[active=true]:border-white/30 group-data-[active=true]:text-lime md:size-12">
                <Icon className="size-5 md:size-6" aria-hidden="true" />
              </span>
              <h3 className="serif-display mt-3 text-base leading-tight sm:text-[1.05rem] md:mt-4 md:text-xl">{g.title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground transition-colors duration-700 group-data-[active=true]:text-primary-foreground/75 md:text-[13px]">{g.desc}</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-primary/70 transition-colors duration-700 group-data-[active=true]:text-lime">{g.count} amenities</p>
            </div>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

export function AmenitiesIntroSection() {
  const [big, topRight, bottomRight] = content.collage;

  return (
    <section id="amenities" aria-labelledby="amenities-heading" className="overflow-hidden bg-secondary/50 pb-12 pt-16 md:pb-16 md:pt-28">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Collage. SEO: this section is below the fold, so no image here is loaded eagerly. */}
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid grid-cols-[1.3fr_1fr] gap-2.5 md:gap-3">
            <motion.figure variants={reveal} className="group relative row-span-2 h-[300px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[460px]">
              <AmenityPic src={big.src} alt={big.alt} pos={big.pos} imgClass="group-hover:scale-105" />
            </motion.figure>
            <motion.figure variants={reveal} className="group relative h-[145px] overflow-hidden rounded-2xl sm:h-[195px] lg:h-[224px]">
              <AmenityPic src={topRight.src} alt={topRight.alt} pos={topRight.pos} imgClass="group-hover:scale-105" />
            </motion.figure>
            <motion.figure variants={reveal} className="group relative h-[145px] overflow-hidden rounded-2xl sm:h-[195px] lg:h-[224px]">
              <AmenityPic src={bottomRight.src} alt={bottomRight.alt} pos={bottomRight.pos} imgClass="group-hover:scale-105" />
            </motion.figure>
          </motion.div>

          {/* Text */}
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="min-w-0">
            <motion.div variants={reveal}><SectionLabel>{content.label}</SectionLabel></motion.div>
            <h2 id="amenities-heading" className="serif-display mt-4 text-balance text-[clamp(1.9rem,1.3rem+2.6vw,3.6rem)] leading-[1.05]">
              {content.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                  {/* a real space between the lines, so the heading reads as one sentence to crawlers */}
                  {" "}
                </span>
              ))}
            </h2>
            <motion.p variants={reveal} className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground md:text-base">{content.text}</motion.p>
            <motion.div variants={reveal} className="mt-6 flex flex-wrap items-center gap-4">
              <a href={content.cta.href} className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
                {content.cta.label} <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span className="flex items-center gap-3">
                <span className="flex -space-x-2" aria-hidden="true">
                  {badgeIcons.map((I, i) => (
                    <span key={i} className="flex size-9 items-center justify-center rounded-full border-2 border-secondary bg-card text-primary"><I className="size-4" /></span>
                  ))}
                </span>
                <span className="text-sm leading-4 text-muted-foreground"><strong className="font-medium text-foreground">{content.summary.strong}</strong><br />{content.summary.rest}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Group cards */}
        <GroupCards />
      </div>
    </section>
  );
}