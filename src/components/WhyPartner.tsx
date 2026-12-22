import Reveal from "./Reveal";
import { reasons } from "../data";

function Art({ kind }: { kind: string }) {
  const stroke = "#3A506B";
  const accent = "#5BC0BE";
  switch (kind) {
    case "lock":
      return (
        <svg className="bento-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <defs>
            <radialGradient id="g1" cx="70%" cy="20%" r="60%">
              <stop offset="0" stopColor={accent} stopOpacity=".28" />
              <stop offset="1" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill="url(#g1)" />
          <rect x="250" y="62" width="84" height="64" rx="12" fill="none" stroke={accent} strokeWidth="2" />
          <path d="M268 62v-14a24 24 0 0 1 48 0v14" fill="none" stroke={accent} strokeWidth="2" />
          <circle cx="292" cy="92" r="6" fill={accent} />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1="40" x2="230" y1={50 + i * 22} y2={50 + i * 22} stroke={stroke} strokeWidth="1" strokeDasharray="3 7" />
          ))}
        </svg>
      );
    case "wave":
      return (
        <svg className="bento-art" viewBox="0 0 400 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${90 + i * 10} C 70 ${30 + i * 14}, 130 ${150 - i * 8}, 200 ${90 + i * 6} S 330 ${40 + i * 10}, 400 ${95 + i * 4}`}
              fill="none"
              stroke={i === 1 ? accent : stroke}
              strokeWidth={i === 1 ? 2 : 1}
              opacity={i === 1 ? 1 : 0.7}
            />
          ))}
        </svg>
      );
    case "grid":
      return (
        <svg className="bento-art" viewBox="0 0 400 200" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={180 + c * 28}
                y={20 + r * 28}
                width="20"
                height="20"
                rx="5"
                fill={(r * 8 + c) % 5 === 0 ? accent : "none"}
                stroke={stroke}
                opacity={(r * 8 + c) % 5 === 0 ? 0.9 : 0.8}
              />
            )),
          )}
        </svg>
      );
    default:
      return (
        <svg className="bento-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <defs>
            <radialGradient id="g2" cx="60%" cy="35%" r="55%">
              <stop offset="0" stopColor={accent} stopOpacity=".25" />
              <stop offset="1" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#g2)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <ellipse key={i} cx="240" cy="120" rx={110} ry={20 + i * 11} fill="none" stroke={i % 3 === 0 ? accent : stroke} strokeWidth="1" opacity=".8" />
          ))}
          <circle cx="240" cy="120" r="110" fill="none" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function WhyPartner() {
  const col =(items: typeof reasons) => (
    <div className="bento-col">
      {items.map((r, i) => (
        <Reveal key={r.title} delay={i * 100}>
          <article className={`bento-card${r.tall ? " tall" : ""}`}>
            <Art kind={r.art} />
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );

  return (
    <section className="section" id="why">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Why partner with me</span>
          <h2 className="section-title" style={{ marginBottom: "clamp(40px,6vw,64px)" }}>
            Why partner with me <span className="sub">today</span> and always?
          </h2>
        </Reveal>
        <div className="bento">
          {col([reasons[0], reasons[2]])}
          {col([reasons[1], reasons[3]])}
        </div>
      </div>
    </section>
  );
}
