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
      <p className="mt-2 text-center text-xs text-neutral-500">
        You can replace the placeholder resume path in{" "}
        <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700">
          src/data/siteConfig.ts
        </code>{" "}
        with your actual file or external link.
      </p>
    </Section>
  );
};

