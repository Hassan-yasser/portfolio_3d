import { SplitText } from "gsap-trial/SplitText";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoother } from "../Navbar";

/**
 * Cinematic intro that fires the moment the user steps "into" the portfolio.
 *
 * IMPORTANT: We never apply `transform`, `filter`, or `will-change` on the
 * <main> element. Doing so would establish a containing block for the
 * descendant `position: fixed` elements (#smooth-wrapper, .header,
 * .icons-section, etc.), breaking ScrollSmoother and causing the page
 * layout to collapse.
 *
 * Every animated element is fully visible by default in CSS. We use
 * `gsap.from(...)` so that, if GSAP fails for any reason, elements remain
 * at their natural state and the page is never blank.
 */
export function initialFX() {
  try {
    document.body.style.overflowY = "auto";

    const mainEl = document.getElementsByTagName("main")[0] as
      | HTMLElement
      | undefined;
    if (mainEl) {
      mainEl.style.opacity = "1";
      mainEl.style.visibility = "visible";
    }

    if (smoother) {
      try { smoother.paused(false); } catch { /* noop */ }
    }

    // Force ScrollSmoother to recompute its size now that the loader is
    // unmounting and the page is being revealed.
    try {
      ScrollSmoother.refresh(true);
      ScrollTrigger.refresh(true);
    } catch { /* noop */ }

    // Subtle body color settle (safe — body has no fixed descendants).
    gsap.to("body", { backgroundColor: "#05060a", duration: 0.6, delay: 0.2 });

    // Hero name (chars) — only if SplitText is available
    try {
      const targets = document.querySelectorAll(
        ".landing-name__first, .landing-name__last"
      );
      if (targets.length > 0) {
        const nameSplit = new SplitText(targets, {
          type: "chars,lines",
          linesClass: "split-line",
        });
        gsap.from(nameSplit.chars, {
          yPercent: 110,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.04,
          delay: 0.2,
          clearProps: "filter,transform",
        });
      }
    } catch {
      /* SplitText is non-critical */
    }

    gsap.from([".landing-greeting", ".landing-role", ".landing-blurb"], {
      y: 30,
      opacity: 0,
      filter: "blur(4px)",
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.6,
      clearProps: "filter,transform,opacity",
    });

    gsap.from(".landing-tagline__line", {
      y: 60,
      opacity: 0,
      filter: "blur(6px)",
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.9,
      clearProps: "filter,transform,opacity",
    });

    gsap.from(".landing-cta", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1.3,
      clearProps: "transform,opacity",
    });

    gsap.from([".header", ".icons-section", ".nav-fade", ".landing-scroll"], {
      opacity: 0,
      y: -10,
      duration: 1,
      ease: "power2.out",
      delay: 0.2,
      stagger: 0.05,
      clearProps: "transform,opacity",
    });
  } catch (err) {
    // Never let the entrance animation block the page from showing.
    // eslint-disable-next-line no-console
    console.warn("initialFX failed gracefully:", err);
  }
}
