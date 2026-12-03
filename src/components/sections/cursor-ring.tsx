import { useEffect, useRef } from "react";
import gsap from "gsap";

/* Tune the cursor here */
const SIZE = 30; // resting diameter (px)
const HOVER_SIZE = 56; // over links, cards and images
const FOLLOW = 0.18; // 0 to 1, higher follows faster
const PULL = 0.25; // how far a magnetic button moves towards the pointer
const PADDING = 6; // space around a button when the cursor wraps it

/** The cursor wraps these and pulls them. Add `data-magnetic` to any other small button. */
const MAGNETIC = "[data-magnetic], .nav-cta, .nav-burger, .loc-btn, .loc-dir";
/** The cursor only grows over these. */
const HOVERABLE = "a, button, summary, [role='button'], .home-card, .gallery-tile, .amenity-row";
const TEXT_FIELD = "input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea";

const styles = `
.fluid-cursor {
  position: fixed; top: 0; left: 0; z-index: 9999;
  display: none; pointer-events: none;
  width: ${SIZE}px; height: ${SIZE}px;
  border-radius: 999px;
  background: #fff;
  mix-blend-mode: exclusion;
  opacity: 0;
  transition: opacity 0.25s ease;
  will-change: transform, width, height;
}
.fluid-cursor.is-visible { opacity: 1; }
/* Mouse and trackpad only: never shown on phones or tablets */
@media (hover: hover) and (pointer: fine) {
  .fluid-cursor { display: block; }
}
@media (prefers-reduced-motion: reduce) {
  .fluid-cursor { display: none; }
}
`;

/** Fluid cursor: stretches with speed, wraps magnetic buttons and inverts whatever is under it. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const size = { w: SIZE, h: SIZE, r: SIZE / 2 };
    let started = false;
    let hovering = false;
    let typing = false;
    let magnet: HTMLElement | null = null;
    let magnetRadius = 0;
    const offsets = new Map<HTMLElement, { x: number; y: number }>();

    const offsetOf = (node: HTMLElement) => {
      let o = offsets.get(node);
      if (!o) offsets.set(node, (o = { x: 0, y: 0 }));
      return o;
    };

    // Uses the CSS `translate` property so it never overwrites the element's own transform.
    const moveMagnet = (node: HTMLElement, x: number, y: number, release = false) => {
      const o = offsetOf(node);
      gsap.to(o, {
        x,
        y,
        duration: release ? 0.8 : 0.3,
        ease: release ? "elastic.out(1, 0.4)" : "power3.out",
        overwrite: true,
        onUpdate: () => {
          node.style.translate = `${o.x}px ${o.y}px`;
        },
        onComplete: () => {
          if (release) node.style.translate = "";
        },
      });
    };

    const setMagnet = (next: HTMLElement | null) => {
      if (next === magnet) return;
      if (magnet) moveMagnet(magnet, 0, 0, true);
      magnet = next;
      if (next) magnetRadius = parseFloat(getComputedStyle(next).borderTopLeftRadius) || 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!started) {
        started = true;
        pos.x = mouse.x;
        pos.y = mouse.y;
      }
      // The map (iframe) swallows pointer events, so the cursor hides over it.
      el.classList.toggle("is-visible", !(e.target instanceof HTMLIFrameElement));

      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const o = offsetOf(magnet);
        const cx = rect.left + rect.width / 2 - o.x;
        const cy = rect.top + rect.height / 2 - o.y;
        moveMagnet(magnet, (mouse.x - cx) * PULL, (mouse.y - cy) * PULL);
      }
    };

    // Event delegation: also works for sections and menus that mount later.
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !(e.target instanceof Element)) return;
      if (e.target instanceof HTMLIFrameElement) el.classList.remove("is-visible");
      setMagnet(e.target.closest<HTMLElement>(MAGNETIC));
      typing = Boolean(e.target.closest(TEXT_FIELD));
      hovering = Boolean(e.target.closest(HOVERABLE));
    };

    const hide = () => {
      el.classList.remove("is-visible");
      setMagnet(null);
    };

    const tick = () => {
      if (!started) return;
      const ratio = gsap.ticker.deltaRatio();
      const follow = 1 - Math.pow(1 - FOLLOW, ratio);
      const morph = 1 - Math.pow(1 - 0.22, ratio);

      let tx = mouse.x;
      let ty = mouse.y;
      let tw = typing ? 4 : hovering ? HOVER_SIZE : SIZE;
      let th = typing ? 28 : hovering ? HOVER_SIZE : SIZE;
      let tr = Math.min(tw, th) / 2;

      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        // Release if the button was removed or the page scrolled it away from the pointer.
        const away =
          !magnet.isConnected ||
          rect.width === 0 ||
          mouse.x < rect.left - 20 ||
          mouse.x > rect.right + 20 ||
          mouse.y < rect.top - 20 ||
          mouse.y > rect.bottom + 20;
        if (away) {
          setMagnet(null);
          hovering = false;
        } else {
          tx = rect.left + rect.width / 2;
          ty = rect.top + rect.height / 2;
          tw = rect.width + PADDING * 2;
          th = rect.height + PADDING * 2;
          tr = Math.min(magnetRadius + PADDING, th / 2);
        }
      }

      const dx = (tx - pos.x) * follow;
      const dy = (ty - pos.y) * follow;
      pos.x += dx;
      pos.y += dy;
      size.w += (tw - size.w) * morph;
      size.h += (th - size.h) * morph;
      size.r += (tr - size.r) * morph;

      // Liquid stretch in the direction of travel
      const stretch = magnet || typing ? 0 : Math.min(Math.hypot(dx, dy) * 0.02, 0.6);
      const angle = stretch > 0.01 ? Math.atan2(dy, dx) : 0;

      el.style.width = `${size.w}px`;
      el.style.height = `${size.h}px`;
      el.style.borderRadius = `${size.r}px`;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.5})`;
    };

    gsap.ticker.add(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      offsets.forEach((o, node) => {
        gsap.killTweensOf(o);
        node.style.translate = "";
      });
    };
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div ref={ref} className="fluid-cursor" aria-hidden="true" />
    </>
  );
}