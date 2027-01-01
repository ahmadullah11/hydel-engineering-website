import Image from "next/image";
import { company } from "@/data/company";
import { publicFileExists } from "@/lib/public-file";

/** Shows the original coloured HEC logo, or the company name as text while it is missing. */
export function Logo() {
  if (publicFileExists("images/logo.png")) {
    return (
      <span className="relative block h-16 w-24">
        <Image
          src="/images/logo.png"
          alt={company.logoText}
          fill
          sizes="96px"
          className="object-contain object-left"
        />
      </span>
    );
  }

  return (
    <span className="font-display text-[0.95rem] leading-tight font-semibold text-white sm:text-lg">
      <span className="font-extrabold">{company.shortName}</span> – {company.name}
    </span>
  );
}
