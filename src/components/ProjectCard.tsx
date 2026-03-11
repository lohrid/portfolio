 "use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: "easeOut",
        delay: index * 0.05,
      }}
      viewport={{ once: true, amount: 0.4 }}
      className="group flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white/80 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.04)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.08)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 sm:text-base">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-neutral-500 sm:text-[13px]">
            {project.tagline}
          </p>
        </div>
        <div className="rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100">
          AI · Product
        </div>
      </div>
      <p className="text-sm leading-relaxed text-neutral-700">
        {project.description}
      </p>
      {project.impact && (
        <p className="rounded-2xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800 ring-1 ring-emerald-100">
          <span className="font-semibold">Impact: </span>
          {project.impact}
        </p>
      )}
      <div className="grid gap-4 text-xs text-neutral-700 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1.3fr)]">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-500">
            What I did
          </p>
          <ul className="space-y-1.5">
            {project.whatIDid.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-neutral-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-500">
            Skills & tech
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-neutral-50 px-2.5 py-1 text-[11px] text-neutral-700 ring-1 ring-neutral-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-1 flex flex-wrap gap-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-800"
          >
            Live demo
          </a>
        )}
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
        >
          Learn more
        </a>
      </div>
    </motion.article>
  );
};

