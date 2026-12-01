import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight, Building2, Car, Coffee, Droplets, Dumbbell, Flame, HeartPulse,
  Leaf, Lock, ShieldCheck, ThermometerSun, ToyBrick, Users, Zap, type LucideIcon,
} from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";
import TarudhanLogo from "../../assets/tarudhan-logo.webp";

/* ------------------------------------------------------------------ data */
type Cat = { title: string; short: string; desc: string; icon: LucideIcon };
const cats: Cat[] = [
  { title: "Wellness & Leisure", short: "Wellness", desc: "Stay active, unwind and meet the neighbours.", icon: HeartPulse },
  { title: "Family & Dining", short: "Family", desc: "Easy spaces for children, coffee and company.", icon: Users },
  { title: "Safe & Secure", short: "Safety", desc: "Safety systems that work quietly in the background.", icon: Lock },
  { title: "Smart Utilities", short: "Utilities", desc: "Power, water and parking, taken care of.", icon: Leaf },
];

type Amenity = { title: string; cat: number; icon: LucideIcon; desc: string; image: string; pos: string };
/* TODO: swap each image for its own photo, e.g. /images/amenities/gym.webp */
const amenities: Amenity[] = [
  { title: "Gym", cat: 0, icon: Dumbbell, desc: "A fitness space to keep your routine going without leaving the community.", image: "/images/tarudhan-villa.webp", pos: "20% 50%" },
  { title: "Sauna", cat: 0, icon: ThermometerSun, desc: "Unwind with a warm, quiet sauna session after a round of golf or a long week.", image: "/images/tarudhan-pool.webp", pos: "60% 40%" },
  { title: "Club House", cat: 0, icon: Building2, desc: "The community's social heart for gatherings, leisure and weekend get-togethers.", image: "/images/tarudhan-hero.webp", pos: "60% 50%" },
  { title: "Cafeteria", cat: 1, icon: Coffee, desc: "A relaxed spot for a quick coffee, a light bite or a catch-up with neighbours.", image: "/images/tarudhan-pool.webp", pos: "30% 60%" },
  { title: "Children's Play Area", cat: 1, icon: ToyBrick, desc: "A safe, open space for children to play, run and make friends.", image: "/images/tarudhan-course.webp", pos: "center" },
  { title: "Security Systems", cat: 2, icon: ShieldCheck, desc: "Security systems within a gated community for everyday peace of mind.", image: "/images/tarudhan-hero.webp", pos: "20% 60%" },
  { title: "Fire Fighting Systems", cat: 2, icon: Flame, desc: "Fire safety systems installed as part of the community's safety infrastructure.", image: "/images/tarudhan-villa.webp", pos: "80% 55%" },
  { title: "Power Backup", cat: 3, icon: Zap, desc: "Backup power to keep the essentials running through outages.", image: "/images/tarudhan-course.webp", pos: "20% 50%" },
  { title: "Rain Water Harvesting", cat: 3, icon: Droplets, desc: "Captures rainwater for reuse, a quiet step toward more sustainable living.", image: "/images/tarudhan-course.webp", pos: "70% 45%" },
  { title: "Car Parking", cat: 3, icon: Car, desc: "Dedicated parking for residents and their guests.", image: "/images/tarudhan-villa.webp", pos: "50% 60%" },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

/* Keyframes + the few rules Tailwind can't express (skeleton shimmer, marquee loop). */
const styles = `
.am-skel { position:absolute; inset:0; background:linear-gradient(100deg,var(--muted) 30%,color-mix(in oklab,var(--muted) 55%,white) 50%,var(--muted) 70%); background-size:200% 100%; animation:am-shimmer 1.5s ease-in-out infinite; }
@keyframes am-shimmer { to { background-position:-200% 0; } }

/* Marquee: two copies of the row sit side by side; sliding by 50% loops seamlessly. */
@keyframes am-mq { to { transform: translateX(-50%); } }
.am-mq { -webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent); mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent); }
.am-mq-track { display:flex; align-items:center; width:max-content; animation:am-mq var(--am-dur,70s) linear infinite; will-change:transform; }
.am-mq-track.is-rev { animation-direction:reverse; }
.am-mq:hover .am-mq-track, .am-mq:focus-within .am-mq-track { animation-play-state:paused; }
@media (prefers-reduced-motion: reduce) {
  .am-skel { animation:none; }
  .am-mq { overflow-x:auto; -webkit-mask-image:none; mask-image:none; scrollbar-width:none; }
  .am-mq-track { animation:none; }
}
`;

/* ------------------------------------------------------------------ image with skeleton + fade-in */
function Pic({ src, alt, pos = "center", className = "absolute inset-0", imgClass = "", eager = false }: { src: string; alt: string; pos?: string; className?: string; imgClass?: string; eager?: boolean }) {
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setOk(true);
  }, []);
  return (
    <div className={`${className} overflow-hidden bg-muted`}>
      {!ok && <span className="am-skel" aria-hidden="true" />}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setOk(true)}
        onError={() => setOk(true)}
        style={{ objectPosition: pos }}
        className={`size-full object-cover transition-[opacity,transform] duration-700 ease-out ${ok ? "opacity-100" : "opacity-0"} ${imgClass}`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ marquee pieces */

/** One amenity: image on top, title + line below. Alternates white / sand, turns lime on hover or touch. */
function AmenityCard({ a, alt, dup }: { a: Amenity; alt: boolean; dup: boolean }) {
  const Icon = a.icon;
  const tone = alt
    ? "border-transparent bg-muted text-foreground"
    : "border-border bg-card text-foreground";
  return (
    <div
      aria-hidden={dup || undefined}
      className={`group/card mr-3 flex h-[280px] w-[220px] shrink-0 flex-col rounded-[1.4rem] border p-2.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:bg-lime hover:text-deep sm:h-[300px] sm:w-[250px] md:mr-4 md:h-[320px] md:w-[280px] ${tone}`}
    >
      <span className="relative block h-[54%] overflow-hidden rounded-[1rem]">
        <Pic src={a.image} alt={dup ? "" : `${a.title} at Tarudhan Valley (illustrative)`} pos={a.pos} imgClass="group-hover/card:scale-110" />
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

function MarqueeRow({ id, list, reverse = false, flip = false }: { id: string; list: Amenity[]; reverse?: boolean; flip?: boolean }) {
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

/* ------------------------------------------------------------------ section */
export function AmenitiesSection() {
  const reduce = useReducedMotion();
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  const rowOne = amenities.slice(0, 5);
  const rowTwo = amenities.slice(5);

  return (
    <section id="amenities" className="overflow-hidden bg-secondary/50 pt-16 md:pt-28">
      <style>{styles}</style>

      {/* ============ 1 + 2: intro and group cards (contained) ============ */}
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid grid-cols-[1.3fr_1fr] gap-2.5 md:gap-3">
            <motion.figure variants={reveal} className="group relative row-span-2 h-[300px] overflow-hidden rounded-2xl sm:h-[400px] lg:h-[460px]">
              <Pic src="/images/tarudhan-hero.webp" alt="Illustrative view of the Tarudhan Valley community" pos="62% 55%" eager imgClass="group-hover:scale-105" />
            </motion.figure>
            <motion.figure variants={reveal} className="group relative h-[145px] overflow-hidden rounded-2xl sm:h-[195px] lg:h-[224px]">
              <Pic src="/images/tarudhan-villa.webp" alt="Illustrative view of a villa" imgClass="group-hover:scale-105" />
            </motion.figure>
            <motion.figure variants={reveal} className="group relative h-[145px] overflow-hidden rounded-2xl sm:h-[195px] lg:h-[224px]">
              <Pic src="/images/tarudhan-pool.webp" alt="Illustrative view of the pool area" imgClass="group-hover:scale-105" />
            </motion.figure>
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="min-w-0">
            <motion.div variants={reveal}><SectionLabel>Make the most of the day</SectionLabel></motion.div>
            <h2 className="serif-display mt-4 text-[clamp(2.4rem,1.4rem+4.4vw,4.75rem)] leading-[1]">Good days,<br />built in.</h2>
            <motion.p variants={reveal} className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground md:text-base">
              Leisure has a way of finding you here. From a quiet sauna to a lively club house, everything for the everyday sits inside the gates.
            </motion.p>
            <motion.div variants={reveal} className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#amenity-marquee" className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
                Explore amenities <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span className="flex items-center gap-3">
                <span className="flex -space-x-2" aria-hidden="true">
                  {[Dumbbell, Coffee, ShieldCheck, Zap].map((I, i) => (
                    <span key={i} className="flex size-9 items-center justify-center rounded-full border-2 border-secondary bg-card text-primary"><I className="size-4" /></span>
                  ))}
                </span>
                <span className="text-sm leading-4 text-muted-foreground"><strong className="font-medium text-foreground">10 amenities</strong><br />across 4 groups</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="mt-10 grid grid-cols-2 gap-2.5 md:mt-14 md:gap-4 lg:grid-cols-4">
          {cats.map((c) => {
            const Icon = c.icon;
            const count = amenities.filter((a) => a.cat === cats.indexOf(c)).length;
            return (
              <motion.div
                key={c.title}
                variants={reveal}
                className="group min-w-0 rounded-2xl border border-border bg-card p-4 transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:bg-primary hover:text-primary-foreground md:p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-xl border border-border text-primary transition-colors duration-500 group-hover:border-white/30 group-hover:text-lime md:size-12"><Icon className="size-5 md:size-6" aria-hidden="true" /></span>
                <h3 className="serif-display mt-3 text-[1.05rem] leading-tight md:mt-4 md:text-xl">{c.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/75 md:text-[13px]">{c.desc}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-primary/70 transition-colors duration-500 group-hover:text-lime">{count} amenities</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ============ 3. Marquee: full-bleed, light background ============ */}
      <motion.div
        id="amenity-marquee"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={reveal}
        role="region"
        aria-label="Amenities around the community"
        className="mt-12 scroll-mt-24 border-y border-border bg-background py-8 md:mt-16 md:py-12"
      >
        <div className="mx-auto mb-5 flex max-w-[1520px] flex-col gap-1 px-5 sm:px-8 md:mb-7 md:flex-row md:items-end md:justify-between md:px-12 lg:px-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-primary/70">Around the community</p>
            <h3 className="serif-display mt-2 text-2xl leading-tight sm:text-3xl md:text-4xl">Everything at your doorstep.</h3>
          </div>
          <p className="text-xs text-muted-foreground">Hover or tap a card or a logo. The strip pauses while you look.</p>
        </div>
        <MarqueeRow id="row1" list={rowOne} />
        <MarqueeRow id="row2" list={rowTwo} reverse flip />
      </motion.div>

      {/* ============ 4. At a glance: image band + all amenities (contained) ============ */}
      <div className="mx-auto max-w-[1520px] px-5 pb-16 pt-5 sm:px-8 md:px-12 md:pb-28 md:pt-6 lg:px-16">
        <div ref={bandRef} className="relative overflow-hidden rounded-[1.75rem] bg-deep">
          <motion.div style={{ y: bandY }} className="absolute inset-x-0 -inset-y-[10%]">
            <Pic src="/images/tarudhan-course.webp" alt="Illustrative view of the golf course and landscaped grounds" pos="center" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/55" />

          <div className="relative px-3 pb-3 pt-24 sm:px-5 sm:pb-5 sm:pt-40 md:px-7 md:pb-7 md:pt-52">
            <div className="mb-5 px-1 text-white md:mb-7">
              <p className="text-[11px] uppercase tracking-[0.16em] text-lime">At a glance</p>
              <h3 className="serif-display mt-2 max-w-xl text-2xl leading-tight sm:text-3xl md:text-4xl">Ten amenities, all within the gates.</h3>
            </div>
            <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3 lg:grid-cols-5">
              {amenities.map((a) => {
                const I = a.icon;
                return (
                  <motion.li key={a.title} variants={reveal} className="min-w-0">
                    <div className="group flex h-full flex-col rounded-2xl bg-card/95 p-3.5 shadow-lg backdrop-blur-md transition-all duration-500 hover:-translate-y-1 md:p-4">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground"><I className="size-5" aria-hidden="true" /></span>
                      <h4 className="serif-display mt-3 text-[1rem] leading-tight md:text-lg">{a.title}</h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground sm:line-clamp-3">{a.desc}</p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-[12px] leading-5 text-muted-foreground">
          Amenities as listed for the community; availability and specifications to be confirmed with the developer. Images are illustrative.
        </p>
      </div>
    </section>
  );
}