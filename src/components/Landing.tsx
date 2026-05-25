import { PropsWithChildren } from "react";
import { FiArrowDownRight, FiArrowRight, FiDownload } from "react-icons/fi";
import "./styles/Landing.css";
import { personal } from "../data/content";
import MagneticButton from "./ui/MagneticButton";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-grid-bg" aria-hidden />
      <div className="landing-orb landing-orb--a" aria-hidden />
      <div className="landing-orb landing-orb--b" aria-hidden />

      {/* The 3D scene now lives INSIDE the landing section, so it scrolls
          away naturally and never overlaps the rest of the page. */}
      <div className="landing-3d">{children}</div>

      <div className="landing-container">
        <div className="landing-status" data-cursor="disable">
          <span className="landing-status__dot" />
          <span>{personal.status}</span>
        </div>

        <div className="landing-intro">
          <h2 className="landing-greeting">Hello, I&apos;m</h2>
          <h1 className="landing-name">
            <span className="landing-name__first">{personal.firstName}</span>
            <span className="landing-name__last">{personal.lastName}</span>
          </h1>
        </div>

        <div className="landing-info">
          <h3 className="landing-role">{personal.role}</h3>
          <h2 className="landing-tagline">
            <span className="landing-tagline__line">{personal.taglineLine1}</span>
            <span className="landing-tagline__line landing-tagline__line--accent">
              {personal.taglineAccent}
            </span>
            <span className="landing-tagline__line">{personal.taglineLine3}</span>
          </h2>
          <p className="landing-blurb">{personal.taglineBlurb}</p>

          <div className="landing-cta">
            <MagneticButton href="#work" variant="primary">
              View Selected Work <FiArrowRight />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Get in Touch <FiArrowDownRight />
            </MagneticButton>
            <a
              href={personal.resume}
              download="Hassan-Alhossiny-CV.pdf"
              className="landing-resume"
              data-cursor="disable"
            >
              <FiDownload />
              <span>Resume</span>
              <span className="landing-resume__ext">PDF</span>
            </a>
          </div>
        </div>

        <a href="#about" className="landing-scroll" data-cursor="disable" aria-label="Scroll down">
          <div className="landing-scroll__line">
            <span />
          </div>
          <span className="landing-scroll__label">Scroll</span>
        </a>
      </div>
    </div>
  );
};

export default Landing;
