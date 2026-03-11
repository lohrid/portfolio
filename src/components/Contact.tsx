import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { siteConfig } from "@/data/siteConfig";

export const Contact = () => {
  const { email, github, linkedin } = siteConfig.contact;

  return (
    <Section id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s talk about building products."
        subtitle="Whether you’re hiring for Product Management roles or exploring ideas for AI-powered products, I’d love to connect."
        align="center"
      />
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-700">
          <a
            href={`mailto:${email}`}
            className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            Email
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            LinkedIn
          </a>
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            GitHub
          </a>
        </div>
        <p className="max-w-md text-center text-xs text-neutral-500">
          Update your email, LinkedIn, GitHub, and resume link in{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700">
            src/data/siteConfig.ts
          </code>{" "}
          to reflect your real information.
        </p>
      </div>
    </Section>
  );
};

