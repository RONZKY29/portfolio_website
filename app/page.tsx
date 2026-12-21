import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import SmoothScroll from "@/components/SmoothScroll";
import Grain from "@/components/Grain";
import StatsStrip from "@/components/StatsStrip";
import Mission from "@/components/Mission";
import Transformation from "@/components/Transformation";
import TechMarquee from "@/components/TechMarquee";
import Hero from "@/components/Hero";
import MeteorBurst from "@/components/MeteorBurst";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <ScrollProgress />
        <CursorGlow />
        <Grain />
        <Nav />
        <MeteorBurst />
        <Hero />
        <StatsStrip />
        <Mission />
        <Transformation />
        <Skills />
        <About />
        <TechMarquee />
        <Projects />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
