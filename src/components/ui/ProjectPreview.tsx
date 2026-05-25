type Props = {
  title: string;
  category: string;
  index: string;
  seed: number;
};

/**
 * Renders an abstract, on-brand SVG preview that's unique per project.
 * Avoids needing real screenshots so the portfolio looks intentional
 * and premium even with synthetic visuals.
 */
const ProjectPreview = ({ title, category, index, seed }: Props) => {
  const rotation = (seed * 37) % 360;
  const offsetA = (seed * 11) % 50;
  const offsetB = (seed * 23) % 60;
  const hue = 195 + ((seed * 17) % 35);
  const accent = `hsl(${hue}, 95%, 60%)`;
  const accentDark = `hsl(${hue + 6}, 90%, 35%)`;

  return (
    <div className="project-preview" aria-hidden>
      <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`g-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
            <stop offset="100%" stopColor={accentDark} stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id={`r-${seed}`} cx="0.7" cy="0.3" r="0.8">
            <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
            <stop offset="100%" stopColor="#03060d" stopOpacity="0" />
          </radialGradient>
          <pattern
            id={`p-${seed}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="600" height="400" fill="#0a0d14" />
        <rect width="600" height="400" fill={`url(#p-${seed})`} />
        <rect width="600" height="400" fill={`url(#r-${seed})`} />

        <g transform={`translate(${300 + offsetA}, ${200 - offsetB}) rotate(${rotation})`}>
          <circle cx="0" cy="0" r="140" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="0" cy="0" r="100" fill="none" stroke={accent} strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="0" cy="0" r="60" fill={`url(#g-${seed})`} />
        </g>

        <g opacity="0.4">
          <line x1="0" y1="80" x2="600" y2="80" stroke="rgba(255,255,255,0.08)" />
          <line x1="0" y1="320" x2="600" y2="320" stroke="rgba(255,255,255,0.08)" />
        </g>
      </svg>

      <div className="project-preview__overlay">
        <span className="project-preview__index">{index}</span>
        <div>
          <h4 className="project-preview__title">{title}</h4>
          <span className="project-preview__category">{category}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectPreview;
