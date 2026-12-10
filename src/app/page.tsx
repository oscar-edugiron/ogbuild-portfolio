import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/layout/MotionRoot";
import { Navbar } from "@/components/layout/Navbar";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { SkipLink } from "@/components/layout/SkipLink";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <RouteProgress />
      <MotionRoot>
        <main id="main">
          <Hero />
          <Manifesto />
          <Projects />
          <About />
          <Skills />
          <Services />
          <Contact />
        </main>
        <Footer />
      </MotionRoot>
    </>
  );
}
