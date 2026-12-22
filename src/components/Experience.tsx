import Reveal from "./Reveal";
import { experience, profile } from "../data";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal className="center" >
          <span className="eyebrow">Experience</span>
          <h2 className="section-title" style={{ marginBottom: "clamp(40px,6vw,72px)" }}>
            Professional <span className="sub">milestones</span>
            <br />&amp; impact
          </h2>
        </Reveal>

        <div className="exp">
          <Reveal>
            <div className="portrait" role="img" aria-label="Monogram of Kenny Sunday over a circuit grid">
              <svg viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 36 + 4} x2={i * 36 + 4} y1="0" y2="460" stroke="#3A506B" strokeOpacity=".45" />
                ))}
                {Array.from({ length: 14 }).map((_, i) => (
                  <line key={`h${i}`} y1={i * 36 + 4} y2={i * 36 + 4} x1="0" x2="400" stroke="#3A506B" strokeOpacity=".45" />
                ))}
                <path d="M40 400 H148 V292 H256 V184 H364" fill="none" stroke="#5BC0BE" strokeWidth="1.6" />
                <circle cx="148" cy="292" r="4" fill="#5BC0BE" />
                <circle cx="256" cy="184" r="4" fill="#5BC0BE" />
                <circle cx="364" cy="184" r="4" fill="#5BC0BE" />
              </svg>
              <span className="portrait-mark">KS</span>
              <div className="portrait-cap">
                <span>{profile.role}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </Reveal>

          <div className="exp-list">
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 100} className="exp-item">
                <div className="exp-top">
                  <span>{e.org}</span>
                  <span>{e.when}</span>
                </div>
                <h3>{e.title}</h3>
                <ul>
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
            {/* <div className="edu">
              <span>Education</span>
              <span>De-Hope College</span>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
