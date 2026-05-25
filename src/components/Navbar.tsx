import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import HoverLinks from "./HoverLinks";
import { navigation, personal } from "../data/content";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.4,
      speed: 1.4,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    const onLinkClick = (e: Event) => {
      const elem = e.currentTarget as HTMLAnchorElement;
      const section = elem.getAttribute("data-href");
      if (!section) return;
      if (window.innerWidth > 1024) {
        e.preventDefault();
        smoother.scrollTo(section, true, "top top");
      }
      setMenuOpen(false);
    };

    links.forEach((elem) => elem.addEventListener("click", onLinkClick));

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", onResize);

    const onScroll = () => {
      setScrolled((window.scrollY || document.documentElement.scrollTop) > 40);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => {
      links.forEach((elem) => elem.removeEventListener("click", onLinkClick));
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <a href="/#" className="navbar-title" data-cursor="disable" aria-label="Home">
          <span className="navbar-mark">{personal.initials}</span>
          <span className="navbar-name">
            {personal.firstName} <span className="navbar-name__alt">{personal.lastName}</span>
          </span>
        </a>

        <a
          href={`mailto:${personal.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          <span className="navbar-connect__dot" />
          {personal.email}
        </a>

        <nav>
          <ul className={menuOpen ? "is-open" : ""}>
            {navigation.map((n) => (
              <li key={n.href}>
                <a data-href={n.href} href={n.href}>
                  <HoverLinks text={n.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`navbar-burger ${menuOpen ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          data-cursor="disable"
        >
          <span />
          <span />
        </button>
      </header>

      <div className="nav-fade" />
    </>
  );
};

export default Navbar;
