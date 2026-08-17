import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { services } from "../data/content";
import { FiCode, FiActivity, FiLayers, FiZap } from "react-icons/fi";

const ICONS: Record<string, JSX.Element> = {
  "saas-architecture": <FiLayers />,
  "full-stack": <FiCode />,
  "performance-seo": <FiZap />,
  "realtime-infra": <FiActivity />,
};

const WhatIDo = () => {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const setRef = (el: HTMLDivElement | null, i: number) => {
    if (el) cardsRef.current[i] = el;
  };

  useEffect(() => {
    const handlers: Array<{ el: HTMLDivElement; onMove: (e: MouseEvent) => void; onLeave: () => void }> = [];
    cardsRef.current.forEach((el) => {
      if (!el) return;
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
      };
      const onLeave = () => {
        el.style.setProperty("--mx", `-200px`);
        el.style.setProperty("--my", `-200px`);
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      handlers.push({ el, onMove, onLeave });
    });
    return () => {
      handlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <section className="whatIDO section-container" id="services">
      <header className="services-head">
        <span className="eyebrow">Services</span>
        <h2 className="section-title title">
          What I <span className="accent">Build</span>
        </h2>
        <p className="services-lead para">
          From architecture to production — scalable web applications and SaaS
          platforms engineered for performance, cloud delivery and search visibility.
        </p>
      </header>

      <div className="services-grid">
        {services.map((s, i) => (
          <article
            key={s.id}
            className="service-card"
            ref={(el) => setRef(el as HTMLDivElement | null, i)}
          >
            <div className="service-card__glow" aria-hidden />
            <div className="service-card__head">
              <span className="service-card__index">0{i + 1}</span>
              <span className="service-card__icon">{ICONS[s.id]}</span>
            </div>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__desc">{s.description}</p>
            <div className="service-card__tags">
              {s.tags.map((t) => (
                <span key={t} className="service-card__tag">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default WhatIDo;
