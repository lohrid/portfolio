 "use client";

import { motion } from "framer-motion";
import type { FC, ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export const Section: FC<SectionProps> = ({ id, children, className }) => {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-16 sm:py-20 ${className ?? ""}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6 lg:px-0"
      >
        {children}
      </motion.div>
    </section>
  );
};

