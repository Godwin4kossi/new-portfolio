import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { impact } from "../data";

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function Impact() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".impact-card");
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    const w = card.offsetWidth + gap;
    setIndex(Math.min(impact.length - 1, Math.round(el.scrollLeft / w)));
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const goTo = (i: number) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".impact-card");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    el.scrollTo({ left: i * (card.offsetWidth + gap), behavior: "smooth" });
  };
  const next = (dir: 1 | -1) => goTo(Math.max(0, Math.min(impact.length - 1, index + dir)));

  return (
    <section className="section" id="impact" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="head-row">
          <div>
            <span className="eyebrow">Impact</span>
            <h2 className="section-title">
              Engineering <span className="sub">impact</span>
              <br />&amp; delivered results
            </h2>
          </div>
          <div className="carousel-controls">
            <button className="arrow-btn" onClick={() => next(-1)} disabled={edges.start} aria-label="Previous">
              <Chevron dir="l" />
            </button>
            <button className="arrow-btn" onClick={() => next(1)} disabled={edges.end} aria-label="Next">
              <Chevron dir="r" />
            </button>
          </div>
        </Reveal>

        <div
          className="carousel"
          ref={track}
          onScroll={measure}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Engineering impact highlights"
        >
          {impact.map((c, i) => (
            <article className="impact-card" key={c.title} aria-label={`${i + 1} of ${impact.length}`}>
              <div className="impact-num">0{i + 1}</div>
              <div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <span className="tag accent">{c.tag}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="dots" role="group" aria-label="Choose a slide">
          {impact.map((c, i) => (
            <button
              key={c.title}
              className={`dot${i === index ? " on" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
