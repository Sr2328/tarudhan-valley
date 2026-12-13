import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, MessageCircle } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { residences } from "@/lib/residences";

/* All styling is Tailwind utilities in this file; nothing for the footer lives in styles.css. */

/* ------------------------------------------------------------------ settings */

/**
 * Paste the OFFICIAL page URLs here. Only icons with a URL are shown, so nothing points at a
 * wrong account. Example: instagram: "https://www.instagram.com/your_handle/"
 */
const SOCIAL_URLS = {
  instagram: "",
  facebook: "",
  youtube: "",
  linkedin: "",
};

/**
 * Newsletter: set VITE_NEWSLETTER_ENDPOINT to a URL that accepts POST {"email": "..."} (Mailchimp
 * proxy, Formspree, your own API, etc.). Without it, the form hands the request to WhatsApp instead.
 */
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
const NEWSLETTER_ENDPOINT = env?.VITE_NEWSLETTER_ENDPOINT;

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Tarudhan Valley Golf Resort, Village Dadu, Manesar, Haryana 122105")}`;

const exploreLinks = [
  ["About", "about"],
  ["Overview", "overview"],
  ["Residences", "residences"],
  ["Amenities", "amenities"],
  ["The course", "golf"],
  ["Gallery", "gallery"],
  ["Reviews", "reviews"],
  ["FAQ", "faq"],
  ["Location", "location"],
] as const;

/* ------------------------------------------------------------------ icons (inline, no brand-icon dependency) */

const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", className: "size-[18px]", "aria-hidden": true } as const;

const InstagramIcon = () => (
  <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);
const FacebookIcon = () => (
  <svg {...svg}><path d="M14 8.5h3V4.5h-3a4 4 0 0 0-4 4V11H7v4h3v5.5h4V15h3l1-4h-4V9a.5.5 0 0 1 .5-.5Z" fill="currentColor" stroke="none" /></svg>
);
const YouTubeIcon = () => (
  <svg {...svg}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" stroke="none" /></svg>
);
const LinkedInIcon = () => (
  <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.6v.01M12 16v-5.5m0 2.5a2.75 2.75 0 0 1 5.5 0V16" /></svg>
);

const socials: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Instagram", href: SOCIAL_URLS.instagram, icon: <InstagramIcon /> },
  { label: "Facebook", href: SOCIAL_URLS.facebook, icon: <FacebookIcon /> },
  { label: "YouTube", href: SOCIAL_URLS.youtube, icon: <YouTubeIcon /> },
  { label: "LinkedIn", href: SOCIAL_URLS.linkedin, icon: <LinkedInIcon /> },
].filter((s) => s.href);

/* ------------------------------------------------------------------ motion */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Parent: reveals once as soon as a small part is visible (works on tall mobile stacks too). */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

/** Child: fade + rise. */
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const rise = {
  hidden: { y: "105%" },
  show: { y: 0, transition: { duration: 1.1, ease: EASE } },
};

const inView = { once: true, amount: 0.12 } as const;

/* ------------------------------------------------------------------ styles */

const heading = "text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground/55";
const linkBase = "inline-flex min-h-9 items-center text-[13px] font-medium uppercase tracking-[0.14em] text-primary-foreground/80 transition-colors hover:text-lime";
const roundBtn = "flex size-11 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-deep";

/* ------------------------------------------------------------------ pieces */

/** Logo with no background plate. If the image is missing it falls back to a text wordmark. */
function Brand() {
  const [broken, setBroken] = useState(false);

  return (
    <a href="#top" aria-label="Tarudhan Valley Golf Resort, back to top" className="inline-flex items-center">
      {broken ? (
        <span className="serif-display text-2xl font-semibold leading-none tracking-tight text-primary-foreground md:text-[1.75rem]">
          Tarudhan Valley
        </span>
      ) : (
        <img
          src="/images/tarudhan-logo.webp"
          alt="Tarudhan Valley Golf Resort"
          width={1200}
          height={372}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          /* brightness-0 + invert renders the logo in a single light tone so it reads on the dark green. Remove both if your logo is already light. */
          className="h-10 w-auto brightness-0 invert md:h-12"
        />
      )}
    </a>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!NEWSLETTER_ENDPOINT) {
      // No backend connected yet: hand the request to WhatsApp, pre-written.
      window.open(whatsappLink(`Hello, please add me to the Tarudhan Valley updates list. My email: ${clean}`), "_blank", "noopener,noreferrer");
      setStatus("done");
      setMessage("WhatsApp has opened with your request ready. Tap send to confirm.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(NEWSLETTER_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: clean, source: "footer" }) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setMessage("Thank you. You are on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again, or message us on WhatsApp.");
    }
  };

  return (
    <form onSubmit={submit} noValidate className="w-full">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="footer-email"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status !== "idle") setStatus("idle"); }}
          aria-invalid={status === "error"}
          aria-describedby="footer-email-msg"
          /* Solid field (no translucency). Autofill is forced to the same colour so the browser's pale-blue fill never shows. */
          className={`box-border h-12 min-h-12 w-full shrink-0 appearance-none rounded-full border-2 bg-white px-5 py-0 text-base leading-[44px] text-deep outline-none sm:min-w-0 sm:flex-1 transition-colors placeholder:text-deep/45 focus:border-deep [&:-webkit-autofill]:[-webkit-text-fill-color:theme(colors.deep)] [&:-webkit-autofill]:shadow-[inset_0_0_0_100px_#ffffff] ${status === "error" ? "border-[#c0392b]" : "border-deep/15"}`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex h-12 min-h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-deep px-6 sm:w-auto text-[15px] font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep/90 disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Subscribe"}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p id="footer-email-msg" role="status" aria-live="polite" className={`mt-3 min-h-5 text-[13px] leading-5 ${status === "error" ? "text-[#c0392b]" : "text-deep/65"}`}>
        {message || "Occasional updates on availability, events and the valley. No spam, unsubscribe any time."}
      </p>
    </form>
  );
}

export function ResortFooter() {
  const year = new Date().getFullYear();
  // Split Explore into two equal columns (5 + 4 for 9 links) so it is never one long list.
  const exploreRows = Math.ceil(exploreLinks.length / 2);

  return (
    /* reducedMotion="user" turns the animations off for people who ask their OS for less motion. */
    <MotionConfig reducedMotion="user">
      <footer className="relative overflow-hidden bg-deep text-primary-foreground">
        {/* ---------- Newsletter band: full width, edge to edge (solid off-white, no glass) ---------- */}
        <motion.section
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger}
          aria-labelledby="footer-news-heading"
          className="w-full bg-[#f4f1e8] text-deep"
        >
          <div className="mx-auto grid max-w-[1520px] gap-6 px-5 py-10 sm:px-8 sm:py-12 md:px-12 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-16">
            <motion.div variants={item}>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-deep/60">Stay in the loop</p>
              <h2 id="footer-news-heading" className="serif-display mt-3 text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.05]">News from the valley, in your inbox.</h2>
            </motion.div>
            <motion.div variants={item}>
              <Newsletter />
            </motion.div>
          </div>
        </motion.section>

        <div className="mx-auto max-w-[1520px] px-5 pb-8 pt-10 sm:px-8 md:px-12 md:pt-14 lg:px-16">
          {/* ---------- Main grid ---------- */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={stagger}
            className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.25fr_1.15fr_0.8fr_1.15fr] lg:gap-x-10"
          >
            {/* Brand */}
            <motion.div variants={item} className="sm:col-span-2 lg:col-span-1">
              <Brand />
              <p className="mt-4 max-w-sm text-[15px] leading-7 text-primary-foreground/70">
                Tarudhan Valley is a completed, gated golf community in Manesar, Gurugram, with a nine-hole course by Graham Cooke.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Follow and contact">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Tarudhan Valley on ${s.label}`} className={roundBtn}>{s.icon}</a>
                ))}
                <a href={whatsappLink("Hello, I'd like to know more about Tarudhan Valley.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={roundBtn}>
                  <MessageCircle className="size-[18px]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Explore: two balanced columns at every screen size */}
            <motion.nav variants={item} aria-label="Explore this page">
              <p className={heading}>Explore</p>
              <ul
                className="mt-3 grid grid-flow-col gap-x-8"
                style={{ gridTemplateRows: `repeat(${exploreRows}, auto)` }}
              >
                {exploreLinks.map(([label, id]) => (
                  <li key={id}><a href={`#${id}`} className={linkBase}>{label}</a></li>
                ))}
              </ul>
            </motion.nav>

            {/* Homes */}
            <motion.nav variants={item} aria-label="Home types">
              <p className={heading}>Homes</p>
              <ul className="mt-3">
                {residences.map((r) => (
                  <li key={r.slug}>
                    <Link to="/residences/$slug" params={{ slug: r.slug }} className={linkBase}>{r.title}</Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-[14rem] text-[13px] leading-5 text-primary-foreground/50">Pricing on request. Call to confirm current availability.</p>
            </motion.nav>

            {/* Contact: no icons, a ruled "index card" layout */}
            <motion.div variants={item} className="sm:col-span-2 lg:col-span-1">
              <p className={heading}>Visit &amp; contact</p>
              <div className="mt-4 border-l-2 border-lime/70 pl-5">
                <a href={CONTACT.phoneTel} className="group block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-lime">01 · Call</span>
                  <span className="serif-display mt-1.5 block text-[1.65rem] leading-none text-primary-foreground transition-colors group-hover:text-lime">{CONTACT.phoneDisplay}</span>
                  <span className="mt-2 block text-[13px] text-primary-foreground/55">Tarudhan Valley sales enquiry</span>
                </a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="group mt-6 block border-t border-dashed border-primary-foreground/20 pt-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-lime">02 · Visit</span>
                  <address className="mt-1.5 not-italic text-[15px] leading-6 text-primary-foreground/80">
                    Village Dadu, Naurangpur–Tauru Road,<br />
                    Near Sector 79, Gurugram, Haryana 122105
                  </address>
                  <span className="mt-3 inline-block text-[13px] font-medium uppercase tracking-[0.14em] text-lime transition-all duration-300 group-hover:pr-3">
                    Get directions
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* ---------- Giant name ---------- */}
          {/* The PARENT is observed (never a clipped child), so the reveal always fires. */}
          <motion.div
            aria-hidden="true"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
            className="mt-10 select-none border-t border-primary-foreground/15 pt-6 md:mt-14 md:pt-8"
          >
            <p className="serif-display font-semibold leading-[0.9] tracking-[-0.055em] text-[length:clamp(2.4rem,12.2vw,14rem)]">
              <span className="block overflow-hidden pb-[0.1em]"><motion.span className="block" variants={rise}>Tarudhan Valley</motion.span></span>
              <span className="block overflow-hidden pb-[0.1em] text-lime"><motion.span className="block" variants={rise}>Golf Homes</motion.span></span>
            </p>
          </motion.div>

          {/* ---------- Legal row (disclaimer removed) ---------- */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={stagger}
            className="mt-6 flex flex-col gap-4 border-t border-primary-foreground/15 pt-5 text-[13px] leading-5 text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between"
          >
            <motion.p variants={item}>© {year} Tarudhan Valley · Manesar · Haryana · India</motion.p>
            <motion.a variants={item} href="#top" className="group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-medium text-primary-foreground/80 transition-colors hover:text-lime">
              Back to top
              <span className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-lime"><ArrowUp className="size-4" aria-hidden="true" /></span>
            </motion.a>
          </motion.div>
        </div>
      </footer>
    </MotionConfig>
  );
}