import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { FiCheck, FiCopy, FiMail, FiPhone } from "react-icons/fi";
import { useState } from "react";
import "./styles/Contact.css";
import { personal } from "../data/content";
import MagneticButton from "./ui/MagneticButton";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = personal.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* noop */
      }
      document.body.removeChild(ta);
    };

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        fallback();
      }
    } catch {
      fallback();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoSubject = encodeURIComponent("New project enquiry — let's build something");
  const mailtoBody = encodeURIComponent(
    `Hi Hassan,\n\nI'd like to discuss a project with you.\n\n— Project type:\n— Timeline:\n— Budget range:\n— Notes:\n\nThanks!`
  );
  const mailtoHref = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <section className="contact-section section-container" id="contact">
      <div className="contact-headline">
        <span className="eyebrow">Contact</span>
        <h2 className="contact-headline__h2">
          Let&apos;s build
          <br />
          something <span className="accent">premium.</span>
        </h2>
        <p className="contact-headline__lead">
          Have a product, platform or system in mind? I&apos;m available for
          full-stack engineering, SaaS builds, cloud deployment and bespoke
          enterprise work.
        </p>

        <div className="contact-cta">
          <MagneticButton href={mailtoHref} variant="primary">
            <FiMail /> Start a Project
          </MagneticButton>
          <button
            type="button"
            className={`contact-copy ${copied ? "contact-copy--ok" : ""}`}
            onClick={copyEmail}
            data-cursor="disable"
            aria-live="polite"
          >
            {copied ? <FiCheck /> : <FiCopy />}
            <span>{copied ? "Email copied" : "Copy email address"}</span>
          </button>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <span className="contact-card__label">
            <FiMail /> Email
          </span>
          <a className="contact-card__value" href={mailtoHref} data-cursor="disable">
            {personal.email}
          </a>
        </div>

        <div className="contact-card">
          <span className="contact-card__label">
            <FiPhone /> Phone
          </span>
          <a className="contact-card__value" href={`tel:${personal.phone}`} data-cursor="disable">
            {personal.phoneDisplay}
          </a>
        </div>

        <div className="contact-card contact-card--social">
          <span className="contact-card__label">Social</span>
          <div className="contact-card__links">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" data-cursor="disable">
              GitHub <MdArrowOutward />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="disable">
              LinkedIn <MdArrowOutward />
            </a>
          </div>
        </div>
      </div>

      <footer className="contact-footer">
        <div className="contact-footer__brand">
          <span className="contact-footer__mark">{personal.initials}</span>
          <div>
            <h5>{personal.name}</h5>
            <p>{personal.role}</p>
          </div>
        </div>
        <div className="contact-footer__copy">
          <span><MdCopyright /> {new Date().getFullYear()} — All rights reserved</span>
          <span>{personal.location}</span>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
