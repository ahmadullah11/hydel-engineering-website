import Image from "next/image";
import { company } from "@/data/company";
import { publicFileExists } from "@/lib/public-file";

/** Shows the transparent, light-coloured logo on dark backgrounds, or the company name as text while it is missing. */
export function Logo() {
  if (publicFileExists("images/logo-light.png")) {
    return (
      <span className="relative block h-14 w-20">
        <Image
          src="/images/logo-light.png"
          alt={company.logoText}
          fill
          sizes="80px"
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
