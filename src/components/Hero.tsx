 "use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";

const heroVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const Hero = () => {
  return (
    <section
      id="top"
      className="border-b border-neutral-200/70 bg-neutral-50/60"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:px-0">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex-1 space-y-6"
        >
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            Product Manager · AI Builder
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-xl text-sm font-medium text-neutral-700 sm:text-base">
            {siteConfig.roleLine}
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            {siteConfig.tagline} {siteConfig.intro}
          </p>
          <p className="text-xs text-neutral-500 sm:text-sm">
            <span className="font-medium text-neutral-700">Current focus:</span>{" "}
            {siteConfig.currentFocus}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
            >
              View projects
            </a>
            <a
              href="#resume"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-50"
            >
              Download resume
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-sm rounded-3xl border border-dashed border-neutral-200 bg-white/60 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.07)]">
            <div className="mb-4 flex items-center justify-between text-xs text-neutral-500">
              <span className="font-medium text-neutral-700">
                Product-minded builder
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-100">
                Open to PM roles
              </span>
            </div>
            <div className="space-y-3 text-xs text-neutral-600">
              <p>
                I care deeply about understanding the problem, defining a sharp
                MVP, and getting something usable in front of people quickly.
              </p>
              <p>
                My background as an Amazon engineer means I can work closely
                with technical teams or prototype myself, while my Tech MBA at
                NYU Stern sharpens my product and business lens.
              </p>
              <p className="rounded-2xl bg-neutral-50 px-3 py-2 text-[11px] text-neutral-700">
                I&apos;m especially excited about AI products where we can turn
                ambiguous ideas into concrete workflows that users actually come
                back to.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

