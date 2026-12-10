import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, BadgeCheck, Building2, Check, Crown, Flag, LandPlot, MessageCircle, Palette, Plus, Ruler, Tag, type LucideIcon } from "lucide-react";
import { reveal } from "../../lib/motion-variants";
import { CONTACT, whatsappLink } from "../../lib/contact";
import { residences, type Residence, type SpecIcon } from "../../lib/residences";
import { SectionLabel } from "../sections/section-label";
import { DetailHeader } from "../sections/detail-header";
import { ContactPanel, StickyActionBar } from "./contact-actions";
import MembershipCard from "@/assets/golf-membership-card.webp";

const specIcons: Record<SpecIcon, LucideIcon> = {
  style: Palette,
  size: Ruler,
  plot: LandPlot,
  type: Building2,
  units: Building2,
  status: BadgeCheck,
  price: Tag,
};

/** Small threshold, so tall sections still appear on short phone screens. */
const viewport = { once: true, amount: 0.05 } as const;

const H2 = "serif-display mt-3 text-balance text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.1]";
const ANCHOR = "scroll-mt-28";

const faqs = [
  ["What is the price?", "Pricing is on request. Call or WhatsApp the sales team for current availability."],
  ["Are the sizes exact?", "Sizes are approximate and indicative. Confirm the final figures for your unit before deciding."],
  ["Can I visit before deciding?", "Yes, ask the sales team to arrange a site visit using call, WhatsApp or the enquiry panel."],
  ["Do the pictures show the exact unit?", "Images are illustrative. Ask to see the actual unit during your visit."],
] as const;

/* ------------------------------------------------------------------ membership offer */
/** TODO: set the number for "free for the first N buyers", e.g. 50. Leave null to say "free for buyers in this deal". */
const OFFER_SLOTS: number | null = null;

const memberPerks = [
  { icon: Flag, title: "Golf membership", text: "Play the nine-hole course by Graham Cooke." },
  { icon: Crown, title: "Club membership", text: "Clubhouse, spa, pool and sports facilities." },
] as const;

const memberStyles = `
@keyframes rd-float { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-8px) rotate(-1deg); } }
.rd-float { animation: rd-float 6s ease-in-out infinite; }
@keyframes rd-shine { 0% { transform: translateX(-120%) skewX(-18deg); } 55%,100% { transform: translateX(300%) skewX(-18deg); } }
.rd-shine { position:absolute; inset:0; overflow:hidden; border-radius:5%/8%; pointer-events:none; }
.rd-shine::after { content:""; position:absolute; top:0; bottom:0; width:30%; background:linear-gradient(90deg,transparent,rgb(255 255 255 / .3),transparent); animation:rd-shine 4.5s ease-in-out 1s infinite; }
@media (prefers-reduced-motion: reduce) { .rd-float { animation:none; transform:rotate(-2deg); } .rd-shine::after { animation:none; } }
`;

function MembershipOffer({ title }: { title: string }) {
  const reduce = useReducedMotion();
  const wa = whatsappLink(`Hello, I'd like to claim the free golf and club membership with ${title} at Tarudhan Valley.`);

  return (
    <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={reveal} aria-labelledby="member-heading" id="membership" className={ANCHOR}>
      <style>{memberStyles}</style>
      <SectionLabel>Membership offer</SectionLabel>

      <div className="relative mt-4 overflow-hidden rounded-[1.5rem] border border-white/15 bg-deep p-5 text-primary-foreground sm:p-7 md:p-9">
        <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
          {/* card: first on phones, on the right from md up */}
          <div className="order-first mx-auto w-[min(62%,220px)] md:order-last md:mx-0 md:w-[240px] lg:w-[260px] xl:w-[290px]">
            <div className={reduce ? "" : "rd-float"}>
              <div className="relative drop-shadow-[0_18px_26px_rgb(0_0_0/0.55)]">
                <img src={MembershipCard} alt="Tarudhan Valley golf club membership card" width={760} height={453} loading="lazy" decoding="async" draggable={false} className="block w-full" />
                <span className="rd-shine" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/50 bg-lime/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-lime">
              <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" /> Limited-time offer
            </span>
            <h2 id="member-heading" className="serif-display mt-4 text-balance text-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] leading-[1.05]">
              Golf &amp; club membership, <span className="text-lime">free.</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-primary-foreground/80 md:text-[15px] md:leading-7">
              {OFFER_SLOTS ? (
                <>Enquire today and your membership is on us. Free for the first <strong className="font-semibold text-white">{OFFER_SLOTS} buyers</strong> in this deal.</>
              ) : (
                <>Enquire today and your membership is on us. Free for buyers in this deal.</>
              )}
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {memberPerks.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.title} className="flex min-w-0 items-start gap-2.5 rounded-xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-md">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime text-deep"><Icon className="size-4" aria-hidden="true" /></span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-sm font-medium">{p.title}</span>
                      <span className="mt-0.5 block text-xs leading-[1.35] text-primary-foreground/70">{p.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 grid gap-2.5 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-[15px] font-medium text-deep transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
                <MessageCircle className="size-4" aria-hidden="true" /> Claim on WhatsApp
              </a>
              <a href="#callback" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-[15px] font-medium transition-colors duration-300 hover:bg-white/10">
                Request a call back <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ page */
export function ResidenceDetail({ residence: r }: { residence: Residence }) {
  // Client-side navigation keeps the previous scroll position; start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [r.slug]);

  const others = residences.filter((o) => o.slug !== r.slug);
  const wa = whatsappLink(`Hello, I'd like details about ${r.title} at Tarudhan Valley.`);
  const jumpLinks = [
    ["Key details", "details"],
    ["About", "overview"],
    ...(r.variants ? [["Layouts", "layouts"]] : []),
    ["Amenities", "highlights"],
    ["Membership", "membership"],
    ["Gallery", "photos"],
    ["Questions", "questions"],
    ["Enquire", "enquire"],
  ];

  return (
    <div className="min-h-screen bg-background">
      <DetailHeader />

      {/* ---------------- Hero ---------------- */}
      <section className="relative isolate flex min-h-[34rem] items-end md:min-h-[80svh] overflow-hidden bg-deep text-primary-foreground">
        <motion.img
          src={r.image}
          alt={r.imageAlt}
          width={1600}
          height={1000}
          fetchPriority="high"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ objectPosition: r.imagePos }}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="bg-hero-scrim absolute inset-0 -z-10" />

        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }} className="mx-auto w-full max-w-[1520px] px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-16 md:pt-36 lg:px-16">
          <motion.nav variants={reveal} aria-label="Breadcrumb" className="text-xs text-primary-foreground/70">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li><Link to="/" className="hover:text-primary-foreground">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/" hash="residences" className="hover:text-primary-foreground">Residences</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-primary-foreground">{r.title}</li>
            </ol>
          </motion.nav>
          <motion.div variants={reveal} className="mt-5"><SectionLabel light>Tarudhan Valley · Manesar</SectionLabel></motion.div>
          <motion.h1 variants={reveal} className="serif-display mt-4 max-w-4xl text-balance text-[clamp(2.3rem,1rem+6vw,5.5rem)] leading-[1.02] tracking-[-0.035em]">{r.title}</motion.h1>
          <motion.p variants={reveal} className="mt-4 max-w-xl text-base leading-[1.5] text-primary-foreground/90 md:text-xl">{r.tagline}</motion.p>
          <motion.ul variants={reveal} className="mt-6 flex flex-wrap gap-2">
            {r.summary.map((s) => (
              <li key={s} className="rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 text-[13px] font-medium backdrop-blur-md">{s}</li>
            ))}
          </motion.ul>
          <motion.div variants={reveal} className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a href={CONTACT.phoneTel} className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-lime px-4 sm:px-6 text-[15px] font-medium text-deep transition-transform duration-300 hover:-translate-y-0.5"><span className="size-2 rounded-full bg-deep" />Call now</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-primary-foreground/40 bg-primary-foreground/5 px-4 sm:px-6 text-[15px] font-medium backdrop-blur-sm transition-colors duration-300 hover:bg-primary-foreground/15"><span className="size-2 rounded-full bg-lime" />WhatsApp</a>
            <a href="#callback" className="hidden h-[3.1rem] items-center gap-3 rounded-full px-4 text-[15px] font-medium text-primary-foreground/85 underline-offset-4 hover:underline sm:inline-flex">Request a call back<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </motion.div>
        </motion.div>
      </section>

      {/* ---------------- Body ---------------- */}
      <main className="pb-28 lg:pb-0">
        <nav aria-label="On this page" className="border-b border-border bg-card">
          <ul className="mx-auto flex max-w-[1520px] gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 md:px-12 lg:px-16">
            {jumpLinks.map(([label, id]) => (
              <li key={id} className="shrink-0">
                <a href={`#${id}`} className="block rounded-lg border border-border px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mx-auto grid max-w-[1520px] gap-10 px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10 lg:px-16 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-14">
          <div className="min-w-0 space-y-12 md:space-y-16">
            {/* Key details */}
            <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={reveal} aria-labelledby="specs-heading" id="details" className={ANCHOR}>
              <SectionLabel>Key details</SectionLabel>
              <h2 id="specs-heading" className={H2}>Size, style and the essentials.</h2>
              <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3">
                {r.specs.map((s) => {
                  const Icon = specIcons[s.icon];
                  return (
                    <div key={s.label} className="min-w-0 rounded-xl border border-border bg-card p-4 md:p-5">
                      <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-primary/70"><Icon className="size-4" aria-hidden="true" />{s.label}</dt>
                      <dd className="serif-display mt-2 break-words text-lg leading-snug md:text-xl">{s.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </motion.section>

            {/* Description */}
            <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={reveal} aria-labelledby="about-heading" id="overview" className={ANCHOR}>
              <SectionLabel>About this home</SectionLabel>
              <h2 id="about-heading" className={H2}>Made for slower, greener living.</h2>
              <div className="mt-6 max-w-2xl space-y-4 text-base leading-[1.7] text-muted-foreground md:text-lg">
                {r.description.map((p) => <p key={p}>{p}</p>)}
              </div>
            </motion.section>

            {/* Variants (golf villas) */}
            {r.variants && (
              <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={reveal} aria-labelledby="types-heading" id="layouts" className={ANCHOR}>
                <SectionLabel>Choose your layout</SectionLabel>
                <h2 id="types-heading" className={H2}>{r.variants.length === 2 ? "Two villa types." : "Villa types."}</h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {r.variants.map((v) => (
                    <article key={v.name} className="rounded-xl border border-border bg-card p-5 md:p-6">
                      <h3 className="serif-display text-3xl">{v.name}</h3>
                      <dl className="mt-5 grid gap-4">
                        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3"><dt className="text-sm text-muted-foreground">Built-up area</dt><dd className="serif-display text-xl">{v.builtUp}</dd></div>
                        <div className="flex items-baseline justify-between gap-4"><dt className="text-sm text-muted-foreground">Plot size</dt><dd className="serif-display text-xl">{v.plot}</dd></div>
                      </dl>
                    </article>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Highlights */}
            <motion.section initial="hidden" whileInView="show" viewport={viewport} variants={reveal} aria-labelledby="amen-heading" id="highlights" className={ANCHOR}>
              <SectionLabel>In the community</SectionLabel>
              <h2 id="amen-heading" className={H2}>Everything within the gates.</h2>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {r.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm leading-5 md:text-[15px]">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-3" aria-hidden="true" /></span>
                    {h}
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Membership offer */}
            <MembershipOffer title={r.title} />

            {/* Gallery */}
            <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={reveal} aria-labelledby="gallery-heading" id="photos" className={ANCHOR}>
              <SectionLabel>Gallery</SectionLabel>
              <h2 id="gallery-heading" className={H2}>A closer look.</h2>
              <div className="mt-6 grid grid-flow-dense grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
                {r.gallery.map((g, i) => (
                  <figure key={g.src + i} className={`group relative overflow-hidden rounded-xl bg-deep ${i === 0 || i === 3 ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}>
                    <img src={g.src} alt={g.alt} loading="lazy" decoding="async" width={1200} height={900} style={{ objectPosition: g.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                  </figure>
                ))}
              </div>
            </motion.section>

            {/* Questions */}
            <section id="questions" aria-labelledby="faq-heading" className={ANCHOR}>
              <SectionLabel>Good to know</SectionLabel>
              <h2 id="faq-heading" className={H2}>Before you enquire.</h2>
              <div className="mt-6 space-y-2.5">
                {faqs.map(([q, a]) => (
                  <details key={q} className="group rounded-xl border border-border bg-card px-4 py-3.5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium md:text-[15px] [&::-webkit-details-marker]:hidden">
                      {q}
                      <Plus className="size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside id="enquire" className="min-w-0 scroll-mt-28 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain">
            <ContactPanel title={r.title} />
          </aside>
        </div>

        {/* Other home types */}
        <section aria-labelledby="others-heading" className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-[1520px] px-5 py-12 sm:px-8 md:px-12 md:py-16 lg:px-16">
            <h2 id="others-heading" className="serif-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.1]">Explore other homes.</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link key={o.slug} to="/residences/$slug" params={{ slug: o.slug }} className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-deep sm:aspect-[16/10]">
                  <img src={o.image} alt={o.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: o.imagePos }} className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="bg-image-scrim absolute inset-0" />
                  <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-lime text-deep transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="size-4" aria-hidden="true" /></span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground md:p-6">
                    <p className="serif-display text-2xl md:text-3xl">{o.title}</p>
                    <p className="mt-1 text-sm text-primary-foreground/80">{o.cardLine}</p>
                  </div>
                </Link>
              ))}
            </div>
            <Link to="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"><ArrowLeft className="size-4" aria-hidden="true" />Back to Tarudhan Valley</Link>
          </div>
        </section>
      </main>

      <StickyActionBar title={r.title} />
    </div>
  );
}