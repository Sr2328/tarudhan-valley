import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Crown, Flag, MessageCircle, Phone, X } from "lucide-react";
import { reveal } from "@/lib/motion-variants";
import { SectionLabel } from "./section-label";
import Orchadhome from "../../assets/Orchand-Homes-Tarudhan.png"
import Villa from "../../assets/Tarudhan-orchand.png"
import Studio from "../../assets/Studio-Appartments.png"
import Pool from "../../assets/Sunset Serenity at the Luxury Resort Pool.png"
import Ground from "../../assets/Tarudhan-golf.png"
import TarudhanValley from "../../assets/Tarudhan-Aerial.png"
import ManagerImage from "@/assets/Premium Golf Club Card Presentation (1).png"

const CONTACT = {
  phone: "+919999012392",
  whatsapp: "919999012392", // TODO: confirm this number is on WhatsApp
};

/** TODO: set the number for "free for the first N buyers", e.g. 50. Leave null to say "free for buyers in this deal". */
const OFFER_SLOTS: number | null = null;

type Spec = [string, string];

type Home = {
  key: string;
  number: string;
  title: string; // short name used on the card
  heading: string; // keyword-rich heading used on the details page
  detail: string;
  short: string; // one-line teaser under the title on the card
  src: string;
  pos: string;
  alt: string;
  about: string;
  facts: Spec[];
  highlights: string[];
  variants?: { name: string; rows: Spec[] }[];
};

/* ------------------------------------------------------------------ the three homes
 * SEO: verify every size / plot figure below with the developer before publishing.
 * ------------------------------------------------------------------ */
const homes: Home[] = [
  {
    key: "studio",
    number: "01",
    title: "Studio Apartments",
    heading: "Studio apartments at Tarudhan Valley, Manesar",
    detail: "950 – 1,100 sq ft",
    short: "Easy studio living beside the pool and clubhouse at Tarudhan Valley.",
    src: Studio,
    pos: "center",
    alt: "Illustrative view of the pool area near the studio apartments at Tarudhan Valley, Manesar",
    about: "Compact, easy living close to the pool and the clubhouse inside the Tarudhan Valley gated golf community in Manesar. A smart pick for weekend stays, second homes and flexible use.",
    facts: [["Type", "Studio apartment"], ["Property size", "950 – 1,100 sq ft"], ["Status", "Completed"], ["Pricing", "On request"], ["Community", "65-acre gated"], ["Location", "Manesar, Gurugram"]],
    highlights: ["Compact, low-maintenance living", "Close to the pool and clubhouse", "Suits weekend and second-home use", "Confirm permitted use with the developer"],
  },
  {
    key: "orchard",
    number: "02",
    title: "Orchard Homes",
    heading: "Bali-style Orchard Homes at Tarudhan Valley, Manesar",
    detail: "Bali style · 3,500 sq ft",
    short: "Bali-style Orchard Homes among the greens of Tarudhan Valley.",
    src: Orchadhome,
    pos: "62% 55%",
    alt: "Illustrative view of Bali-style Orchard Homes set among trees at Tarudhan Valley, Manesar",
    about: "Bali-style Orchard Homes set among the greens, with generous living space and a calm, leafy outlook inside the Tarudhan Valley gated community in Manesar.",
    facts: [["Style", "Bali style"], ["Property size", "3,500 sq ft"], ["Plot size", "1,000 sq yd"], /* TODO: confirm plot size and unit */["Status", "Completed"], ["Pricing", "On request"], ["Location", "Manesar, Gurugram"]],
    highlights: ["Bali-inspired architecture", "Set among landscaped greens", "Inside a gated golf community", "Clubhouse, spa and pool nearby"],
  },
  {
    key: "villas",
    number: "03",
    title: "Golf Villas",
    heading: "2 & 3 BHK golf villas at Tarudhan Valley, Manesar",
    detail: "2 & 3 BHK by the course",
    short: "Private-plot 2 & 3 BHK golf villas along the fairway in Manesar.",
    src: Villa,
    pos: "center",
    alt: "Illustrative view of a 2 and 3 BHK golf villa at Tarudhan Valley, Manesar",
    about: "Independent 2 BHK and 3 BHK golf villas set along the nine-hole course at Tarudhan Valley, with private plots and room to make the home your own.",
    facts: [["Layouts", "2 BHK · 3 BHK"], ["Size range", "2,600 – 3,200 sq ft"], ["Plot range", "250 – 350 sq yd"], ["Status", "Completed"], ["Pricing", "On request"], ["Location", "Manesar, Gurugram"]],
    highlights: ["Beside a nine-hole course by Graham Cooke", "Independent villas on private plots", "Driving range within the community", "Gated, landscaped surroundings"],
    variants: [
      { name: "2 BHK villa", rows: [["Property size", "2,600 sq ft"], ["Plot size", "250 sq yd"]] },
      { name: "3 BHK villa", rows: [["Property size", "3,200 sq ft"], ["Plot size", "350 sq yd"]] },
    ],
  },
];

/* TODO: swap for real photos, e.g. /images/residences/studio-2.webp */
const extraShots = [
  { src: TarudhanValley, pos: "center", label: "The course" },
  { src: Pool, pos: "50% 55%", label: "The pool" },
  { src: Ground, pos: "62% 55%", label: "The grounds" },
];

/* SEO: structured data for the three residence types (names and descriptions only, no invented figures). */
const residencesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Residences at Tarudhan Valley, Manesar",
  itemListElement: homes.map((h, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: h.heading,
    description: h.about,
  })),
};

const styles = `
.res-skel { position:absolute; inset:0; background:linear-gradient(100deg,oklch(.22 .036 151) 30%,oklch(.31 .04 151) 50%,oklch(.22 .036 151) 70%); background-size:200% 100%; animation:res-shimmer 1.5s ease-in-out infinite; }
@keyframes res-shimmer { to { background-position:-200% 0; } }
.res-hide { scrollbar-width:none; -webkit-overflow-scrolling:touch; }
.res-hide::-webkit-scrollbar { display:none; }
/* 16px on phones stops iOS Safari from zooming the page when a field is focused */
.res-field { height:3rem; width:100%; border-radius:0.75rem; border:1px solid rgb(255 255 255 / 0.2); background:rgb(255 255 255 / 0.1); padding:0 0.9rem; font-size:16px; color:#fff; outline:none; transition:border-color .3s, background-color .3s; }
@media (min-width:640px) { .res-field { font-size:14px; } }
.res-field::placeholder { color:rgb(255 255 255 / 0.45); }
.res-field:focus { border-color:var(--lime); background:rgb(255 255 255 / 0.15); }
@media (prefers-reduced-motion: reduce) { .res-skel { animation:none; } }
`;

/* image with shimmer + fade-in */
function Pic({ src, alt, pos = "center", className = "", eager = false }: { src: string; alt: string; pos?: string; className?: string; eager?: boolean }) {
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setOk(true);
  }, [src]);
  return (
    <>
      {!ok && <span className="res-skel" aria-hidden="true" />}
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
        className={`transition-[opacity,transform] duration-700 ease-out ${ok ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </>
  );
}

function Specs({ rows }: { rows: Spec[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2.5">
      {rows.map(([l, v]) => (
        <div key={l} className="min-w-0 rounded-xl bg-muted/70 p-3">
          <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary/70">{l}</dt>
          <dd className="mt-1 break-words text-base font-medium leading-snug">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ one card: personal manager + membership offer */
function ManagerCard({ title, phoneTel, whatsappHref }: { title: string; phoneTel: string; whatsappHref: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.aside
      aria-labelledby="pm-heading"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative isolate mt-10 overflow-hidden rounded-[1.5rem] border border-border bg-card"
    >
      {/* soft green and lime glow behind the person */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 75% at 80% 85%, color-mix(in oklab, var(--lime) 38%, transparent), transparent 70%), linear-gradient(120deg, transparent 40%, color-mix(in oklab, var(--secondary) 80%, transparent))",
        }}
      />

      <div className="grid min-h-[290px] grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] sm:min-h-[310px] md:min-h-[330px] md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* ---------- text ---------- */}
        <div className="flex min-w-0 flex-col justify-center gap-3 py-5 pl-4 pr-1 sm:gap-3.5 sm:py-7 sm:pl-7 md:pl-9">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/25 bg-lime/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-deep sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" /> Limited-time offer
          </span>

          <div>
            <h3 id="pm-heading" className="serif-display text-balance text-[clamp(1.3rem,0.95rem+1.7vw,2.1rem)] leading-[1.05]">
              Your personal manager
            </h3>
            <p className="mt-2 max-w-[40ch] text-[12.5px] leading-[1.45] text-muted-foreground sm:text-sm sm:leading-6">
              Enquire about {title} today and your <strong className="font-semibold text-foreground">golf &amp; club membership is free</strong>.{" "}
              {OFFER_SLOTS ? `Free for the first ${OFFER_SLOTS} buyers in this deal.` : "Free for buyers in this deal."}
            </p>
          </div>

          <ul className="flex flex-wrap gap-1.5" aria-label="Membership included">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1.5 text-[11.5px] font-medium sm:text-xs">
              <Flag className="size-3.5 text-primary" aria-hidden="true" /> Golf membership
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1.5 text-[11.5px] font-medium sm:text-xs">
              <Crown className="size-3.5 text-primary" aria-hidden="true" /> Club membership
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <a href={phoneTel} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] sm:px-5 sm:text-sm">
              <Phone className="size-4" aria-hidden="true" /> Call now
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Claim your free membership on WhatsApp" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-deep transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] sm:w-auto sm:gap-2 sm:px-4 sm:text-sm sm:font-medium">
              <MessageCircle className="size-[18px]" aria-hidden="true" />
              <span className="hidden sm:inline">Claim on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* ---------- person holding the membership card ---------- */}
        <div className="relative flex items-end justify-end self-stretch">
          <motion.img
            src={ManagerImage}
            alt="Your personal manager, holding the Tarudhan Valley golf club membership card"
            width={600}
            height={827}
            loading="lazy"
            decoding="async"
            draggable={false}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="block h-auto w-[125%] max-w-none select-none drop-shadow-[0_10px_20px_rgb(0_0_0/0.18)] sm:w-[110%]"
          />
        </div>
      </div>
    </motion.aside>
  );
}

/* ------------------------------------------------------------------ details page */
function DetailPage({ home, onClose }: { home: Home; onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  const wa = (m: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(m)}`;
  const waGeneral = wa(`Hi, I'd like details about ${home.title} at Tarudhan Valley.`);
  const waMember = wa(`Hi, I'd like to claim the free golf and club membership with ${home.title} at Tarudhan Valley.`);
  const tel = `tel:${CONTACT.phone}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    scroller.current?.scrollTo(0, 0);
    closeBtn.current?.focus(); // move keyboard focus into the dialog
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (phone.replace(/\D/g, "").length < 10) return setErr("Please enter a valid 10-digit number.");
    setErr("");
    window.open(wa(`Hi, please call me back about ${home.title} at Tarudhan Valley.\nName: ${name.trim()}\nPhone: ${phone.trim()}`), "_blank", "noopener");
    setSent(true);
  };

  return (
    <motion.div
      ref={scroller}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="residence-dialog-title"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-background"
    >
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-[#faf7f0]/95 px-4 py-3 backdrop-blur md:px-10">
        <button ref={closeBtn} type="button" onClick={onClose} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#0c3b25] px-4 text-xs font-medium uppercase tracking-[0.14em] text-[#faf7f0]">
          <X className="size-4" aria-hidden="true" /> Close
        </button>
        <p className="serif-display min-w-0 flex-1 truncate text-center text-base text-[#0c3b25] md:flex-none md:text-lg">{home.title}</p>
        <div className="hidden shrink-0 gap-2 md:flex">
          <a href={tel} className="inline-flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-sm font-medium text-deep"><Phone className="size-4" aria-hidden="true" />Call</a>
          <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0c3b25] px-4 text-sm font-medium text-[#faf7f0]"><MessageCircle className="size-4" aria-hidden="true" />WhatsApp</a>
        </div>
      </header>

      {/* Hero. SEO: this is an H2, because the page's single H1 lives in the main hero. */}
      <div className="relative h-[44svh] min-h-[270px] w-full overflow-hidden bg-deep md:h-[54vh]">
        <Pic src={home.src} alt={home.alt} pos={home.pos} eager className="absolute inset-0 size-full object-cover" />
        <div className="bg-image-scrim absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1280px] px-5 pb-6 text-white md:px-10 md:pb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-lime">Residence {home.number}</p>
          <h2 id="residence-dialog-title" className="serif-display mt-2 text-balance text-[clamp(1.85rem,1.1rem+3.4vw,4rem)] leading-[1.02]">{home.heading}</h2>
          <p className="mt-2 text-sm text-white/80 md:text-base">{home.detail}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {home.facts.slice(0, 3).map(([l, v]) => (
              <span key={l} className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs backdrop-blur-md md:text-sm"><span className="text-white/65">{l}: </span>{v}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-10 pb-32 md:px-10 md:py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:pb-14">
        <div className="min-w-0">
          <p className="text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{home.about}</p>

          <h3 className="serif-display mt-10 text-2xl md:text-3xl">Around the home</h3>
          <div className="res-hide -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {extraShots.map((s) => (
              <figure key={s.label} className="group relative m-0 h-44 w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl bg-deep sm:w-[48%] md:h-40 md:w-auto">
                <Pic src={s.src} alt={`${s.label} at the Tarudhan Valley golf community, Manesar (illustrative)`} pos={s.pos} className="size-full object-cover group-hover:scale-105" />
                <figcaption className="absolute bottom-2.5 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[11px] text-white backdrop-blur-md">{s.label}</figcaption>
              </figure>
            ))}
          </div>

          <h3 className="serif-display mt-10 text-2xl md:text-3xl">Key details</h3>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {home.facts.map(([l, v]) => (
              <div key={l} className="min-w-0 bg-card p-4 md:p-5">
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-primary/70">{l}</dt>
                <dd className="serif-display mt-1.5 break-words text-lg md:text-xl">{v}</dd>
              </div>
            ))}
          </dl>

          {home.variants && (
            <>
              <h3 className="serif-display mt-10 text-2xl md:text-3xl">Layouts &amp; sizes</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {home.variants.map((v) => (
                  <div key={v.name} className="rounded-2xl border border-border bg-card p-4 md:p-5">
                    <h4 className="serif-display mb-3 text-xl">{v.name}</h4>
                    <Specs rows={v.rows} />
                  </div>
                ))}
              </div>
            </>
          )}

          <h3 className="serif-display mt-10 text-2xl md:text-3xl">Highlights</h3>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {home.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 text-sm">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-3" aria-hidden="true" /></span>
                {h}
              </li>
            ))}
          </ul>

          <ManagerCard title={home.title} phoneTel={tel} whatsappHref={waMember} />
        </div>

        {/* Enquiry card */}
        <aside id="res-enquire" className="h-fit scroll-mt-24 rounded-3xl bg-deep p-5 text-primary-foreground md:p-7 lg:sticky lg:top-24">
          {sent ? (
            <div className="py-6 text-center" role="status" aria-live="polite">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-6" aria-hidden="true" /></span>
              <h3 className="serif-display mt-4 text-2xl">Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}.</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">Your enquiry is ready in WhatsApp. Press send there and we&apos;ll be in touch.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-4 text-xs uppercase tracking-[0.14em] text-lime underline-offset-4 hover:underline">Send another</button>
            </div>
          ) : (
            <>
              <h3 className="serif-display text-2xl md:text-3xl">Request a quick call</h3>
              <p className="mt-2 text-sm text-primary-foreground/70">Share your number and our team will call you about {home.title} at Tarudhan Valley.</p>
              <form onSubmit={submit} className="mt-5 space-y-3" noValidate>
                <input className="res-field" name="name" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
                <input className="res-field" name="phone" placeholder="Phone number" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Phone number" />
                {err && <p className="text-xs text-red-300" role="alert">{err}</p>}
                <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-sm font-medium text-deep transition-transform active:scale-[0.98]">
                  <Phone className="size-4" aria-hidden="true" /> Request call back
                </button>
              </form>
              <div className="my-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-primary-foreground/50"><span className="h-px flex-1 bg-white/15" />or<span className="h-px flex-1 bg-white/15" /></div>
              <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 text-sm font-medium transition-colors hover:bg-white/10"><MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp</a>
              <a href={tel} className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 text-sm font-medium transition-colors hover:bg-white/10"><Phone className="size-4" aria-hidden="true" /> Call now</a>
            </>
          )}
        </aside>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-[#faf7f0] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <a href={tel} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-lime text-sm font-medium text-deep"><Phone className="size-4" aria-hidden="true" />Quick call</a>
        <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0c3b25] text-sm font-medium text-[#faf7f0]"><MessageCircle className="size-4" aria-hidden="true" />WhatsApp</a>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ section */
export function ResidencesSection() {
  const [active, setActive] = useState<Home | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  /* the details page has its own address (#residence-studio) so Back works and links can be shared */
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#residence-([a-z]+)$/);
      setActive(m ? homes.find((h) => h.key === m[1]) ?? null : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const open = (home: Home, el: HTMLElement) => {
    lastTrigger.current = el;
    window.history.pushState({ d: 1 }, "", `#residence-${home.key}`);
    setActive(home);
  };

  const close = useCallback(() => {
    if (window.history.state?.d) window.history.back();
    else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setActive(null);
    }
    setTimeout(() => lastTrigger.current?.focus(), 0);
  }, []);

  return (
    <section id="residences" aria-labelledby="residences-heading" className="overflow-hidden bg-background py-16 md:py-28">
      <style>{styles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(residencesSchema) }} />
      <div className="mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={reveal} className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-5">
          <div className="min-w-0">
            <SectionLabel>Residences at Tarudhan Valley</SectionLabel>
            <h2 id="residences-heading" className="serif-display mt-4 text-balance text-[clamp(2.1rem,1.2rem+4vw,4.25rem)] leading-[1.02]">Golf villas, Orchard Homes and studio apartments in Manesar.</h2>
          </div>
          <p className="max-w-sm pb-1 text-sm leading-6 text-muted-foreground md:pb-2 md:text-[15px]">Space to belong, set against the easy rhythm of the greens. Choose from 2 &amp; 3 BHK golf villas, Bali-style Orchard Homes or studio apartments. Tap a home for sizes and details.</p>
        </motion.div>

        {/* SEO: each card is a real link (<a href>), not a button, so crawlers and "open in new tab" work. */}
        <div className="mt-9 grid gap-4 sm:grid-cols-2 md:mt-14 md:gap-6 lg:grid-cols-3">
          {homes.map((home, index) => (
            <motion.a
              key={home.key}
              href={`#residence-${home.key}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // let the browser handle new-tab clicks
                e.preventDefault();
                open(home, e.currentTarget);
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (index % 3) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`home-card group relative isolate block w-full overflow-hidden rounded-[1.25rem] bg-deep text-left text-primary-foreground ${index === 1 ? "lg:mt-10" : ""} ${index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              {/* clipped wrapper + slightly oversized image: no dark gap can show at the edges */}
              <div className="absolute inset-0 -z-20 overflow-hidden bg-deep">
                <Pic src={home.src} alt={home.alt} pos={home.pos} className="absolute left-0 top-[-8%] h-[116%] w-full object-cover group-hover:scale-105" />
              </div>
              <div className="bg-image-scrim absolute inset-0 -z-10" />
              <div className="flex min-h-[380px] flex-col justify-between p-5 sm:min-h-[440px] md:min-h-[500px] md:p-7 lg:min-h-[540px]">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-primary-foreground/50 bg-deep/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] backdrop-blur-sm">Residence {home.number}</span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-foreground/55 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-lime group-hover:text-deep">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="text-[12px] uppercase tracking-[0.17em] text-primary-foreground/75">{home.detail}</p>
                  <h3 className="serif-display mt-2 text-[clamp(2rem,1.6rem+1.2vw,2.8rem)] leading-tight">{home.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-sm leading-5 text-primary-foreground/80 md:text-[15px] md:leading-6">{home.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-lime">
                    View {home.title.toLowerCase()} details <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {active && <DetailPage home={active} onClose={close} />}
    </section>
  );
}