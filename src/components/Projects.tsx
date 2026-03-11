import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export const Projects = () => {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Featured work"
        title="AI products and rapid prototypes."
        subtitle="A sample of projects where I combined product thinking, AI capabilities, and hands-on execution to move from idea to working experience quickly."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
};

