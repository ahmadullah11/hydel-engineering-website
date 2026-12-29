"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

/** Fades content up once as it scrolls into view. `lift` adds a small hover rise. */
export function Reveal({
  children,
  className,
  delay = 0,
  lift = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  lift?: boolean;
}) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] } }}
      whileHover={lift ? { y: -5, transition: { duration: 0.2 } } : undefined}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </m.div>
  );
}
