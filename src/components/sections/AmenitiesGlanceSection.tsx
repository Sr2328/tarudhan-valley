import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Building2, Car, Coffee, Droplets, Dumbbell, Flame, ShieldCheck, ThermometerSun, ToyBrick, Zap, type LucideIcon } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { AmenityPic } from "./Amenitypic";
import Mainbg from "../../assets/Aerial Golf Resort Villas at Golden Hour.png";

/* =====================================================================
 * EDIT THIS PART'S CONTENT HERE (heading, band photo, the ten amenity tiles, footnote).
 * ===================================================================== */

const content = {
  label: "At a glance",
  title: "Ten amenities, all within the gates.",
  band: { src: Mainbg, alt: "Illustrative view of the golf course and landscaped grounds", pos: "center" },
  footnote: "Amenities as listed for the community; availability and specifications to be confirmed with the developer. Images are illustrative.",
} as const;

type Tile = { title: string; icon: LucideIcon; desc: string };
const tiles: Tile[] = [
  { title: "Gym", icon: Dumbbell, desc: "Fitness space to keep your routine going." },
  { title: "Sauna", icon: ThermometerSun, desc: "A warm, quiet unwind after a round of golf." },
  { title: "Club House", icon: Building2, desc: "The social heart for gatherings and leisure." },
  { title: "Cafeteria", icon: Coffee, desc: "Coffee, a light bite and a neighbourly catch-up." },
  { title: "Children's Play Area", icon: ToyBrick, desc: "A safe, open space to play and make friends." },
  { title: "Security Systems", icon: ShieldCheck, desc: "Security within a gated community." },
  { title: "Fire Fighting Systems", icon: Flame, desc: "Fire safety built into the community." },
  { title: "Power Backup", icon: Zap, desc: "Backup power to keep essentials running." },
  { title: "Rain Water Harvesting", icon: Droplets, desc: "Rainwater captured for reuse." },
  { title: "Car Parking", icon: Car, desc: "Dedicated parking for residents and guests." },
];

/* ===================================================================== */

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

export function AmenitiesGlanceSection() {
  const reduce = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section aria-label={content.title} className="overflow-hidden bg-deep">
      {/* full-bleed photo band: edge to edge, no side padding or rounded box */}
      <div ref={bandRef} className="relative isolate w-full overflow-hidden bg-deep">
        <motion.div style={{ y: bandY }} className="absolute inset-x-0 -inset-y-[10%]">
          <AmenityPic src={content.band.src} alt={content.band.alt} pos={content.band.pos} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/65" />

        <div className="relative mx-auto max-w-[1520px] px-5 pb-6 pt-14 sm:px-8 sm:pt-24 md:px-12 md:pb-10 md:pt-32 lg:px-16 lg:pt-40">
          <div className="mb-5 text-white md:mb-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-lime">{content.label}</p>
            <h3 className="serif-display mt-2 max-w-xl text-balance text-2xl leading-tight sm:text-3xl md:text-4xl">{content.title}</h3>
          </div>

          {/* 10 tiles: 2 x 5 on phones and tablets, 5 x 2 on desktop, always an even grid */}
          <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
            {tiles.map((a) => {
              const I = a.icon;
              return (
                <motion.li key={a.title} variants={reveal} className="min-w-0">
                  <div className="group flex h-full flex-col items-start gap-2.5 rounded-lg border border-white/20 bg-deep/55 p-3 text-white shadow-lg backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-deep/70 sm:flex-row sm:items-center sm:gap-3.5 sm:p-3.5 lg:flex-col lg:items-start lg:gap-3 lg:p-4 xl:p-5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md sm:size-11 bg-lime text-deep"><I className="size-5" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <h4 className="serif-display break-words text-[15px] leading-tight sm:text-base md:text-lg">{a.title}</h4>
                      <p className="mt-1 text-xs leading-[1.1rem] text-white/75 sm:text-[13px] sm:leading-5">{a.desc}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* <p className="mt-6 max-w-3xl text-[12px] leading-5 text-white/65">{content.footnote}</p> */}
        </div>
      </div>
    </section>
  );
}