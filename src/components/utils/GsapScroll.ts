import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven section animations. Called once on mount.
 * Keeps animations subtle so the page never feels janky.
 */
export function setSectionTimelines() {
  // Career: reveal timeline line + boxes as section enters
  if (document.querySelector(".career-section")) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".career-section",
        start: "top 65%",
        end: "bottom center",
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    tl.fromTo(
      ".career-timeline",
      { maxHeight: "0%" },
      { maxHeight: "100%", duration: 0.6 },
      0
    )
      .fromTo(
        ".career-info-box",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.6 },
        0
      );
  }

  // Services: stagger entrance
  if (document.querySelector(".services-grid")) {
    gsap.fromTo(
      ".service-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }

  // About: subtle fade-up
  if (document.querySelector(".about-section")) {
    gsap.fromTo(
      ".about-headline, .about-para",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }

  // Contact: cinematic in
  if (document.querySelector(".contact-section")) {
    gsap.fromTo(
      ".contact-headline > *",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 70%",
        },
      }
    );
    gsap.fromTo(
      ".contact-card",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 80%",
        },
      }
    );
  }
}
