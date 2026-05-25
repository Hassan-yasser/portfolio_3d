import "./styles/Work.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowUpRight } from "react-icons/fi";
import { useRef } from "react";
import { projects } from "../data/content";
import ProjectPreview from "./ui/ProjectPreview";
import ProjectImage from "./ui/ProjectImage";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const flexRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !flexRef.current) return;
      if (window.innerWidth <= 1024) return; // mobile/tablet uses native vertical layout

      const ctx = gsap.context(() => {
        const flex = flexRef.current!;
        const section = sectionRef.current!;

        // Total horizontal distance we need to translate to reveal every card.
        const compute = () => {
          const containerWidth = section.querySelector(".work-container")!.clientWidth;
          return Math.max(0, flex.scrollWidth - containerWidth);
        };

        const tween = gsap.to(flex, {
          x: () => -compute(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${compute()}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            id: "work",
          },
        });

        const onResize = () => {
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize);

        return () => {
          window.removeEventListener("resize", onResize);
          tween.kill();
        };
      }, sectionRef);

      return () => ctx.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <header className="work-head">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-title title">
            Recent <span className="accent">Projects</span>
          </h2>
        </header>

        <div className="work-viewport">
          <div className="work-flex" ref={flexRef}>
            {projects.map((p, i) => (
              <article className="work-box" key={p.id}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-image-link"
                  data-cursor="disable"
                  aria-label={`Visit ${p.title}`}
                >
                  <ProjectImage
                    url={p.link}
                    alt={`${p.title} — live website preview`}
                    fallback={
                      <ProjectPreview
                        title={p.title}
                        category={p.category}
                        index={p.index}
                        seed={i + 1}
                      />
                    }
                  />
                  <div className="work-image-cta">
                    <span>Live Preview</span>
                    <FiArrowUpRight />
                  </div>
                </a>

                <div className="work-info">
                  <div className="work-title">
                    <span className="work-index">{p.index}</span>
                    <div className="work-meta">
                      <h4>{p.title}</h4>
                      <p>{p.category}</p>
                    </div>
                  </div>
                  <p className="work-desc">{p.description}</p>
                  <div className="work-stack">
                    {p.stack.map((t) => (
                      <span className="work-tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
