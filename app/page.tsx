import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Grain from "@/components/Grain";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import StatsStrip from "@/components/StatsStrip";
import About from "@/components/About";
import Credentials from "@/components/Credentials";
import Trusted from "@/components/Trusted";
import TechMarquee from "@/components/TechMarquee";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <Loader />
        <ScrollProgress />
        <Grain />
        <Cursor />
        <Nav />
        <Hero />
        <Projects />
        <Skills />
        <StatsStrip />
        <About />
        <Credentials />
        <Trusted />
        <TechMarquee />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
