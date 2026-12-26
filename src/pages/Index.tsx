import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollProgress } from "@/lib/scrollProgress";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { About } from "@/components/portfolio/About";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Jay Shah — AI & Full-Stack Engineer";
  }, []);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const targetId = state?.scrollTo || (location.hash ? location.hash.slice(1) : "");
    if (!targetId) return;

    if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 50);

    return () => window.clearTimeout(timer);
  }, [location.state, location.hash]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-bg-primary text-text-primary">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
      </main>
    </div>
  );
};

export default Index;
