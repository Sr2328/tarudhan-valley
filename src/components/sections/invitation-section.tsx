import { useLayoutEffect, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";
/* Wide picture (tablet + desktop) */
import golferImg from "../../assets/GolferIMG.png";
/* Portrait picture (phones). TODO: change the extension if your file is .webp / .jpg */
import golferMobile from "../../assets/golferMobile.png";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* useLayoutEffect on the client (no first-paint flash), useEffect on the server (no SSR warning). */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The wide background picture: 2400 x 1000 px (golfer in the middle, grass along the bottom).
 * If your file's real size differs, change width/height here AND the xl:aspect-[...] on the <section>.
 */
const BG = { src: golferImg, width: 2400, height: 1000 };

/** The phone picture: 1080 x 1920 px (9:16 portrait). Shown below 640px wide only. */
const BG_MOBILE = { src: golferMobile, width: 1080, height: 1920 };

/*
 * LAYOUT (the picture is the background at every size)
 *  xl (1280px+): section keeps the wide picture's 2.4 : 1 shape. Text sits top-left and the card
 *                bottom-right, placed with percentages, so they stay in the same spot at any width.
 *  640px - 1279px: section grows to fit the content (min height below), wide picture behind it.
 *  phones (< 640px): section is tall (1040px) and shows the portrait picture. Text sits in the empty
 *                top zone, the card on the grass at the bottom, the golfer in the middle band.
 *
 * Knobs:
 *   xl text position      xl:left-[3.2%]  xl:top-[12.5%]
 *   xl card position      xl:right-[2.6%] xl:bottom-[19.5%]
 *   phone section height  min-h-[1040px]   (taller = more room for the golfer between text and card)
 *   phone golfer shift    object-[50%_100%] (bigger % = golfer moves left, smaller % = moves right)
 *   tablet golfer shift   sm:object-[44%_100%]
 */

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
        /* 1. Text + card reveal, plays once when the section scrolls into view */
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

        /* 2. The background picture settles in: a slow zoom-out while it fades up. */
        gsap.fromTo(
          "[data-bg]",
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } },
        );

        /* 3. Gentle scroll depth on the text and card. */
        const scrub = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 };
        gsap.fromTo("[data-title]", { yPercent: 4 }, { yPercent: -3, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-card-wrap]", { yPercent: 4 }, { yPercent: -3, ease: "none", scrollTrigger: scrub });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="invitation"
      ref={root}
      aria-labelledby="invitation-heading"
      className="relative isolate flex min-h-[1040px] flex-col justify-between gap-10 overflow-hidden bg-deep text-primary-foreground sm:min-h-[660px] md:min-h-[620px] xl:block xl:aspect-[2400/1000] xl:min-h-[560px]"
    >
      {/* ---------- Background picture: fills the whole section at every size ---------- */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-deep">
        <picture>
          {/* phones only: the portrait picture. Tablets and desktop keep the wide one. */}
          <source media="(max-width: 639px)" srcSet={BG_MOBILE.src} width={BG_MOBILE.width} height={BG_MOBILE.height} />
          <img
            data-bg
            src={BG.src}
            alt="Illustrative view of a golfer in follow-through on the tee at the golf course of Tarudhan Valley, Manesar, Gurugram"
            width={BG.width}
            height={BG.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={() => ScrollTrigger.refresh()}
            /* anchored to the bottom so the grass is always visible */
            className="absolute inset-0 size-full select-none object-cover object-[50%_100%] sm:object-[44%_100%] xl:object-[50%_100%]"
          />
        </picture>
        {/* softens the top edge (and hides any generator artefacts there) and blends it into the section colour */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[22%] bg-gradient-to-b from-deep/85 via-deep/25 to-transparent sm:h-[28%]" />
        {/* darkness behind the heading and paragraph so they stay readable (tablet and desktop; the phone picture already has an empty dark top) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/55 via-black/20 to-transparent sm:block xl:from-black/40 xl:via-black/5" />
        {/* a little darkness at the bottom of small screens so the card edge reads cleanly */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-black/30 to-transparent xl:hidden" />
      </div>

      {/* ---------- Text: top-left ---------- */}
      <div className="relative z-10 min-w-0 px-5 pt-14 sm:px-8 md:px-12 md:pt-20 xl:absolute xl:left-[3.2%] xl:top-[12.5%] xl:p-0">
        <div data-label>
          <SectionLabel light>Visit Tarudhan Valley</SectionLabel>
        </div>

        <h2
          id="invitation-heading"
          data-title
          className="serif-display mt-4 select-none font-semibold leading-[0.9] tracking-[-0.055em] text-[length:clamp(2.6rem,12vw,4.75rem)] md:text-[length:clamp(3.5rem,8vw,6rem)] xl:text-[length:clamp(3.25rem,5.2vw,7.5rem)]"
        >
          <span className="block overflow-hidden pb-[0.1em]"><span data-line className="block">Tarudhan</span></span>{" "}
          <span className="block overflow-hidden pb-[0.1em]"><span data-line className="block">Valley</span></span>{" "}
          <span className="block overflow-hidden pb-[0.1em] text-lime"><span data-line className="block">Golf Homes</span></span>
        </h2>

        <p data-copy className="mt-4 max-w-sm text-[15px] leading-7 text-primary-foreground/85 xl:mt-5 xl:max-w-[clamp(18rem,23vw,29rem)] xl:text-[clamp(15px,0.95vw,18px)] xl:leading-[1.65]">
          Discover a finished golf community in Manesar, Gurugram, shaped around the greens, the villas and the simple pleasure of a little more space.
        </p>
      </div>

      {/* ---------- Arrange a visit card: bottom-right ---------- */}
      <div
        data-card-wrap
        className="relative z-10 flex min-w-0 px-5 pb-6 sm:px-8 md:justify-end md:px-12 md:pb-10 xl:absolute xl:bottom-[19.5%] xl:right-[2.6%] xl:block xl:w-[clamp(21rem,26vw,32rem)] xl:p-0"
      >
        <div data-card className="w-full max-w-md rounded-3xl bg-[#f4f1e8] p-6 text-deep shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] sm:p-7 xl:max-w-none xl:p-[clamp(1.5rem,1.7vw,2.25rem)]">
          <p data-card-item className="text-xs font-medium uppercase tracking-[0.16em] text-deep/60">Arrange a visit</p>
          <h3 data-card-item className="serif-display mt-2 text-[1.9rem] leading-[1.05] md:text-[2.1rem] xl:text-[clamp(1.9rem,2vw,2.6rem)]">See it in person.</h3>
          <p data-card-item className="mt-3 text-[15px] leading-6 text-deep/70">
            Book a private site visit to Tarudhan Valley. We will walk you through the course, the residences and what is available today.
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
            <a
              href={whatsappLink("Hello, I'd like to arrange a site visit at Tarudhan Valley.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us to arrange a Tarudhan Valley site visit"
              className="transition-colors hover:text-deep/60"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}