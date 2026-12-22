import { Link } from "react-router-dom";
import HeroBackground from "./HeroBackground";
import { profile } from "../data";

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroBackground />
      <div className="hero-vignette" />
      <div className="hero-fade" />

      <div className="container hero-content">
        {/* <div className="hero-badge">
          <span className="pulse-dot" />
          Available for new projects
        </div> */}
        <h1>
          Engineering <b>scalable</b> <span className="sub">front-ends</span> for modern platforms
        </h1>
        <p className="hero-copy">
          Front-End Engineer with 3+ years building production React applications, including a multi-tenant SaaS serving live
          hospital operations across Nigeria. I pair that with Supabase for backends and I&apos;m growing into Node.js.
        </p>
        <div className="hero-actions">
          <Link to="/#contact" className="btn btn-primary">
            Let&apos;s Talk
          </Link>
          <a href={profile.cv} download className="btn btn-ghost">
            Download Resume <DownloadIcon />
          </a>
        </div>
      </div>

      <div className="hero-meta">
        <strong>3+ years</strong>
        <span>Production React</span>
        <span>{profile.location}</span>
      </div>
    </section>
  );
}
