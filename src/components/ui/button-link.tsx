import Link from "next/link";
import type { ReactNode } from "react";

export const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] px-6 py-3 text-center font-semibold transition-colors duration-200";

export const buttonStyles = {
  navy: "bg-navy text-white hover:bg-blue",
  sky: "bg-sky text-navy hover:bg-white",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  outlineLight: "border-2 border-white/70 text-white hover:border-white hover:bg-white hover:text-navy",
} as const;

export function ButtonLink({
  href,
  variant = "navy",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${buttonStyles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
