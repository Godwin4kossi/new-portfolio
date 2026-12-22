import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Projects from "../components/Projects";
import WhyPartner from "../components/WhyPartner";
import Experience from "../components/Experience";
import Philosophy from "../components/Philosophy";
import Impact from "../components/Impact";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Projects />
      <WhyPartner />
      <Experience />
      <Philosophy />
      <Impact />
      <Contact />
    </main>
  );
}
