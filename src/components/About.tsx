import "./styles/About.css";
import { about } from "../data/content";

const About = () => {
  return (
    <section className="about-section section-container" id="about">
      <div className="about-me">
        <span className="eyebrow">{about.eyebrow}</span>
        <h3 className="title about-headline">{about.headline}</h3>
        <div className="about-body">
          {about.body.map((p, i) => (
            <p key={i} className="para about-para">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
