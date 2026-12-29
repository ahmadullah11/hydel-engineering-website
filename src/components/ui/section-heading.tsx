import type { ReactNode } from "react";
import { AccentLine } from "./accent-line";

export function SectionHeading({
  id,
  title,
  children,
  onDark = false,
  className = "",
}: {
  id?: string;
  title: string;
  children?: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2
        id={id}
        className={`text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.12] font-bold ${onDark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      <AccentLine onDark={onDark} className="mt-5" />
      {children ? (
        <div className={`mt-6 text-lg ${onDark ? "text-white/85" : "text-ink"}`}>{children}</div>
      ) : null}
    </div>
  );
}
