import { stack } from "../data";

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="marquee" aria-label="Technology stack">
      <div className="marquee-track">
        {items.map((s, i) => (
          <span className="marquee-item" key={`${s}-${i}`} aria-hidden={i >= stack.length}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
