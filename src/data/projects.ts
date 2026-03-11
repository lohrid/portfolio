export type Project = {
  title: string;
  tagline: string;
  description: string;
  impact?: string;
  whatIDid: string[];
  technologies: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "PlotGen",
    tagline: "AI-powered story plot generator",
    description:
      "Built and launched a lightweight AI application that generates structured story plots based on user inputs. Designed to explore rapid prototyping, prompt-driven workflows, and user-friendly AI experiences.",
    whatIDid: [
      "Product concept and UX flow",
      "Prompt design",
      "Rapid prototyping",
      "Frontend development",
      "Deployment",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Vercel"],
    liveUrl: "https://plot-gen-zeta.vercel.app/",
  },
];

