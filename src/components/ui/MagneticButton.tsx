import { PropsWithChildren, useEffect, useRef } from "react";
import gsap from "gsap";
import "./MagneticButton.css";
import { smoother } from "../Navbar";

type Props = PropsWithChildren<{
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  variant?: "primary" | "ghost";
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}>;

const MagneticButton = ({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  ariaLabel,
  target,
  rel,
  download,
}: Props) => {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current as HTMLElement | null;
    const inner = innerRef.current;
    if (!el || !inner) return;
    if (window.matchMedia("(hover: none)").matches) return; // no magnetic on touch

    const strength = 22;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.2, y: y * 0.3, duration: 0.5, ease: "power3.out" });
      gsap.to(inner, {
        x: (x / rect.width) * strength,
        y: (y / rect.height) * strength,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      gsap.to(inner, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) onClick(e);
    // Smooth-scroll for # links when ScrollSmoother is available
    if (href && href.startsWith("#")) {
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        if (smoother && window.innerWidth > 1024) {
          smoother.scrollTo(`#${id}`, true, "top top");
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  const cls = `magnetic-btn magnetic-btn--${variant} ${className}`.trim();

  const innerNode = (
    <span ref={innerRef} className="magnetic-btn__inner">
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        data-cursor="disable"
        aria-label={ariaLabel}
        onClick={handleClick}
        target={target}
        rel={rel}
        download={download as string | undefined}
      >
        {innerNode}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={cls}
      data-cursor="disable"
      aria-label={ariaLabel}
      onClick={handleClick}
      type="button"
    >
      {innerNode}
    </button>
  );
};

export default MagneticButton;
