import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { siteConfig } from "@/data/siteConfig";

export const ResumeSection = () => {
  return (
    <Section id="resume">
      <SectionHeader
        eyebrow="Resume"
        title="Want the full story?"
        subtitle="For more detail on my experience, responsibilities, and impact, you can download my resume."
        align="center"
      />
      <div className="flex justify-center">
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
        >
          Download resume
        </a>
      </div>
    </Section>
  );
};

