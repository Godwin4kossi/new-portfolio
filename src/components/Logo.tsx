import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  /** Hold the intro animation until the logo scrolls into view (use for the footer). */
  lazy?: boolean;
};

/**
 * "Kenny Sunday" animated wordmark.
 * Authored on a 500 x 100 canvas (30fps timeline converted to seconds) and scaled
 * with the SVG viewBox, so it stays crisp at any width. Size it from CSS.
 */
export default function Logo({ className = "", lazy = false }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [waiting, setWaiting] = useState(lazy);

  useEffect(() => {
    if (!lazy || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWaiting(false);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [lazy]);

  return (
    <svg
      ref={ref}
      className={`logo-svg${waiting ? " is-wait" : ""} ${className}`.trim()}
      viewBox="0 0 500 100"
      role="img"
      aria-label="Kenny Sunday"
    >
      <rect className="lg-line" x="60" y="79" width="380" height="6" rx="3" />

      <polygon className="lg-diamond lg-d-left" points="44,72 54,82 44,92 34,82" />
      <polygon className="lg-diamond lg-d-right" points="456,72 466,82 456,92 446,82" />

      <g className="lg-in lg-in-k">
        <g className="lg-breathe">
          <text x="228" y="45" textAnchor="end">KENNY</text>
        </g>
      </g>
      <g className="lg-in lg-in-s">
        <g className="lg-breathe lg-breathe-s">
          <text x="228" y="45" textAnchor="start">{" SUNDAY"}</text>
        </g>
      </g>
    </svg>
  );
}
