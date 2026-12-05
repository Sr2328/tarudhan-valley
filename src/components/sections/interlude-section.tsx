import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowDownRight, Check, ChevronDown, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";

/* All styling is Tailwind utilities in this file. Phone / WhatsApp come from src/lib/contact.ts. */

/* SEO: these names match the Residences section (Orchard Homes, Golf Villas, Studio Apartments). Keep them in sync. */
const interests = ["Orchard Homes (Bali style)", "Golf Villas (2 / 3 BHK)", "Studio Apartments", "Not sure yet"] as const;

const steps = ["Share your details", "We call you back", "Plan your visit"] as const;

/** 10-digit Indian mobile (6-9 start); ignores spaces, dashes and a +91 / 0 prefix. */
function cleanPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

const labelCls = "mb-1 block text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/70";
// text-base (16px) on purpose: smaller inputs make iPhones zoom the page when focused.
const fieldCls =
  "h-12 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-base text-white placeholder:text-white/45 outline-none transition-colors focus:border-lime focus:bg-white/15 focus-visible:ring-2 focus-visible:ring-lime/40";

/* ------------------------------------------------------------------ glass dropdown */
function GlassSelect({ id, value, options, onChange }: { id: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent | TouchEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("touchstart", onDoc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("touchstart", onDoc);
    };
  }, [open, close]);

  const pick = (v: string) => {
    onChange(v);
    close();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") return close();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setHi(Math.max(0, options.indexOf(value)));
        return setOpen(true);
      }
      setHi((h) => (e.key === "ArrowDown" ? (h + 1) % options.length : (h - 1 + options.length) % options.length));
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      const choice = options[hi]; // can be undefined under strict index checks, so guard it
      if (choice) pick(choice);
    }
  };

  return (
    <div ref={wrap} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-opt-${hi}` : undefined}
        onClick={() => {
          setHi(Math.max(0, options.indexOf(value)));
          setOpen((o) => !o);
        }}
        onKeyDown={onKey}
        className={`${fieldCls} flex items-center justify-between gap-2 text-left`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown className={`size-4 shrink-0 text-white/70 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-white/20 bg-[#0e1d14]/95 p-1 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.7)] backdrop-blur-xl"
        >
          {options.map((o, i) => {
            const selected = o === value;
            return (
              <li
                key={o}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setHi(i)}
                onClick={() => pick(o)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[15px] text-white transition-colors ${hi === i ? "bg-white/12" : ""} ${selected ? "font-medium" : "text-white/85"}`}
              >
                <span className="truncate">{o}</span>
                {selected && <Check className="size-4 shrink-0 text-lime" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ section */
export function InterludeSection() {
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(interests[0]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    const clean = cleanPhone(phone);
    if (!clean) next.phone = "Enter a valid 10-digit mobile number.";
    setErrors(next);
    if (next.name || next.phone || !clean) return;

    const msg = [
      "Hi, I'd like to know more about Tarudhan Valley.",
      `Name: ${name.trim()}`,
      `Phone: +91 ${clean}`,
      `Interested in: ${interest}`,
      note.trim() && `Note: ${note.trim()}`,
    ].filter(Boolean).join("\n");

    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const reset = () => {
    setName(""); setPhone(""); setNote(""); setInterest(interests[0]); setErrors({}); setSent(false);
  };

  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="bg-background px-3 py-8 sm:px-4 md:px-8 md:py-14">
      <div className="film-frame group relative isolate mx-auto flex max-w-[1520px] items-center overflow-hidden rounded-[1.25rem] bg-deep sm:rounded-[1.5rem] lg:min-h-[500px]">
        {/* Oversized (116% tall, shifted up 8%) so the scroll parallax never exposes the dark background */}
        <img
          src="/images/tarudhan-hero.webp"
          alt="Illustrative view of the green golf community at Tarudhan Valley, Manesar"
          loading="lazy"
          decoding="async"
          width={1728}
          height={1152}
          className="absolute -top-[8%] left-0 -z-20 h-[116%] w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-image-scrim" />
        <div className="absolute inset-0 -z-10 bg-deep/45" />
        {/* 
        <span className="absolute right-4 top-4 hidden rounded-full border border-primary-foreground/35 bg-deep/20 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-primary-foreground backdrop-blur-sm md:block md:right-6 md:top-6">A place to pause</span> */}

        <div className="grid w-full items-center gap-6 px-4 py-8 sm:gap-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-14">
          {/* ---------- Welcome copy ---------- */}
          <div className="min-w-0">
            <SectionLabel light>Enquire about Tarudhan Valley</SectionLabel>
            {/* SEO: keyword in the H2, slightly smaller clamp because the heading is longer. A real space sits between the lines. */}
            <h2
              id="enquiry-heading"
              className="serif-display mt-4 text-balance text-[clamp(2rem,1.2rem+3.6vw,4.25rem)] leading-[0.98] text-primary-foreground md:mt-5"
            >
              <span className="block">Live greener.</span>{" "}
              <span className="block">Play better at Tarudhan Valley.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-6 text-primary-foreground/85 md:mt-5 md:text-lg md:leading-7">
              Tell us what you&apos;re looking for, whether golf villas, Orchard Homes or studio apartments in Manesar, Gurugram. Our team will get in touch with availability, unit types and a convenient time to visit.
            </p>

            <a href="#gallery" aria-label="Explore the Tarudhan Valley gallery" className="mt-6 hidden items-center gap-3 text-sm font-medium text-primary-foreground lg:inline-flex">
              <span className="flex size-12 items-center justify-center rounded-full border border-primary-foreground/65 transition-colors hover:bg-primary-foreground hover:text-deep"><ArrowDownRight className="size-5" aria-hidden="true" /></span>
              Explore the gallery
            </a>
          </div>

          {/* ---------- Glass form ---------- */}
          <div className="w-full min-w-0 rounded-[1.25rem] border border-white/20 bg-black/45 p-4 text-primary-foreground shadow-[0_30px_70px_-24px_rgb(0_0_0/0.6)] backdrop-blur-xl sm:rounded-[1.5rem] sm:p-6 lg:ml-auto lg:max-w-[470px]">
            {sent ? (
              <div className="flex min-h-[280px] flex-col items-center justify-center px-2 text-center" role="status" aria-live="polite">
                <span className="flex size-14 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-7" aria-hidden="true" /></span>
                <h3 className="serif-display mt-5 text-3xl">Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}.</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-primary-foreground/80">Your enquiry is ready in WhatsApp. Press send there and we&apos;ll be in touch shortly.</p>
                <button type="button" onClick={reset} className="mt-5 min-h-11 text-xs font-medium uppercase tracking-[0.14em] text-lime underline-offset-4 hover:underline">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate aria-label="Tarudhan Valley enquiry form">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-lime">Enquire now</p>
                <h3 className="serif-display mt-1 text-2xl leading-tight sm:text-[1.7rem]">Request a quick call</h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor={`${uid}-name`} className={labelCls}>Full name</label>
                    <input id={`${uid}-name`} name="name" className={fieldCls} placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} />
                    {errors.name && <p id={`${uid}-name-err`} role="alert" className="mt-1 text-xs text-red-300">{errors.name}</p>}
                  </div>
                  <div className="min-w-0">
                    <label htmlFor={`${uid}-phone`} className={labelCls}>Mobile</label>
                    <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" className={fieldCls} placeholder="98765 43210" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} />
                    {errors.phone && <p id={`${uid}-phone-err`} role="alert" className="mt-1 text-xs text-red-300">{errors.phone}</p>}
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor={`${uid}-interest`} className={labelCls}>I&apos;m interested in</label>
                  <GlassSelect id={`${uid}-interest`} value={interest} options={interests} onChange={setInterest} />
                </div>

                <div className="mt-3">
                  <label htmlFor={`${uid}-note`} className={labelCls}>Message <span className="normal-case tracking-normal text-primary-foreground/45">(optional)</span></label>
                  <textarea id={`${uid}-note`} name="message" rows={2} className={`${fieldCls} h-auto resize-none py-3`} placeholder="Preferred time to call, questions…" value={note} onChange={(e) => setNote(e.target.value)} />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button type="submit" className="inline-flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-lime px-4 text-[15px] font-medium text-deep transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
                    <MessageCircle className="size-4 shrink-0" aria-hidden="true" /> Send enquiry
                  </button>
                  <a href={CONTACT.phoneTel} aria-label={`Call Tarudhan Valley on ${CONTACT.phoneDisplay}`} className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"><Phone className="size-4" aria-hidden="true" /></a>
                  <a href={whatsappLink("Hello, I'd like to know more about Tarudhan Valley.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with Tarudhan Valley on WhatsApp" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"><MessageCircle className="size-4" aria-hidden="true" /></a>
                </div>

                {/* Hidden on phones to keep the card short */}
                <ol className="mt-4 hidden grid-cols-3 gap-2 border-t border-white/15 pt-3.5 sm:grid">
                  {steps.map((s, i) => (
                    <li key={s} className="flex min-w-0 flex-col gap-1.5">
                      <span className="flex size-5 items-center justify-center rounded-full bg-lime/90 text-[11px] font-semibold text-deep">{i + 1}</span>
                      <span className="text-xs leading-4 text-primary-foreground/75">{s}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-3.5 flex items-start gap-2 text-[11px] leading-4 text-primary-foreground/55"><ShieldCheck className="mt-px size-3.5 shrink-0" aria-hidden="true" />Your details are used only to respond to this enquiry.</p>
              </form>
            )}
          </div>
        </div>
      </div>
      {/* <p className="mx-auto mt-3 max-w-[1520px] px-2 text-[12px] leading-5 text-muted-foreground md:px-4">Illustrative resort imagery. Photographs shown are visual concepts, not verified photographs of Tarudhan Valley.</p> */}
    </section>
  );
}