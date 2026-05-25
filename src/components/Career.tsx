import "./styles/Career.css";
import { career } from "../data/content";

const Career = () => {
  return (
    <section className="career-section section-container" id="career">
      <div className="career-head">
        <span className="eyebrow">Experience</span>
        <h2 className="section-title title">
          Companies <span className="accent">I&apos;ve worked with</span>
        </h2>
      </div>

      <div className="career-info">
        <div className="career-timeline">
          <div className="career-dot" />
        </div>

        {career.map((c, i) => (
          <article className="career-info-box" key={i}>
            <div className="career-info-in">
              <div className="career-role">
                <div className="career-role__top">
                  <h4>{c.role}</h4>
                  {c.status === "current" && (
                    <span className="career-badge">
                      <span className="career-badge__dot" />
                      Currently here
                    </span>
                  )}
                </div>
                <h5>{c.company}</h5>
              </div>
            </div>
            <p className="para career-desc">{c.description}</p>
            <div className="career-tools">
              {c.tools.map((t) => (
                <span className="career-tool" key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Career;
