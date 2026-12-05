import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Building2, Car, Coffee, Droplets, Dumbbell, Flame, ShieldCheck, ThermometerSun, ToyBrick, Zap, type LucideIcon } from "lucide-react";
import { AmenityPic } from "./Amenitypic";
import Mainbg from "../../assets/Aerial Golf Resort Villas at Golden Hour.png";

/* =====================================================================
 * EDIT THIS PART'S CONTENT HERE (heading, band photo, the ten amenity tiles, footnote).
 * SEO: keep these ten names and the "10 amenities / 4 groups" count in sync with
 * AmenitiesIntroSection (3 + 2 + 2 + 3) and the amenity marquee.
 * ===================================================================== */

const content = {
  label: "At a glance",
  title: "Ten Tarudhan Valley amenities, all within the gates.",
  band: {
    src: Mainbg,
    alt: "Illustrative aerial view of the villas and golf course at golden hour, Tarudhan Valley, Manesar",
    pos: "center",
  },
  footnote: "Amenities as listed for the community; availability and specifications to be confirmed with the developer. Images are illustrative.",
} as const;

type Tile = { title: string; icon: LucideIcon; desc: string };
const tiles: Tile[] = [
  { title: "Gym", icon: Dumbbell, desc: "Fitness space to keep your routine going." },
  { title: "Sauna", icon: ThermometerSun, desc: "A warm, quiet unwind after a round of golf." },
  { title: "Clubhouse", icon: Building2, desc: "The social heart for gatherings and leisure." },
  { title: "Cafeteria", icon: Coffee, desc: "Coffee, a light bite and a neighbourly catch-up." },
  { title: "Children's Play Area", icon: ToyBrick, desc: "A safe, open space to play and make friends." },
  { title: "Security Systems", icon: ShieldCheck, desc: "Security within a gated community." },
  { title: "Fire Fighting Systems", icon: Flame, desc: "Fire safety built into the community." },
  { title: "Power Backup", icon: Zap, desc: "Backup power to keep essentials running." },
  { title: "Rain Water Harvesting", icon: Droplets, desc: "Rainwater captured for reuse." },
  { title: "Car Parking", icon: Car, desc: "Dedicated parking for residents and guests." },
];

/* ===================================================================== */

const EASE = [0.22, 1, 0.36, 1] as const;

export function AmenitiesGlanceSection() {
  const reduce = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section id="amenities-glance" aria-labelledby="amenities-glance-heading" className="overflow-hidden bg-deep">
      {/* full-bleed photo band: edge to edge, no side padding or rounded box */}
      <div ref={bandRef} className="relative isolate w-full overflow-hidden bg-deep">
        <motion.div style={{ y: bandY }} className="absolute inset-x-0 -inset-y-[10%]">
          <AmenityPic src={content.band.src} alt={content.band.alt} pos={content.band.pos} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/65" />

        <div className="relative mx-auto max-w-[1520px] px-5 pb-6 pt-14 sm:px-8 sm:pt-24 md:px-12 md:pb-10 md:pt-32 lg:px-16 lg:pt-40">
          <div className="mb-5 text-white md:mb-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-lime">{content.label}</p>
            {/* SEO: this is its own section, so its title is an H2 and the tile names below are H3 */}
            <h2 id="amenities-glance-heading" className="serif-display mt-2 max-w-xl text-balance text-2xl leading-tight sm:text-3xl md:text-4xl">{content.title}</h2>
          </div>

          {/* 10 tiles: 2 x 5 on phones and tablets, 5 x 2 on desktop, always an even grid.
              Each tile reveals on its own (its own observer), so one missed trigger can never leave a hole.
              Reduced motion: tiles are simply visible, no animation. */}
          <ul aria-label="Tarudhan Valley amenities" className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
            {tiles.map((a, i) => {
              const I = a.icon;
              return (
                <motion.li
                  key={a.title}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (i % 5) * 0.08, ease: EASE }}
                  className="min-w-0"
                >
                  <div className="group flex h-full flex-col items-start gap-2.5 rounded-lg border border-white/20 bg-deep/55 p-3 text-white shadow-lg backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-deep/70 sm:flex-row sm:items-center sm:gap-3.5 sm:p-3.5 lg:flex-col lg:items-start lg:gap-3 lg:p-4 xl:p-5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md sm:size-11 bg-lime text-deep"><I className="size-5" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <h3 className="serif-display break-words text-[15px] leading-tight sm:text-base md:text-lg">{a.title}</h3>
                      <p className="mt-1 text-xs leading-[1.1rem] text-white/75 sm:text-[13px] sm:leading-5">{a.desc}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* <p className="mt-6 max-w-3xl text-[12px] leading-5 text-white/65">{content.footnote}</p> */}
        </div>
      </div>
    </section>
  );
}