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
      <p className="text-center text-sm text-neutral-600">{email}</p>
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-700">
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-5 py-2 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            LinkedIn
          </a>
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-5 py-2 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
          >
            GitHub
          </a>
        </div>
    </Section>
  );
};

