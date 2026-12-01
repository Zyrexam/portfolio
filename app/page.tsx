import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Writing } from "@/components/writing";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";
import { PROJECTS } from "@/lib/projects";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProjectsShowcase
          id="work"
          title="Selected work"
          description="Backend systems, real-time products, and AI tools built to keep work moving."
          projects={PROJECTS.slice(0, 6)}
          ctaHref="/projects"
          ctaLabel={`All ${PROJECTS.length} projects`}
        />
        <Experience />
        <Skills />
        <Writing />
        <Contact />
      </main>

      <SiteFooter />
    </div>
  );
}
