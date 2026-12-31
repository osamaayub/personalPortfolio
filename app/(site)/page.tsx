import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Testimonials from "@/components/testimonials";
import { getContent } from "@/lib/content";
import { getProjects } from "@/lib/projects";

// Re-rendered at most once a minute; admin edits also revalidate on save.
export const revalidate = 60;

export default async function Home() {
  const [projects, content] = await Promise.all([getProjects(), getContent()]);

  return (
    <main id="main">
      <Intro profile={content.profile} projects={projects} />
      <About about={content.about} copy={content.sections.about} stats={content.profile.stats} />
      <Projects projects={projects} copy={content.sections.projects} />
      <Testimonials items={content.testimonials} />
      <Skills groups={content.skills} copy={content.sections.skills} />
      <Services content={content.services} copy={content.sections.services} />
      <Experience items={content.experience} copy={content.sections.experience} />
      <Contact profile={content.profile} copy={content.sections.contact} />
    </main>
  );
}
