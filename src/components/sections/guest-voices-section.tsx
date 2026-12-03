import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";
import tarudhanlogo from "@/assets/tarudhan-logo.webp";
/* One avatar for every male reviewer and one for every female reviewer.
   Save your two images as src/assets/avatars/male.webp and female.webp (or change the extension here). */
import maleAvatar from "../../assets/Male-Avatar.jpg";
import femaleAvatar from "../../assets/Female-Avatar.jpg";
import tarudhanpool from "../../assets/Sunset Serenity at the Luxury Resort Pool.png";
import TarudhanOrchand from "../../assets/Tarudhan-orchand.png"
import TarudhanVilla from "@/assets/Tarudhan-Golf-residence.png"
import TarudhanGolf from "@/assets/Tarudhan-golf.png"
import Orchandhomes from "@/assets/Orchand-Homes-Tarudhan.png"
import TarudhanAppartments from "@/assets/Tarudhan-area.png"

const avatars = { male: maleAvatar, female: femaleAvatar } as const;

/* =====================================================================
 * EDIT THE CONTENT HERE (heading and the nine cards).
 * Row one shows the cards in this order, row two shows them reversed.
 * Cards with a `review` are real published guest reviews; the rest are the valley's own lines.
 * `gender` on a review picks the male / female avatar. The three below are anonymous reviewers,
 * so set each one to match the real reviewer.
 * ===================================================================== */

const content = {
  label: "Notes from the valley",
  title: "A place to come back to.",
} as const;

/** A real, permitted customer review. Add one to any card below and it is shown as a review. */
type RealReview = {
  name: string;
  /** e.g. "Villa owner" or "Weekend guest" */
  role: string;
  /** where it came from, e.g. "Google review, March 2026" */
  source?: string;
  /** 1 to 5. Stars are shown ONLY when this is set, so property lines never look like ratings. */
  rating?: number;
  /** "male" or "female": uses the shared male / female avatar above */
  gender?: "male" | "female";
  /** the reviewer's own photo (import it from src/assets), overrides `gender`. ONLY with their written permission. */
  photo?: string;
  /** text inside the round avatar when there is no photo, defaults to the reviewer's initials */
  avatar?: string;
  /** link to the original review or listing */
  href?: string;
};

type Card = {
  id: string;
  /** what the line is about, e.g. "Orchard Homes" */
  name: string;
  /** small figure in the card footer */
  stat?: string;
  statLabel?: string;
  quote: string;
  /** used for the round avatar of property lines */
  image: string;
  position: string;
  /** leave undefined until you have a genuine review to show */
  review?: RealReview;
};

/*
 * These lines describe the property in the valley's own voice; they are NOT customer reviews and
 * are attributed to "Tarudhan Valley". To show a genuine review, collect it with permission and
 * fill in `review` on that card, e.g.
 *   review: { name: "Rohit S.", role: "Villa owner", source: "Google review, 2026", rating: 5 }
 * and replace `quote` with their exact words.
 */
const cards: Card[] = [
  {
    id: "trip-com-guest",
    name: "Lemon Tree Hotel, Tarudhan Valley",
    stat: "9.6/10",
    statLabel: "40 verified reviews on Trip.com",
    quote: "Very nice property, room is very nice, food is amazing.",
    image: tarudhanpool,
    position: "50% 55%",
    review: { name: "Trip.com guest", role: "Resort stay", source: "Trip.com", gender: "male", avatar: "T", href: "https://m.ctrip.com/html5/hotel/hoteldetail/dianping/763728.html" },
  },
  {
    id: "orchard-homes",
    name: "Orchard Homes",
    stat: "3,500",
    statLabel: "sq ft of Bali-style living space",
    quote: "Room for everyone, and the quiet to enjoy it.",
    image: Orchandhomes,
    position: "62% 55%",
  },
  {
    id: "booking-guest",
    name: "Apartments at Tarudhan Valley",
    stat: "8.3/10",
    statLabel: "62 guest reviews, apartments listing",
    quote: "It was a very comfortable stay.",
    image: TarudhanAppartments,
    position: "30% 60%",
    review: { name: "Booking.com guest", role: "Apartment stay", source: "Booking.com", gender: "female", avatar: "B", href: "https://www.booking.com/hotel/in/beautiful-apartment-at-tarudhan-valley-golf-resort-bissar-akbarpur.html" },
  },
  {
    id: "golf-villas",
    name: "Golf Villas",
    stat: "2 & 3",
    statLabel: "BHK villas, each on its own plot",
    quote: "The course is right there, so weekends finally feel like weekends.",
    image: TarudhanVilla,
    position: "center",
  },
  {
    id: "tripadvisor-guest",
    name: "Golf-view villa",
    quote: "Great stay from start to finish.",
    image: "/images/tarudhan-villa.webp",
    position: "center",
    review: { name: "Tripadvisor guest", role: "Villa stay", source: "Tripadvisor", gender: "male", avatar: "TA", href: "https://www.flipkey.com/properties/5451412/" },
  },
  {
    id: "studio-apartments",
    name: "Studio Apartments",
    stat: "950+",
    statLabel: "sq ft studios, up to 1,100 sq ft",
    quote: "Compact and easy to run, with the whole valley on your doorstep.",
    image: TarudhanOrchand,
    position: "30% 60%",
  },
  {
    id: "golf-course",
    name: "The Golf Course",
    stat: "9",
    statLabel: "holes designed by Graham Cooke",
    quote: "Nine holes, open skies and long walks to match.",
    image: TarudhanGolf,
    position: "center",
  },
  {
    id: "resort",
    name: "Resort & Pool",
    stat: "2016",
    statLabel: "year the Lemon Tree resort hotel opened",
    quote: "Stay for a weekend, or make it home.",
    image: tarudhanpool,
    position: "75% 50%",
  },
  {
    id: "the-valley",
    name: "The Valley",
    stat: "65",
    statLabel: "acres of open, gated greens",
    quote: "A setting that makes it easy to switch off.",
    image: "/images/tarudhan-hero.webp",
    position: "20% 60%",
  },
];

/* ===================================================================== */

/* Keyframes the marquee needs (Tailwind can't express them). */
const styles = `
@keyframes tv-mq { to { transform: translateX(-50%); } }
.tv-mq { -webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent); mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent); }
.tv-mq-track { display:flex; align-items:stretch; width:max-content; animation:tv-mq var(--tv-dur,70s) linear infinite; will-change:transform; }
.tv-mq-track.is-rev { animation-direction:reverse; }
.tv-mq:hover .tv-mq-track, .tv-mq:focus-within .tv-mq-track { animation-play-state:paused; }
@media (prefers-reduced-motion: reduce) {
  .tv-mq { overflow-x:auto; -webkit-mask-image:none; mask-image:none; scrollbar-width:none; }
  .tv-mq::-webkit-scrollbar { display:none; }
  .tv-mq-track { animation:none; }
}
`;

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/** One landscape card (about 10:7): avatar + name, quote mark, optional stars, the line, a small figure. */
function TestimonialCard({ c, dark, dup }: { c: Card; dark: boolean; dup: boolean }) {
  const author = c.review ? c.review.name : "Tarudhan Valley";
  const role = c.review ? [c.review.role, c.review.source].filter(Boolean).join(" · ") : `On ${c.name}`;
  const rating = c.review?.rating ? Math.min(5, Math.max(1, Math.round(c.review.rating))) : 0;

  const tone = dark ? "border-transparent bg-deep text-primary-foreground" : "border-border bg-card text-foreground";

  return (
    <figure
      aria-hidden={dup || undefined}
      className={`mr-3 flex min-h-[196px] w-[290px] shrink-0 flex-col rounded-[1.5rem] border p-4 shadow-[0_14px_34px_-22px_rgba(8,38,24,0.45)] sm:min-h-[206px] sm:w-[340px] sm:p-5 md:mr-4 md:min-h-[222px] md:w-[400px] md:p-6 ${tone}`}
    >
      <figcaption className="flex items-start justify-between gap-3">
        <span className="flex min-w-0 items-center gap-3">
          <span
            className={`flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-medium ring-2 ${dark ? "bg-white/15 ring-white/20" : "bg-secondary text-primary ring-primary/15"
              }`}
          >
            {c.review && (c.review.photo || c.review.gender) ? (
              <img src={c.review.photo ?? avatars[c.review.gender!]} alt="" loading="lazy" decoding="async" draggable={false} className="size-full object-cover" />
            ) : c.review ? (
              c.review.avatar ?? initials(author)
            ) : (
              <img src={c.image} alt="" loading="lazy" decoding="async" draggable={false} style={{ objectPosition: c.position }} className="size-full object-cover" />
            )}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-medium leading-tight md:text-base">{author}</span>
            <span className={`mt-0.5 block truncate text-[13px] ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{role}</span>
          </span>
        </span>
        <Quote className={`size-6 shrink-0 ${dark ? "text-lime" : "text-primary/40"}`} aria-hidden="true" />
      </figcaption>

      {rating > 0 && (
        <div className="mt-3 flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`size-4 ${i < rating ? (dark ? "fill-lime text-lime" : "fill-primary text-primary") : dark ? "text-white/30" : "text-border"}`} aria-hidden="true" />
          ))}
        </div>
      )}

      <blockquote className="mt-3 mb-4 line-clamp-4 text-[15px] leading-6 md:mt-4 md:text-[17px] md:leading-7">“{c.quote}”</blockquote>

      <div className={`mt-auto flex items-center gap-2 border-t pt-3 ${dark ? "border-white/15" : "border-border"}`}>
        {c.stat ? (
          <p className="flex min-w-0 flex-1 items-baseline gap-2">
            <span className={`serif-display shrink-0 text-xl leading-none md:text-2xl ${dark ? "text-lime" : "text-primary"}`}>{c.stat}</span>
            <span className={`min-w-0 truncate text-xs ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{c.statLabel}</span>
          </p>
        ) : (
          <p className={`min-w-0 flex-1 truncate text-xs ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>Published guest review</p>
        )}
        {c.review?.href && (
          <a
            href={c.review.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={dup ? -1 : 0}
            aria-label={`Read the original review on ${c.review.source ?? "the source site"}`}
            className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${dark ? "border-white/30 hover:bg-lime hover:text-deep" : "border-border hover:bg-primary hover:text-primary-foreground"}`}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </figure>
  );
}

/**
 * The brand logo between the cards: faded and grey by default, no container behind it.
 * Hover, click, tap or press Enter and it takes its real colours; click again to fade it back.
 */
function LogoMark({ on, dup, onToggle }: { on: boolean; dup: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      aria-label="Tarudhan Valley logo: show in colour"
      aria-hidden={dup || undefined}
      tabIndex={dup ? -1 : 0}
      className="group mr-3 flex w-[120px] shrink-0 cursor-pointer select-none items-center justify-center rounded-lg p-2 outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:w-[150px] md:mr-4 md:w-[190px]"
    >
      <img
        src={tarudhanlogo}
        alt=""
        width={1200}
        height={372}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`w-full transition-[opacity,filter,transform] duration-500 ${on ? "scale-105 opacity-100 grayscale-0" : "opacity-[0.22] grayscale [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:grayscale-0"}`}
      />
    </button>
  );
}

function MarqueeRow({ id, list, reverse = false, flip = false }: { id: string; list: Card[]; reverse?: boolean; flip?: boolean }) {
  const [lit, setLit] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  /* a lit logo fades back by itself after a few seconds, or on the next click */
  const toggle = (key: string) => {
    window.clearTimeout(timer.current);
    setLit((cur) => (cur === key ? null : key));
    timer.current = window.setTimeout(() => setLit(null), 6000);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const renderSet = (copy: 0 | 1) =>
    list.flatMap((c, n) => {
      const key = `${id}-${copy}-${n}`;
      const dark = (n + (flip ? 1 : 0)) % 2 === 0;
      return [
        <TestimonialCard key={`${key}-card`} c={c} dark={dark} dup={copy === 1} />,
        <LogoMark key={`${key}-logo`} on={lit === key} dup={copy === 1} onToggle={() => toggle(key)} />,
      ];
    });

  return (
    <div className="tv-mq overflow-hidden py-4">
      <div className={`tv-mq-track [--tv-dur:110s] md:[--tv-dur:150s] ${reverse ? "is-rev" : ""}`}>
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </div>
  );
}

export function GuestVoicesSection() {
  /* every card appears in both rows (in a different order) so each strip is always wider than the screen */
  const rowOne = cards;
  const rowTwo = [...cards].reverse();

  return (
    <section id="reviews" aria-label={content.title} className="relative overflow-hidden bg-background py-16 md:py-24">
      <style>{styles}</style>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={reveal}>
        <div className="mx-auto mb-6 max-w-[1520px] px-5 sm:px-8 md:mb-10 md:px-12 lg:px-16">
          <SectionLabel>{content.label}</SectionLabel>
          <h2 className="serif-display mt-4 text-[clamp(2.2rem,5vw,4.5rem)] leading-[1]">{content.title}</h2>
        </div>

        <MarqueeRow id="row1" list={rowOne} />
        <MarqueeRow id="row2" list={rowTwo} reverse flip />

      </motion.div>
    </section>
  );
}