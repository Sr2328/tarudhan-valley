import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Crown, Flag, Mail, MessageCircle, Phone, ShieldCheck, User, X } from "lucide-react";
import { whatsappLink } from "@/lib/contact";
import MembershipCard from "@/assets/membership-card.png";

/* ------------------------------------------------------------------ config */
const OFFER = {
  delayMs: 4000, // shows 4 seconds after the page loads
  slots: 50, // TODO: the number for "free for the first N buyers"
  storageKey: "tv-offer-seen", // once per browser session
};

const perks = [
  { icon: Flag, title: "Golf membership", text: "The nine-hole course" },
  { icon: Crown, title: "Club membership", text: "Clubhouse, spa & pool" },
] as const;

const styles = `
@keyframes op-float { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-8px) rotate(-1deg); } }
.op-float { animation: op-float 6s ease-in-out infinite; }
@keyframes op-shine { 0% { transform: translateX(-120%) skewX(-18deg); } 55%,100% { transform: translateX(300%) skewX(-18deg); } }
.op-shine { position:absolute; inset:0; overflow:hidden; border-radius:5%/8%; pointer-events:none; }
.op-shine::after { content:""; position:absolute; top:0; bottom:0; width:30%; background:linear-gradient(90deg,transparent,rgb(255 255 255 / .3),transparent); animation:op-shine 4.5s ease-in-out 1s infinite; }
.op-field { height:3rem; width:100%; border-radius:0.8rem; border:1px solid rgb(255 255 255 / .22); background:rgb(255 255 255 / .09); padding:0 0.9rem 0 2.6rem; font-size:14px; color:#fff; outline:none; transition:border-color .3s, background-color .3s; }
.op-field::placeholder { color:rgb(255 255 255 / .45); }
.op-field:focus { border-color:var(--lime); background:rgb(255 255 255 / .14); }
.op-field[aria-invalid="true"] { border-color:rgb(252 165 165); }
.op-scroll { scrollbar-width:thin; scrollbar-color:rgb(255 255 255 / .25) transparent; overscroll-behavior:contain; }
@media (prefers-reduced-motion: reduce) { .op-float { animation:none; transform:rotate(-2deg); } .op-shine::after { animation:none; } }
`;

export function OfferPopup() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);

  /* open once, 4 seconds after landing */
  useEffect(() => {
    try {
      if (sessionStorage.getItem(OFFER.storageKey)) return;
    } catch {
      /* storage blocked: just show it */
    }
    const t = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(OFFER.storageKey, "1");
      } catch {
        /* ignore */
      }
    }, OFFER.delayMs);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  /* Esc, scroll lock, focus */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const f = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(f);
    };
  }, [open, close]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid 10-digit number.";
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email or leave it blank.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const msg = [
      "Hi, please call me back about Tarudhan Valley and the free membership offer.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() && `Email: ${email.trim()}`,
    ].filter(Boolean).join("\n");

    window.open(whatsappLink(msg), "_blank", "noopener");
    setSent(true);
  };

  return (
    <>
      <style>{styles}</style>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[96] flex items-end justify-center sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby={`${uid}-title`}>
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={close}
            />

            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: 60, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 210, damping: 26 }}
              className="op-scroll relative grid max-h-[94svh] w-full max-w-[900px] overflow-y-auto rounded-t-[1.75rem] border border-white/20 bg-deep/70 text-primary-foreground shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)] backdrop-blur-2xl sm:rounded-[1.75rem] lg:grid-cols-[1.05fr_1fr]"
            >
              <button type="button" onClick={close} aria-label="Close offer" className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-white/20">
                <X className="size-4" />
              </button>

              {/* ---------- Offer side ---------- */}
              <div className="relative overflow-hidden px-5 pb-5 pt-7 sm:px-8 sm:pt-9 lg:py-10">
                <div className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-lime/25 blur-3xl" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-20 right-0 size-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />

                <div className="relative">
                  <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="inline-flex items-center gap-2 rounded-full border border-lime/50 bg-lime/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-lime">
                    <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" /> Limited-time offer
                  </motion.span>

                  <motion.h2 id={`${uid}-title`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="serif-display mt-4 pr-10 text-[clamp(1.8rem,1.2rem+2.4vw,2.8rem)] leading-[1.02] sm:pr-0">
                    Golf &amp; club membership, <span className="text-lime">free.</span>
                  </motion.h2>

                  <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-3 max-w-md text-sm leading-6 text-primary-foreground/80">
                    Enquire today and your membership is on us. Free for the first <strong className="font-semibold text-white">{OFFER.slots} buyers</strong> in this deal.
                  </motion.p>

                  {/* membership card: just the card, no container behind it */}
                  <motion.div
                    initial={{ opacity: 0, y: 24, rotate: -8 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.45, type: "spring", stiffness: 120, damping: 18 }}
                    className="mx-auto mt-5 w-[min(56%,200px)] lg:mx-0 lg:w-[220px]"
                  >
                    <div className={reduce ? "" : "op-float"}>
                      <div className="relative drop-shadow-[0_16px_24px_rgb(0_0_0/0.55)]">
                        <img src={MembershipCard} alt="Tarudhan Valley golf club membership card" width={760} height={453} loading="eager" decoding="async" draggable={false} className="block w-full" />
                        <span className="op-shine" aria-hidden="true" />
                      </div>
                    </div>
                  </motion.div>

                  {/* compact perks */}
                  <ul className="mt-5 grid grid-cols-2 gap-2">
                    {perks.map((p, i) => {
                      const Icon = p.icon;
                      return (
                        <motion.li key={p.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.08 }} className="flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-2.5 py-2 backdrop-blur-md">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lime text-deep"><Icon className="size-3.5" aria-hidden="true" /></span>
                          <span className="min-w-0 leading-tight">
                            <span className="block truncate text-[13px] font-medium">{p.title}</span>
                            <span className="block truncate text-[11px] text-primary-foreground/65">{p.text}</span>
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* ---------- Form side ---------- */}
              <div className="relative border-t border-white/15 bg-black/20 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:px-8 sm:pb-8 lg:border-l lg:border-t-0 lg:py-10">
                {sent ? (
                  <div className="flex min-h-[300px] flex-col items-center justify-center text-center" role="status" aria-live="polite">
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="flex size-14 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-7" aria-hidden="true" /></motion.span>
                    <h3 className="serif-display mt-5 text-3xl">Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""}.</h3>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-primary-foreground/80">Your request is ready in WhatsApp. Press send there and our team will call you back about your free membership.</p>
                    <button type="button" onClick={close} className="mt-6 inline-flex h-11 items-center rounded-full bg-lime px-6 text-sm font-medium text-deep">Continue exploring</button>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-lime">Quick call back</p>
                    <h3 className="serif-display mt-1.5 text-2xl leading-tight sm:text-3xl">Claim your membership</h3>
                    <p className="mt-2 text-sm leading-6 text-primary-foreground/75">Leave your details and our team will call you back to confirm your offer.</p>

                    <div className="mt-5 space-y-3.5">
                      <div>
                        <label htmlFor={`${uid}-name`} className="mb-1 block text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/70">Full name</label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/55" aria-hidden="true" />
                          <input ref={nameRef} id={`${uid}-name`} className="op-field" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} />
                        </div>
                        {errors.name && <p id={`${uid}-name-e`} className="mt-1 text-xs text-red-300">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor={`${uid}-phone`} className="mb-1 block text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/70">Phone number</label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/55" aria-hidden="true" />
                          <input id={`${uid}-phone`} type="tel" inputMode="tel" className="op-field" placeholder="+91 98765 43210" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-e` : undefined} />
                        </div>
                        {errors.phone && <p id={`${uid}-phone-e`} className="mt-1 text-xs text-red-300">{errors.phone}</p>}
                      </div>

                      <div>
                        <label htmlFor={`${uid}-email`} className="mb-1 block text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/70">Email <span className="normal-case tracking-normal text-primary-foreground/45">(optional)</span></label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-white/55" aria-hidden="true" />
                          <input id={`${uid}-email`} type="email" inputMode="email" className="op-field" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-e` : undefined} />
                        </div>
                        {errors.email && <p id={`${uid}-email-e`} className="mt-1 text-xs text-red-300">{errors.email}</p>}
                      </div>
                    </div>

                    <button type="submit" className="mt-5 inline-flex h-[3.1rem] w-full items-center justify-center gap-2 rounded-full bg-lime text-[15px] font-medium text-deep transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]">
                      <MessageCircle className="size-4" aria-hidden="true" /> Request call back
                    </button>
                    <button type="button" onClick={close} className="mt-2 inline-flex h-11 w-full items-center justify-center text-sm text-primary-foreground/65 transition-colors hover:text-white">Maybe later</button>

                    <p className="mt-3 flex items-start gap-2 text-[11px] leading-4 text-primary-foreground/55"><ShieldCheck className="mt-px size-3.5 shrink-0" aria-hidden="true" />Your details are used only to respond to this enquiry. Offer terms apply; please confirm eligibility with the developer.</p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}