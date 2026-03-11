 "use client";

import { motion } from "framer-motion";
import type { FC } from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export const SectionHeader: FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
}) => {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className={`flex flex-col gap-2 ${alignment}`}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm text-neutral-600 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

