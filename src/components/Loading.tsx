import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import { personal } from "../data/content";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  if (percent >= 100 && !loaded) {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => setIsLoaded(true), 1000);
    }, 600);
  }

  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    setClicked(true);

    // Always schedule the unmount, no matter what happens with initialFX —
    // we MUST never leave the loader covering the page.
    const unmountTimer = setTimeout(() => {
      if (!cancelled) setIsLoading(false);
    }, 1500);

    // Best-effort entrance animation. Failures are swallowed; the page will
    // simply appear without the cinematic intro.
    import("./utils/initialFX")
      .then((module) => {
        if (cancelled) return;
        try {
          if (module.initialFX) module.initialFX();
        } catch (e) {
          // eslint-disable-next-line no-console
          console.warn("initialFX threw, ignoring:", e);
        }
        window.dispatchEvent(new CustomEvent("hassan:enter"));
      })
      .catch((e) => {
        // eslint-disable-next-line no-console
        console.warn("initialFX import failed, ignoring:", e);
        window.dispatchEvent(new CustomEvent("hassan:enter"));
      });

    return () => {
      cancelled = true;
      clearTimeout(unmountTimer);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          <span className="loader-title__mark">{personal.initials}</span>
          <span className="loader-title__name">
            {personal.firstName} {personal.lastName}
          </span>
        </a>
        <span className={`loader-progress ${clicked && "loader-progress--out"}`}>
          {String(percent).padStart(3, "0")}%
        </span>
      </div>

      <div className={`loading-screen ${clicked ? "loading-screen--out" : ""}`}>
        <div className="loading-marquee">
          <Marquee speed={70} gradient={false}>
            <span>Full Stack Developer</span>
            <span>CI/CD & Cloud</span>
            <span>SaaS Platforms</span>
            <span>Premium Web Experiences</span>
            <span>Next.js · React · Laravel · TypeScript · AWS</span>
          </Marquee>
        </div>

        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover" />
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box" />
            </div>
            <div className="loading-content2">
              <span>Enter Portfolio</span>
            </div>
          </div>
        </div>

        <div className="loading-bottombar">
          <span>{personal.location}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 5);
      percent += rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent += Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) clearInterval(interval);
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
