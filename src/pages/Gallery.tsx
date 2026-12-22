import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Contact from "../components/Contact";
import { gallery } from "../data";

type Filter = "all" | "dashboard" | "website";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dashboard", label: "Dashboards" },
  { id: "website", label: "Websites" },
];

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<number | null>(null);
  const items = gallery.filter((g) => filter === "all" || g.category === filter);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((a) => (a === null ? a : (a + dir + items.length) % items.length)),
    [items.length],
  );

  // keyboard + scroll lock while the lightbox is open
  useEffect(() => {
    if (active === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active === null ? null : items[active];

  // swipe between images on touch screens
  const touchX = useRef<number | null>(null);

  return (
    <main className="gallery-page">
      <section className="container gallery-head">
        <Reveal>
          <Link to="/#projects" className="back-link">
            <Icon d="M15 5l-7 7 7 7" /> Back to projects
          </Link>
          <span className="eyebrow" style={{ marginTop: 28 }}>Preview gallery</span>
          <h1 className="section-title page-title">
            Inside the <span className="sub">products</span>
          </h1>
          <p className="gallery-intro">
            A look at dashboards and sites I have built. Some of these products are internal or not publicly live yet, so this
            page is where you can see them.
          </p>
        </Reveal>

        <div className="chips" role="tablist" aria-label="Filter previews">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`chip${filter === f.id ? " on" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container gallery-grid">
        {items.map((g, i) => (
          <Reveal key={g.id} delay={(i % 2) * 100}>
            <figure className="g-card" id={g.id}>
              <button className="g-shot" onClick={() => setActive(i)} aria-label={`Open ${g.title} preview`}>
                <img src={g.src} alt={g.title} loading="lazy" decoding="async" />
                <span className="g-zoom"><Icon d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></span>
              </button>
              <figcaption>
                <div className="g-top">
                  <h3>{g.title}</h3>
                  <span className="tag accent">{g.tag}</span>
                </div>
                <p>{g.caption}</p>
                {g.href && (
                  <a className="g-link" href={g.href} target="_blank" rel="noreferrer">
                    Visit live site <Icon d="M7 17L17 7M8 7h9v9" />
                  </a>
                )}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <Contact />

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 70 && items.length > 1) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="lb-bar">
            <div className="lb-title">
              <strong>{current.title}</strong>
              <span>{(active ?? 0) + 1} / {items.length}</span>
            </div>
            <div className="lb-actions">
              {items.length > 1 && (
                <>
                  <button className="arrow-btn" onClick={() => step(-1)} aria-label="Previous"><Icon d="M15 5l-7 7 7 7" /></button>
                  <button className="arrow-btn" onClick={() => step(1)} aria-label="Next"><Icon d="M9 5l7 7-7 7" /></button>
                </>
              )}
              <button className="arrow-btn" onClick={close} aria-label="Close"><Icon d="M6 6l12 12M18 6L6 18" /></button>
            </div>
          </div>
          <div className="lb-scroll" onClick={(e) => e.target === e.currentTarget && close()}>
            <img src={current.src} alt={current.title} className={current.category === "website" ? "fit" : ""} />
          </div>
          <p className="lb-cap">{current.caption}</p>
        </div>
      )}
    </main>
  );
}
