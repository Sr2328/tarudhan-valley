import { useLayoutEffect, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { SectionLabel } from "./section-label";
import golferImg from "../../assets/GolferIMG.png";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* useLayoutEffect on the client (no first-paint flash), useEffect on the server (no SSR warning). */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The golfer picture.
 * TODO: replace width/height with the file's real pixel size.
 */
const GOLFER = { src: golferImg, width: 1902, height: 1153 };

/**
 * TWO MODES for the picture:
 *  false = "cut-out" (current file): golfer + his own small grass mound. A full-width grass band
 *          is drawn in code underneath, and the picture's side edges fade into it.
 *  true  = "wide asset": use this once you have a WIDE strip image (golfer + grass running
 *          edge to edge, see the prompt in the chat). The code grass band and edge fade turn off.
 */
const WIDE_ASSET = false;

/** SECTION HEIGHT KNOB (cut-out mode): smaller numbers = shorter section. min, fluid, max. */
const GOLFER_HEIGHT = "clamp(300px, 34vw, 540px)";

/** Grass band colours. Sample these from the grass in your golfer image (eyedropper) so the two blend. */
const GRASS = { light: "#6aa82a", mid: "#4a8a1c", dark: "#1f5214" };

/** Soft left/right fade so the picture's own grass melts into the band instead of ending in an edge. */
const EDGE_FADE =
  "[-webkit-mask-image:linear-gradient(to_right,transparent,black_24%,black_76%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_24%,black_76%,transparent)]";

/** Full-width curved grass band, drawn in code. Sits behind the golfer, flush with the bottom edge. */
function GroundBand() {
  return (
    <svg
      data-ground
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[clamp(80px,12vw,190px)] w-full"
    >
      <defs>
        <linearGradient id="invitation-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GRASS.light} />
          <stop offset="0.45" stopColor={GRASS.mid} />
          <stop offset="1" stopColor={GRASS.dark} />
        </linearGradient>
      </defs>
      <path d="M0 150 C 240 98, 480 64, 720 62 C 960 64, 1200 98, 1440 150 L1440 220 L0 220 Z" fill="url(#invitation-grass)" />
    </svg>
  );
}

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

        /* 2. The golfer rises into place, then the warm glow and the grass band fade in. */
        gsap.set("[data-glow], [data-ground]", { opacity: 0 });
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } })
          .fromTo(
            "[data-golfer]",
            { y: 70, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.3, ease: "power3.out", immediateRender: true, overwrite: "auto" },
            0.2,
          )
          .to("[data-ground]", { opacity: 1, duration: 1, ease: "power2.out" }, 0.2)
          .to("[data-glow]", { opacity: 1, duration: 1.4, ease: "power2.out" }, "-=0.6");

        /* 3. Gentle scroll depth on the text layers only (the golfer stays fixed once landed) */
        const scrub = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 };
        gsap.fromTo("[data-row='1'], [data-row='3']", { xPercent: 2 }, { xPercent: -2, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-row='2']", { xPercent: -2 }, { xPercent: 2, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-title]", { yPercent: 5 }, { yPercent: -3, ease: "none", scrollTrigger: scrub });
        gsap.fromTo("[data-card-wrap]", { yPercent: 6 }, { yPercent: -4, ease: "none", scrollTrigger: scrub });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="invitation"
      ref={root}
      aria-labelledby="invitation-heading"
      /* lg+: text layer and golfer share ONE grid cell, so the text sits on top of the picture. */
      className="relative isolate overflow-hidden bg-deep text-primary-foreground lg:grid"
    >
      {/* warm glow behind the golfer, fades in after he lands */}
      <div
        data-glow
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[75%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(197,242,79,0.26),transparent_62%)]"
      />

      {/* full-width grass (cut-out mode only). Comes BEFORE the golfer in the markup, so he paints on top. */}
      {!WIDE_ASSET && <GroundBand />}

      {/* ---------- Text layer: heading + subheading on the left, visit card on the right ---------- */}
      <div className="relative z-10 w-full lg:col-start-1 lg:row-start-1">
        <div className="mx-auto h-full max-w-[1520px] px-5 pb-6 pt-14 sm:px-8 md:px-12 md:pb-8 md:pt-20 lg:px-16 lg:pb-0 lg:pt-20">
          <div className="grid gap-6 lg:h-full lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)_minmax(0,1.05fr)] lg:gap-8">
            {/* ---------- Left: label, name, subheading ---------- */}
            <div className="min-w-0 lg:self-start">
              <div data-label>
                <SectionLabel light>Visit Tarudhan Valley</SectionLabel>
              </div>

              <h2
                id="invitation-heading"
                data-title
                className="serif-display mt-4 select-none font-semibold leading-[0.9] tracking-[-0.055em] text-[length:clamp(2.6rem,12vw,4.75rem)] md:text-[length:clamp(3.5rem,8vw,6rem)] lg:text-[length:clamp(3.25rem,5.8vw,7.25rem)]"
              >
                <span data-row="1" className="block overflow-hidden pb-[0.1em]"><span data-line className="block">Tarudhan</span></span>{" "}
                <span data-row="2" className="block overflow-hidden pb-[0.1em]"><span data-line className="block">Valley</span></span>{" "}
                <span data-row="3" className="block overflow-hidden pb-[0.1em] text-lime"><span data-line className="block">Golf Homes</span></span>
              </h2>

              {/* narrower on desktop so it stays on the dark side, clear of the golfer's grass */}
              <p data-copy className="mt-4 max-w-sm text-[15px] leading-7 text-primary-foreground/75 lg:max-w-[22rem]">
                Discover a finished golf community in Manesar, Gurugram, shaped around the greens, the villas and the simple pleasure of a little more space.
              </p>
            </div>

            {/* ---------- Right: arrange a visit (solid card, no glass), sits just above the grass ---------- */}
            <div data-card-wrap className="min-w-0 lg:col-start-3 lg:self-end lg:pb-[clamp(1.5rem,5vw,4.5rem)]">
              <div data-card className="w-full max-w-md rounded-3xl bg-[#f4f1e8] p-6 text-deep sm:p-7 lg:ml-auto lg:max-w-[26rem]">
                <p data-card-item className="text-xs font-medium uppercase tracking-[0.16em] text-deep/60">Arrange a visit</p>
                <h3 data-card-item className="serif-display mt-2 text-[1.9rem] leading-[1.05] md:text-[2.1rem]">See it in person.</h3>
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
          </div>
        </div>
      </div>

      {/* ---------- Golfer. flex + justify-center centres the picture even when it is wider than the screen. ---------- */}
      <div
        data-golfer
        className="relative z-0 -mb-px mt-2 flex w-full justify-center overflow-hidden md:mt-4 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:self-end"
        style={WIDE_ASSET ? undefined : { height: GOLFER_HEIGHT }}
      >
        <img
          src={GOLFER.src}
          alt="Illustrative view of a golfer taking a tee shot on the golf course at Tarudhan Valley, Manesar"
          width={GOLFER.width}
          height={GOLFER.height}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => ScrollTrigger.refresh()}
          className={
            WIDE_ASSET
              ? "block h-auto w-full min-w-[900px] max-w-none shrink-0 select-none"
              : `block h-full w-auto max-w-none shrink-0 select-none object-contain object-bottom ${EDGE_FADE}`
          }
        />
      </div>
    </section>
  );
}