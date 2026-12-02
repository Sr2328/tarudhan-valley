import { motion } from "framer-motion";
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
 * ===================================================================== */

const content = {
  label: "Make the most of the day",
  titleLines: ["Good days,", "built in."],
  text: "Leisure has a way of finding you here. From a quiet sauna to a lively club house, everything for the everyday sits inside the gates.",
  cta: { label: "Explore amenities", href: "#amenity-marquee" },
  summary: { strong: "10 amenities", rest: "across 4 groups" },
  /** [large left image, top-right image, bottom-right image] */
  collage: [
    { src: TarudhanEntrance, alt: "Illustrative view of the Tarudhan Valley community", pos: "62% 55%" },
    { src: "/images/tarudhan-hero.webp", alt: "Illustrative view of a villa", pos: "center" },
    { src: TarudhdhanPool, alt: "Illustrative view of the pool area", pos: "center" },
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

export function AmenitiesIntroSection() {
  const [big, topRight, bottomRight] = content.collage;

  return (
    <section id="amenities" className="overflow-hidden bg-secondary/50 pb-12 pt-16 md:pb-16 md:pt-28">
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Collage */}
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid grid-cols-[1.3fr_1fr] gap-2.5 md:gap-3">
            <motion.figure variants={reveal} className="group relative row-span-2 h-[300px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[460px]">
              <AmenityPic src={big.src} alt={big.alt} pos={big.pos} eager imgClass="group-hover:scale-105" />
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
            <h2 className="serif-display mt-4 text-[clamp(2.4rem,1.4rem+4.4vw,4.75rem)] leading-[1]">
              {content.titleLines.map((line, i) => (
                <span key={line}>{line}{i < content.titleLines.length - 1 && <br />}</span>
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
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="mt-10 grid grid-cols-2 gap-2.5 md:mt-14 md:gap-4 lg:grid-cols-4">
          {groups.map((g) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                variants={reveal}
                className="group min-w-0 rounded-2xl border border-border bg-card p-4 transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:bg-primary hover:text-primary-foreground md:p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-xl border border-border text-primary transition-colors duration-500 group-hover:border-white/30 group-hover:text-lime md:size-12"><Icon className="size-5 md:size-6" aria-hidden="true" /></span>
                <h3 className="serif-display mt-3 text-[1.05rem] leading-tight md:mt-4 md:text-xl">{g.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/75 md:text-[13px]">{g.desc}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-primary/70 transition-colors duration-500 group-hover:text-lime">{g.count} amenities</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}