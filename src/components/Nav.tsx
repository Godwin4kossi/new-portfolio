import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { profile } from "../data";
import Logo from "./Logo";

const links = [
  { to: "/#projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/#why", label: "Why me" },
  { to: "/#experience", label: "Experience" },
  { to: "/#impact", label: "Impact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // close the menu after any navigation
  useEffect(() => setOpen(false), [location.pathname, location.hash, location.key]);

  // lock page scroll while the mobile menu is open, close on Escape or when resized to desktop
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className={`nav-inner${open ? " is-open" : ""}`}>
        <Link to="/" className="logo" aria-label={`${profile.short}, home`}>
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) =>
            l.to === "/gallery" ? (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "active" : "")}>
                {l.label}
              </NavLink>
            ) : (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="nav-actions">
          <Link to="/#contact" className="btn btn-primary btn-sm nav-cta">
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>

        <div id="mobile-menu" className="nav-panel" hidden={!open}>
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} style={{ transitionDelay: `${i * 40}ms` }}>
              {l.label}
            </Link>
          ))}
          <Link to="/#contact" className="btn btn-primary">
            Let&apos;s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}
