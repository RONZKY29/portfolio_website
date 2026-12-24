import Nav from "@/components/Nav";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Grain from "@/components/Grain";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import TechEco from "@/components/TechEco";
import SystemFlow from "@/components/SystemFlow";
import Lab from "@/components/Lab";
import Assistant from "@/components/Assistant";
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
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-bg">Skip to content</a>
        <Loader />
        <ScrollProgress />
        <Grain />
        <Cursor />
        <Nav />
        <Hero />
        <Projects />
        <TechEco />
        <Skills />
        <SystemFlow />
        <Lab />
        <StatsStrip />
        <About />
        <Credentials />
        <Trusted />
        <TechMarquee />
        <Contact />
        <Assistant />
      </main>
    </SmoothScroll>
  );
}
