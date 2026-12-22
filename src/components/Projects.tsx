import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { projects, type Visual } from "../data";

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

function Shot({ kind }: { kind: Visual }) {
  switch (kind) {
    case "healthcube":
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-row" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <div className="mock-block"><b>Ward A</b><span>12 rooms</span></div>
            <div className="mock-block"><b>IPD</b><span>QR scan</span></div>
            <div className="mock-block"><b>Tenant</b><span>hospital code</span></div>
          </div>
          <div className="mock-bars">
            {[40, 65, 50, 82, 58, 90, 70, 96].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}
          </div>
        </div>
      );
    case "voltgrid":
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-row" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
            <div className="mock-block"><b>Transactions</b><span>Merchant overview</span></div>
            <div className="mock-block"><b>Tour</b><span>Step 2 of 5</span></div>
          </div>
          <div className="mock-row">
            <div className="mock-line a" style={{ width: "70%" }} />
            <div className="mock-line" style={{ width: "90%" }} />
            <div className="mock-line" style={{ width: "55%" }} />
            <div className="mock-line" style={{ width: "80%" }} />
          </div>
        </div>
      );
    case "api":
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-code">
            <s>{"// assets.revocube.net"}</s><br />
            <em>const</em> api = createApiClient({"{"}<br />
            &nbsp;&nbsp;baseURL, <em>withCredentials</em>: true<br />
            {"}"});<br />
            <s>{"// JWT exp check · FormData aware"}</s>
          </div>
        </div>
      );
    case "knots":
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-block" style={{ minHeight: 78, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <b style={{ fontSize: 22 }}>Live site</b>
            <span>Responsive build</span>
          </div>
          <div className="mock-row" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <div className="mock-block" /><div className="mock-block" /><div className="mock-block" />
          </div>
        </div>
      );
    case "taskearner":
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-row" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <div className="mock-block"><b>Tasks</b><span>verified</span></div>
            <div className="mock-block"><b>Wallet</b><span>balance</span></div>
            <div className="mock-block"><b>Payout</b><span>bank / wallet</span></div>
          </div>
          <div className="mock-row">
            <div className="mock-line a" style={{ width: "62%" }} />
            <div className="mock-line" style={{ width: "88%" }} />
            <div className="mock-line" style={{ width: "74%" }} />
          </div>
        </div>
      );
    default:
      return (
        <div className="mock">
          <div className="mock-bar"><i /><i /><i /></div>
          <div className="mock-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div className="mock-block"><b>Check-in</b><span>today</span></div>
            <div className="mock-block"><b>Reports</b><span>weekly</span></div>
          </div>
          <div className="mock-bars">
            {[55, 70, 62, 88, 74, 92, 66].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}
          </div>
        </div>
      );
  }
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="head-row">
          <div>
            <span className="eyebrow">Work</span>
            <h2 className="section-title">
              Featured <span className="sub">solutions</span> &amp; projects
            </h2>
          </div>
          <Link className="btn btn-ghost btn-sm" to="/gallery">
            Preview gallery <Arrow />
          </Link>
        </Reveal>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <article className="project">
                {p.href ? (
                  <a
                    className="project-shot"
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {p.image ? <img src={p.image} alt="" loading="lazy" decoding="async" /> : <Shot kind={p.visual} />}
                  </a>
                ) : (
                  <div className="project-shot">
                    {p.image ? <img src={p.image} alt="" loading="lazy" decoding="async" /> : <Shot kind={p.visual} />}
                  </div>
                )}

                <div className="project-foot">
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <div className="tags">
                    <span className="tag accent">{p.role}</span>
                    {p.tags.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                  {(p.href || p.galleryId) && (
                    <div className="project-actions">
                      {p.href && (
                        <a className="btn btn-primary btn-sm" href={p.href} target="_blank" rel="noreferrer">
                          Visit live site <Arrow />
                        </a>
                      )}
                      {p.galleryId && (
                        <Link className="btn btn-ghost btn-sm" to={`/gallery#${p.galleryId}`}>
                          Preview
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
