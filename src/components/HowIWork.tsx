import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    title: "1. Identify the problem",
    body: "Start from the user and their context. I clarify the job-to-be-done, success metrics, and constraints before jumping into solutions.",
    detail:
      "This often looks like structured discovery: talking to users, mapping current workflows, and articulating clear problem statements that align with business goals.",
  },
  {
    title: "2. Prototype fast",
    body: "Move quickly from concept to something people can click through or use.",
    detail:
      "Depending on the problem, this could be a low-fidelity flow in Figma, a small AI-powered prototype in React/Python, or a GPT-based workflow stitched together with existing tools.",
  },
  {
    title: "3. Learn and iterate",
    body: "Use real behavior and feedback to refine the product.",
    detail:
      "I look for simple, honest signals: where users get stuck, what they come back for, and what they ignore. That learning feeds into sharper requirements, better UX, and a focused roadmap.",
  },
];

export const HowIWork = () => {
  return (
    <Section id="how-i-work">
      <SectionHeader
        eyebrow="Product thinking"
        title="How I approach building products."
        subtitle="I like to keep the process simple: understand the problem deeply, prototype quickly, and use data and feedback to decide what to double down on."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.title}
            className="flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700"
          >
            <h3 className="text-[13px] font-semibold text-neutral-900 sm:text-sm">
              {step.title}
            </h3>
            <p>{step.body}</p>
            <p className="text-xs text-neutral-500">{step.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

