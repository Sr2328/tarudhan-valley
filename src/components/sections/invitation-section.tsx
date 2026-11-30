import { useLayoutEffect, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";
import tarudhanVillas from "../../assets/tarudhan-villas.webp";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* useLayoutEffect on the client (no first-paint flash), useEffect on the server (no SSR warning). */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function InvitationSection() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* Only animate when the visitor has not asked their OS for reduced motion.
         Otherwise everything simply stays visible, in place. */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* 1. Text reveal, plays once when the section scrolls into view */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: el, start: "top 70%", once: true },
          })
          .from("[data-label]", { opacity: 0, y: 16, duration: 0.7 })
          .from("[data-line]", { yPercent: 110, duration: 1.25, stagger: 0.14 }, "<0.1")
          .from("[data-copy]", { opacity: 0, y: 20, duration: 0.8 }, "-=0.75")
          .from("[data-card]", { opacity: 0, y: 56, duration: 1.05, ease: "power3.out" }, "-=0.95")
          .from("[data-card-item]", { opacity: 0, y: 14, duration: 0.6, stagger: 0.08 }, "-=0.65");

        /* 2. The villas FALL from the top of the section, behind the text, land on the bottom edge,
              settle with a small bounce, and then stay fixed in place. */
        const wrap = el.querySelector<HTMLElement>("[data-villas-fall]");
        if (wrap) {
          // distance from the top of the section down to the villas' resting spot
          const fallDistance = () => el.clientHeight - wrap.offsetHeight + 60;

          gsap.set("[data-glow]", { opacity: 0 });

          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } })
            .fromTo(
              wrap,
              { y: () => -fallDistance(), opacity: 0 },
              { y: 0, opacity: 1, duration: 1.35, ease: "power2.in", immediateRender: true, overwrite: "auto" },
              0.25,
            )
            .to(wrap, { opacity: 1, duration: 0.2 }, 0.25) // fade in quickly at the very start of the fall
            // landing: small rebound, then rest
            .to(wrap, { y: -14, duration: 0.22, ease: "power2.out" })
            .to(wrap, { y: 0, duration: 0.32, ease: "power2.in" })
            .to(wrap, { y: -4, duration: 0.12, ease: "power2.out" })
            .to(wrap, { y: 0, duration: 0.16, ease: "power2.in" })
            .to("[data-glow]", { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.3");
        }

        /* 3. Gentle scroll depth on the text layers only (the villas stay fixed once landed) */
        const scrub = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 };
        gsap.fromTo("[data-row='1']", { xPercent: 2.5 }, { xPercent: -2.5, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-row='2']", { xPercent: -2.5 }, { xPercent: 2.5, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-title]", { yPercent: 6 }, { yPercent: -4, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-card-wrap]", { yPercent: 10 }, { yPercent: -6, ease: "none", scrollTrigger: scrub });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="invitation"
      ref={root}
      className="relative isolate overflow-hidden bg-deep pt-20 text-primary-foreground md:pt-28 lg:pt-32"
    >
      {/* warm glow behind the villas, fades in after they land */}
      <div
        data-glow
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(197,242,79,0.26),transparent_62%)]"
      />

      {/* text sits ABOVE the villas, so they fall behind it */}
      <div className="relative z-10 mx-auto max-w-[1520px] px-5 sm:px-8 md:px-12 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.8fr)] lg:items-end lg:gap-12">
          {/* ---------- Name ---------- */}
          <div>
            <div data-label>
              <SectionLabel light>A place, at your own pace</SectionLabel>
            </div>

            <h2
              data-title
              className="serif-display mt-5 select-none font-semibold leading-[0.9] tracking-[-0.055em] text-[length:clamp(2.6rem,11.2vw,5.5rem)] md:text-[length:clamp(4rem,10vw,7.5rem)] lg:text-[length:clamp(4.25rem,7.2vw,9rem)]"
            >
              <span data-row="1" className="block overflow-hidden pb-[0.1em]"><span data-line className="block">Tarudhan Valley</span></span>
              <span data-row="2" className="block overflow-hidden pb-[0.1em] text-lime"><span data-line className="block">Golf Homes</span></span>
            </h2>

            <p data-copy className="mt-5 max-w-md text-[15px] leading-7 text-primary-foreground/75">
              Discover a finished community shaped around the greens, the golf, and the simple pleasure of a little more space.
            </p>
          </div>

          {/* ---------- Arrange a visit (solid card, no glass) ---------- */}
          <div data-card-wrap className="lg:ml-auto">
            <div data-card className="w-full max-w-md rounded-3xl bg-[#f4f1e8] p-6 text-deep sm:p-7 lg:ml-auto">
              <p data-card-item className="text-xs font-medium uppercase tracking-[0.16em] text-deep/60">Arrange a visit</p>
              <h3 data-card-item className="serif-display mt-2 text-[1.9rem] leading-[1.05] md:text-[2.1rem]">See it in person.</h3>
              <p data-card-item className="mt-3 text-[15px] leading-6 text-deep/70">
                Book a private site visit. We will walk you through the course, the residences and what is available today.
              </p>

              <div data-card-item>
                <Button asChild className="group mt-6 h-12 w-full rounded-full bg-deep px-6 text-[15px] font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep/90">
                  <a href="#location">
                    Arrange a site visit
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </Button>
              </div>

              <div data-card-item className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-deep/15 pt-4 text-[13px] font-medium uppercase tracking-[0.14em]">
                <a href={CONTACT.phoneTel} className="transition-colors hover:text-deep/60">Call {CONTACT.phoneDisplay}</a>
                <a href={whatsappLink("Hello, I'd like to arrange a site visit at Tarudhan Valley.")} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-deep/60">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Villas: fall into place, then stay flush on the bottom edge (no skew, scale or scrub = no gap) ---------- */}
      <div data-villas-fall className="relative z-0 -mb-px mt-8 md:mt-12 lg:mt-4">
        <img
          src={tarudhanVillas}
          alt="Tarudhan Valley villas"
          width={1902}
          height={332}
          loading="lazy"
          decoding="async"
          onLoad={() => ScrollTrigger.refresh()}
          /* Phones: enlarged and centred on the villas so they stay readable. Tablet: a little larger than the screen. Desktop: full width. */
          className="mx-0 -ml-[80%] block h-auto w-[260%] max-w-none sm:-ml-[30%] sm:w-[160%] lg:ml-0 lg:w-full lg:max-w-full"
        />
      </div>
    </section>
  );
}