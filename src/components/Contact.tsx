import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { profile } from "../data";

export default function Contact() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Project enquiry from your portfolio");
    const body = encodeURIComponent(`Hi Kenny,\n\nI'd like to talk about a project.\n\nReply to: ${email}\n`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal>
          <div className="cta">
            <h2>
              Let&apos;s build something <span className="sub" style={{ fontFamily: "var(--font-sub)", fontStyle: "italic", fontWeight: 400 }}>scalable.</span>
            </h2>
            <p>Drop your email and I&apos;ll get back to you.</p>
            <form className="cta-form" onSubmit={onSubmit}>
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Your email address"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Let&apos;s Talk
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
