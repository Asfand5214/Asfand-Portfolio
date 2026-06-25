import Scene from "./three/Scene";
import Nav from "./ui/Nav";
import ChapterCaption from "./ui/ChapterCaption";
import ScrollProgress from "./ui/ScrollProgress";
import Loader from "./ui/Loader";
import ProjectModal from "./ui/ProjectModal";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import { useScrollSync } from "./hooks/useScrollSync";

export default function App() {
  useScrollSync();

  return (
    <>
      <Loader />

      {/* fixed morphing-particle backdrop */}
      <Scene />

      {/* readability scrim */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-bg/40 via-transparent to-bg/85" />

      <ScrollProgress />
      <Nav />
      <ChapterCaption />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <ProjectModal />
    </>
  );
}
