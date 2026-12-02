import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Building2, Car, Coffee, Droplets, Dumbbell, Flame, ShieldCheck, ThermometerSun, ToyBrick, Zap, type LucideIcon } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { AmenityPic } from "./Amenitypic";
import TarudhanLogo from "../../assets/tarudhan-logo.webp";

/* =====================================================================
 * EDIT THIS PART'S CONTENT HERE (heading, hint, the ten marquee cards).
 * Row one shows the first 5 cards, row two shows the rest.
 * ===================================================================== */

const content = {
  label: "Around the community",
  title: "Everything at your doorstep.",
  hint: "Hover or tap a card or a logo. The strip pauses while you look.",
} as const;

type Item = { title: string; icon: LucideIcon; desc: string; image: string; pos: string };
/* TODO: swap each image for its own photo, e.g. /images/amenities/gym.webp */
const items: Item[] = [
  { title: "Gym", icon: Dumbbell, desc: "A fitness space to keep your routine going without leaving the community.", image: "/images/tarudhan-villa.webp", pos: "20% 50%" },
  { title: "Sauna", icon: ThermometerSun, desc: "Unwind with a warm, quiet sauna session after a round of golf or a long week.", image: "/images/tarudhan-pool.webp", pos: "60% 40%" },
  { title: "Club House", icon: Building2, desc: "The community's social heart for gatherings, leisure and weekend get-togethers.", image: "/images/tarudhan-hero.webp", pos: "60% 50%" },
  { title: "Cafeteria", icon: Coffee, desc: "A relaxed spot for a quick coffee, a light bite or a catch-up with neighbours.", image: "/images/tarudhan-pool.webp", pos: "30% 60%" },
  { title: "Children's Play Area", icon: ToyBrick, desc: "A safe, open space for children to play, run and make friends.", image: "/images/tarudhan-course.webp", pos: "center" },
  { title: "Security Systems", icon: ShieldCheck, desc: "Security systems within a gated community for everyday peace of mind.", image: "/images/tarudhan-hero.webp", pos: "20% 60%" },
  { title: "Fire Fighting Systems", icon: Flame, desc: "Fire safety systems installed as part of the community's safety infrastructure.", image: "/images/tarudhan-villa.webp", pos: "80% 55%" },
  { title: "Power Backup", icon: Zap, desc: "Backup power to keep the essentials running through outages.", image: "/images/tarudhan-course.webp", pos: "20% 50%" },
  { title: "Rain Water Harvesting", icon: Droplets, desc: "Captures rainwater for reuse, a quiet step toward more sustainable living.", image: "/images/tarudhan-course.webp", pos: "70% 45%" },
  { title: "Car Parking", icon: Car, desc: "Dedicated parking for residents and their guests.", image: "/images/tarudhan-villa.webp", pos: "50% 60%" },
];

/* ===================================================================== */

/* Keyframes the marquee needs (Tailwind can't express them). */
const styles = `
@keyframes am-mq { to { transform: translateX(-50%); } }
.am-mq { -webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent); mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent); }
.am-mq-track { display:flex; align-items:center; width:max-content; animation:am-mq var(--am-dur,70s) linear infinite; will-change:transform; }
.am-mq-track.is-rev { animation-direction:reverse; }
.am-mq:hover .am-mq-track, .am-mq:focus-within .am-mq-track { animation-play-state:paused; }
@media (prefers-reduced-motion: reduce) {
  .am-mq { overflow-x:auto; -webkit-mask-image:none; mask-image:none; scrollbar-width:none; }
  .am-mq-track { animation:none; }
}
`;

/** One amenity: image on top, title + line below. Alternates white / sand, turns lime on hover or touch. */
function AmenityCard({ a, alt, dup }: { a: Item; alt: boolean; dup: boolean }) {
  const Icon = a.icon;
  const tone = alt ? "border-transparent bg-muted text-foreground" : "border-border bg-card text-foreground";
  return (
    <div
      aria-hidden={dup || undefined}
      className={`group/card mr-3 flex h-[280px] w-[220px] shrink-0 flex-col rounded-[1.4rem] border p-2.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-lime hover:text-deep sm:h-[300px] sm:w-[250px] md:mr-4 md:h-[320px] md:w-[280px] ${tone}`}
    >
      <span className="relative block h-[54%] overflow-hidden rounded-[1rem]">
        <AmenityPic src={a.image} alt={dup ? "" : `${a.title} at Tarudhan Valley (illustrative)`} pos={a.pos} imgClass="group-hover/card:scale-110" />
      </span>
      <span className="flex min-h-0 flex-1 flex-col px-2 pt-3">
        <span className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime text-deep transition-colors duration-500 group-hover/card:bg-deep group-hover/card:text-lime"><Icon className="size-4" aria-hidden="true" /></span>
          <span className="serif-display text-lg leading-tight md:text-xl">{a.title}</span>
        </span>
        <span className="mt-2 line-clamp-2 text-[13px] leading-5 opacity-70">{a.desc}</span>
      </span>
    </div>
  );
}

/**
 * Faded brand logo between the cards. On hover or touch it lights up:
 * a dark logo on a lime plate, or a white logo on a dark plate.
 */
function LogoPlate({ on, alt, onLight, onDim }: { on: boolean; alt: boolean; onLight: () => void; onDim: (touch: boolean) => void }) {
  const plate = on ? (alt ? "scale-105 bg-deep" : "scale-105 bg-lime") : "bg-transparent";
  const logo = on ? (alt ? "brightness-0 invert" : "brightness-0") : "opacity-[0.22] grayscale";
  return (
    <div
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === "mouse" && onLight()}
      onPointerLeave={(e) => onDim(e.pointerType !== "mouse")}
      onPointerDown={onLight}
      className={`mr-3 flex w-[130px] shrink-0 cursor-pointer select-none items-center justify-center rounded-3xl p-3.5 transition-all duration-500 sm:w-[170px] md:mr-4 md:w-[210px] md:p-4 ${plate}`}
    >
      <img src={TarudhanLogo} alt="" width={1200} height={372} loading="lazy" decoding="async" draggable={false} className={`w-full transition-all duration-500 ${logo}`} />
    </div>
  );
}

function MarqueeRow({ id, list, reverse = false, flip = false }: { id: string; list: Item[]; reverse?: boolean; flip?: boolean }) {
  const [lit, setLit] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const light = (key: string) => {
    window.clearTimeout(timer.current);
    setLit(key);
  };
  // Mouse: dim straight away. Touch: keep the colour for a moment so it can be seen.
  const dim = (touch: boolean) => {
    window.clearTimeout(timer.current);
    if (touch) timer.current = window.setTimeout(() => setLit(null), 1600);
    else setLit(null);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const renderSet = (copy: 0 | 1) =>
    list.flatMap((a, n) => {
      const key = `${id}-${copy}-${n}`;
      const alt = (n + (flip ? 1 : 0)) % 2 === 1;
      return [
        <AmenityCard key={`${key}-card`} a={a} alt={alt} dup={copy === 1} />,
        <LogoPlate key={`${key}-logo`} on={lit === key} alt={alt} onLight={() => light(key)} onDim={dim} />,
      ];
    });

  return (
    <div className="am-mq overflow-hidden py-2">
      <div className={`am-mq-track [--am-dur:55s] md:[--am-dur:80s] ${reverse ? "is-rev" : ""}`}>
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </div>
  );
}

export function AmenitiesMarqueeSection() {
  const rowOne = items.slice(0, 5);
  const rowTwo = items.slice(5);

  return (
    <section id="amenity-marquee" aria-label="Amenities around the community" className="scroll-mt-24 border-y border-border bg-background py-8 md:py-12">
      <style>{styles}</style>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={reveal}>
        <div className="mx-auto mb-5 flex max-w-[1520px] flex-col gap-1 px-5 sm:px-8 md:mb-7 md:flex-row md:items-end md:justify-between md:px-12 lg:px-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-primary/70">{content.label}</p>
            <h3 className="serif-display mt-2 text-2xl leading-tight sm:text-3xl md:text-4xl">{content.title}</h3>
          </div>
          <p className="text-xs text-muted-foreground">{content.hint}</p>
        </div>
        <MarqueeRow id="row1" list={rowOne} />
        <MarqueeRow id="row2" list={rowTwo} reverse flip />
      </motion.div>
    </section>
  );
}