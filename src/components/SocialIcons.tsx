import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import "./styles/SocialIcons.css";
import { personal } from "../data/content";

const SocialIcons = () => {
  return (
    <aside className="icons-section">
      <div className="social-icons" id="social">
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          data-cursor="disable"
          className="social-icon"
        >
          <FaGithub />
          <span className="social-icon__label">GitHub</span>
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          data-cursor="disable"
          className="social-icon"
        >
          <FaLinkedinIn />
          <span className="social-icon__label">LinkedIn</span>
        </a>
        <a
          href={`mailto:${personal.email}`}
          aria-label="Email"
          data-cursor="disable"
          className="social-icon"
        >
          <HiOutlineMail />
          <span className="social-icon__label">Email</span>
        </a>
      </div>
    </aside>
  );
};

export default SocialIcons;
