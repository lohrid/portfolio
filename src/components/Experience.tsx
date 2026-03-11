import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    title: "Amazon · Software Development Engineer",
    period: "Prior role",
    body: "Worked on large-scale products with high reliability and performance expectations, collaborating closely with product and design to ship features that impacted millions of customers.",
  },
  {
    title: "NYU Stern · Tech MBA",
    period: "Current",
    body: "Focused on Product Management, technology strategy, and AI-driven businesses. Combining structured business training with hands-on experimentation in AI products.",
  },
  {
    title: "Product & AI focus",
    period: "Now",
    body: "Exploring how GenAI can enable new consumer experiences and workflow tools, with a particular interest in rapid prototyping and validation loops.",
  },
];

export const Experience = () => {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Experience snapshot"
        title="Where I’ve been recently."
        subtitle="A concise view of my background. For full details, use the resume link below."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-1 rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-500">
              {item.period}
            </p>
            <h3 className="text-sm font-semibold text-neutral-900">
              {item.title}
            </h3>
            <p className="text-xs text-neutral-600 sm:text-sm">{item.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

