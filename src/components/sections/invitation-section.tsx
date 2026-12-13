import { useLayoutEffect, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";
/* Wide picture (tablet + desktop) */
import golferImg from "../../assets/GolferIMG.png";
/* Portrait picture (phones): 1080 x 1620 (2:3), golfer between 30% and 75% of the height */
import golferMobile from "../../assets/golferMobile.png";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/*
 * LAYOUT
 *  phones: a 2:3 picture is the full background; title on the sky, compact card on the grass.
 *  tablets: stacked. Text, picture, then the card overlapping its bottom.
 *  1280px and up: the wide picture is the background; text and card are placed over it.
 *
 * Knobs: phone section shape   max-md:aspect-[2/3]     tablet picture shape  md:aspect-[16/10]
 *        card overlap         none on phones, md:-mt-20
 */
export function InvitationSection() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: el, start: "top 70%", once: true } })
          .from("[data-label]", { opacity: 0, y: 16, duration: 0.7 })
          .from("[data-line]", { yPercent: 110, duration: 1.25, stagger: 0.14 }, "<0.1")
          .from("[data-copy]", { opacity: 0, y: 20, duration: 0.8 }, "-=0.75");

        /* the card has its own trigger, because on phones it is far below the heading */
        gsap.from("[data-card]", { opacity: 0, y: 40, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "[data-card]", start: "top 92%", once: true } });

        gsap.fromTo(
          "[data-bg]",
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: "[data-bg-box]", start: "top 85%", once: true } },
        );
      });

      mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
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
      className="relative isolate max-md:flex max-md:aspect-[2/3] max-md:flex-col max-md:justify-between overflow-hidden bg-deep text-primary-foreground xl:aspect-[2400/1000] xl:min-h-[560px]"
    >
      {/* ---------- Text ---------- */}
      <div className="relative z-10 min-w-0 px-5 pt-8 text-center md:px-12 md:text-left md:pt-20 xl:absolute xl:left-[3.2%] xl:top-[12.5%] xl:p-0">
        <div data-label className="flex justify-center md:justify-start">
          <SectionLabel light>Visit Tarudhan Valley</SectionLabel>
        </div>

        <h2
          id="invitation-heading"
          data-title
          className="serif-display mt-3 font-semibold leading-[0.9] tracking-[-0.055em] text-[length:clamp(2.3rem,11vw,3.75rem)] md:mt-4 md:text-[length:clamp(3.5rem,8vw,6rem)] xl:text-[length:clamp(3.25rem,5.2vw,7.5rem)]"
        >
          <span className="inline-block overflow-hidden pb-[0.1em] align-top md:block"><span data-line className="block">Tarudhan</span></span>{" "}
          <span className="inline-block overflow-hidden pb-[0.1em] align-top md:block"><span data-line className="block">Valley</span></span>{" "}
          <span className="block overflow-hidden pb-[0.1em] text-lime"><span data-line className="block">Golf Homes</span></span>
        </h2>

        <p data-copy className="max-md:hidden mx-auto mt-2 max-w-[21rem] text-balance md:mx-0 text-[14px] leading-[22px] text-primary-foreground/85 md:mt-4 md:max-w-md md:text-[15px] md:leading-7 xl:mt-5 xl:max-w-[clamp(18rem,23vw,29rem)] xl:text-[clamp(15px,0.95vw,18px)] xl:leading-[1.65]">
          Discover a finished golf community in Manesar, Gurugram, shaped around the greens, the villas and the simple pleasure of a little more space.
        </p>
      </div>

      {/* ---------- Picture: its own box below 1280px, full background above ---------- */}
      <div data-bg-box className="relative w-full overflow-hidden max-md:absolute max-md:inset-0 max-md:-z-10 md:aspect-[16/10] xl:absolute xl:inset-0 xl:-z-10 xl:aspect-auto">
        <picture>
          <source media="(max-width: 767px)" srcSet={golferMobile} />
          <img
            data-bg
            src={golferImg}
            alt="Illustrative view of a golfer on the tee at the golf course of Tarudhan Valley, Manesar, Gurugram"
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={() => ScrollTrigger.refresh()}
            className="absolute inset-0 size-full select-none object-cover object-bottom"
          />
        </picture>
        {/* blends the picture into the green above it */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[35%] bg-gradient-to-b from-deep/85 to-transparent md:h-[22%] md:from-deep xl:h-[28%] xl:from-deep/85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/40 via-black/5 to-transparent xl:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-deep/70 to-transparent md:h-[30%] md:from-deep/80 xl:hidden" />
      </div>

      {/* ---------- Visit card ---------- */}
      <div
        data-card-wrap
        className="relative z-10 flex min-w-0 justify-center px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:-mt-20 md:pt-0 md:justify-end md:px-12 md:pb-10 xl:absolute xl:bottom-[19.5%] xl:right-[2.6%] xl:mt-0 xl:block xl:w-[clamp(21rem,26vw,32rem)] xl:p-0"
      >
        <div data-card className="w-full max-w-md rounded-3xl bg-[#f4f1e8] p-3 text-center text-deep md:text-left shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] md:p-7 xl:max-w-none xl:p-[clamp(1.5rem,1.7vw,2.25rem)]">
          <p className="max-md:hidden text-[11px] font-medium uppercase tracking-[0.16em] text-deep/60 md:text-xs">Arrange a visit</p>
          <h3 className="max-md:hidden serif-display mt-1.5 text-[1.6rem] leading-[1.05] md:mt-2 md:text-[2.1rem] xl:text-[clamp(1.9rem,2vw,2.6rem)]">See it in person.</h3>
          <p className="max-md:hidden mt-2 text-[13px] leading-5 text-deep/70 md:mt-3 md:text-[15px] md:leading-6">
            Book a private site visit to Tarudhan Valley. We will walk you through the course, the residences and what is available today.
          </p>

          <Button asChild className="group h-12 md:mt-4 w-full rounded-full bg-deep px-6 text-[15px] font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep/90 md:mt-6">
            <a href="#location">
              Arrange a site visit
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </Button>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-8 border-t border-deep/15 pt-1 text-xs font-medium uppercase tracking-[0.08em] md:mt-5 md:justify-between md:gap-x-6 md:pt-2 md:text-[13px] md:tracking-[0.14em]">
            <a href={CONTACT.phoneTel} className="inline-flex min-h-11 items-center transition-colors hover:text-deep/60">Call {CONTACT.phoneDisplay}</a>
            <a
              href={whatsappLink("Hello, I'd like to arrange a site visit at Tarudhan Valley.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp us to arrange a Tarudhan Valley site visit"
              className="inline-flex min-h-11 items-center transition-colors hover:text-deep/60"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}