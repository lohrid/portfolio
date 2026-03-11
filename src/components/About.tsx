import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

const productSkills = [
  "Product strategy",
  "User research",
  "MVP scoping",
  "Experimentation",
  "Roadmapping",
];

const technicalSkills = [
  "Python",
  "Java",
  "SQL",
  "React",
  "APIs",
  "Database fundamentals",
  "GenAI prototyping",
];

const tools = ["Cursor", "Bolt", "Figma", "Vercel", "Supabase", "GitHub"];

export const About = () => {
  return (
    <Section id="about">
      <SectionHeader
        eyebrow="About"
        title="Product-minded, technically fluent."
        subtitle="I move comfortably between product conversations and technical execution, which lets me scope, prototype, and ship quickly with engineers or on my own."
      />
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)] md:items-start">
        <div className="space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
          <p>
            I started my career as a Software Development Engineer at Amazon,
            building and scaling products used by millions of customers. Today,
            I&apos;m pursuing the Tech MBA at NYU Stern, focusing on Product
            Management and AI-driven product development.
          </p>
          <p>
            I&apos;m most energized by ambiguous problems where we can quickly
            define the user, clarify the job-to-be-done, and get an MVP into
            the world to learn from real behavior.
          </p>
          <p>
            I enjoy working with designers and engineers to shape product
            direction, but I&apos;m equally comfortable jumping into tools like
            React, Python, and GenAI platforms to prototype ideas myself.
          </p>
        </div>

        <div className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-neutral-900">
            Skills at a glance
          </h3>
          <div className="space-y-4 text-sm text-neutral-700">
            <SkillGroup label="Product" items={productSkills} />
            <SkillGroup label="Technical" items={technicalSkills} />
            <SkillGroup label="Tools" items={tools} />
          </div>
        </div>
      </div>
    </Section>
  );
};

type SkillGroupProps = {
  label: string;
  items: string[];
};

const SkillGroup = ({ label, items }: SkillGroupProps) => {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-neutral-50 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

