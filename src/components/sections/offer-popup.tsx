import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CreditCard, MessageCircle, Phone, User, X } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

/* ------------------------------------------------------------------ config */
const OFFER = {
  delayMs: 4000,
  slots: 50, // TODO: confirm the "first N buyers" number
  storageKey: "tv-offer-seen", // once per browser session
};

const styles = `
.op-field { height:3rem; width:100%; border-radius:9999px; border:1px solid rgb(255 255 255 / .3); background:rgb(0 0 0 / .35); padding:0 1rem 0 2.75rem; font-size:16px; color:#fff; outline:none; backdrop-filter:blur(8px); transition:border-color .3s; }
.op-field::placeholder { color:rgb(255 255 255 / .6); }
.op-field:focus { border-color:var(--lime); }
.op-field[aria-invalid="true"] { border-color:rgb(252 165 165); }
`;

export function OfferPopup() {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<{ field: "name" | "phone"; text: string } | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // on phones, don't pop the keyboard over the offer
    const f = window.setTimeout(() => {
      const target = window.matchMedia("(pointer: fine)").matches ? nameRef.current : closeRef.current;
      target?.focus({ preventScroll: true });
    }, 500);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(f);
    };
  }, [open, close]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError({ field: "name", text: "Please enter your name." });
    if (phone.replace(/\D/g, "").length < 10) return setError({ field: "phone", text: "Enter a valid 10-digit number." });
    setError(null);
    const msg = `Hi, please call me back about Tarudhan Valley and the free membership offer.\nName: ${name.trim()}\nPhone: ${phone.trim()}`;
    window.open(whatsappLink(msg), "_blank", "noopener");
    setSent(true);
  };

  return (
    <>
      <style>{styles}</style>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[96] flex items-end justify-center sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby={`${uid}-title`}>
            <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />

            <motion.div
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 32 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative isolate flex max-h-[94svh] w-full max-w-[390px] flex-col overflow-hidden rounded-t-[1.75rem] border border-white/15 bg-deep text-white shadow-2xl sm:rounded-[1.75rem]"
            >
              <button ref={closeRef} type="button" onClick={close} aria-label="Close offer" className="absolute right-3 top-3 z-10 flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/35 backdrop-blur-md hover:bg-black/55">
                <X className="size-4" aria-hidden="true" />
              </button>

              <div data-lenis-prevent className="overflow-y-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-14 sm:px-6 sm:pb-6">
                {sent ? (
                  <div className="py-8 text-center" role="status">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-lime text-deep"><Check className="size-7" aria-hidden="true" /></span>
                    <h2 id={`${uid}-title`} className="serif-display mt-4 text-3xl">Thank you, {name.trim().split(" ")[0]}.</h2>
                    <p className="mt-2 text-sm leading-6 text-white/80">Press send in WhatsApp and our team will call you back.</p>
                    <button type="button" onClick={close} className="mt-5 h-11 rounded-full bg-lime px-6 text-sm font-medium text-deep">Continue exploring</button>
                  </div>
                ) : (
                  <>
                    <h2 id={`${uid}-title`} className="serif-display text-[clamp(1.9rem,8vw,2.4rem)] leading-[1.05]">Claim your membership</h2>
                    <p className="mt-2 text-sm text-white/80">Leave your number and we’ll call you back.</p>

                    <form onSubmit={submit} noValidate className="mt-4 space-y-2.5">
                      <div className="relative">
                        <User className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-white/70" aria-hidden="true" />
                        <input ref={nameRef} className="op-field" aria-label="Your name" placeholder="Your name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error?.field === "name"} />
                      </div>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-4 top-1/2 z-10 size-4 -translate-y-1/2 text-white/70" aria-hidden="true" />
                        <input className="op-field" type="tel" inputMode="tel" aria-label="Phone number" placeholder="Phone number" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error?.field === "phone"} />
                      </div>
                      {error && <p className="px-2 text-xs text-red-300" role="alert">{error.text}</p>}
                      <button type="submit" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lime text-[15px] font-medium text-deep active:scale-[0.98]">
                        <MessageCircle className="size-4" aria-hidden="true" /> Request call back
                      </button>
                    </form>

                    {/* membership message */}
                    <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-lime text-deep">
                        <CreditCard className="size-5" aria-hidden="true" />
                      </span>
                      <p className="text-[13px] leading-5 text-white/85">
                        <strong className="block font-semibold text-white">Golf &amp; club membership free</strong>
                        For the first {OFFER.slots} buyers. Terms apply.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}