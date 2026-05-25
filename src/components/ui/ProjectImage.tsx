import { useState, type ReactNode } from "react";

/**
 * ProjectImage
 * -------------------------------------------------------------
 * Renders a live website screenshot via the Microlink Screenshot API.
 *
 *  - Lazy-loaded (only fetches when scrolled into view).
 *  - Reserves space via `aspect-ratio` + explicit width/height
 *    to prevent Cumulative Layout Shift.
 *  - Shows a pulsing shimmer skeleton until the image is decoded.
 *  - Falls back to the provided React node on network / API error
 *    (e.g. rate-limited Microlink free tier, blocked target, etc).
 *
 * Switch to the Pro endpoint when an API key is configured:
 *   `https://pro.microlink.io/?url=...&screenshot=true&embed=screenshot.url`
 *   with `x-api-key` header. The free `api.microlink.io` endpoint
 *   works without auth but is rate-limited per IP.
 */

const MICROLINK_ENDPOINT = "https://api.microlink.io/";

const buildScreenshotUrl = (url: string) =>
  `${MICROLINK_ENDPOINT}?url=${encodeURIComponent(
    url
  )}&screenshot=true&meta=false&embed=screenshot.url`;

type Props = {
  url: string;
  alt: string;
  fallback?: ReactNode;
};

const ProjectImage = ({ url, alt, fallback }: Props) => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  if (status === "error" && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div
      className="project-shot"
      data-status={status}
      role="img"
      aria-label={alt}
    >
      {status === "loading" && (
        <div className="project-shot__skeleton" aria-hidden="true">
          <span className="project-shot__skeleton-shimmer" />
          <span className="project-shot__skeleton-grid" />
        </div>
      )}

      <img
        src={buildScreenshotUrl(url)}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
        fetchPriority="low"
        referrerPolicy="no-referrer"
        className={`project-shot__img project-shot__img--${status}`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
};

export default ProjectImage;
