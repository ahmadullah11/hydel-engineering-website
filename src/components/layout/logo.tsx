import Image from "next/image";
import { company } from "@/data/company";
import { publicFileExists } from "@/lib/public-file";

/** Shows /public/images/logo.png, or the company name as text while that file is missing. */
export function Logo() {
  if (publicFileExists("images/logo.png")) {
    return (
      <span className="relative block h-12 w-36 rounded-[3px] bg-white">
        <Image
          src="/images/logo.png"
          alt={company.logoText}
          fill
          sizes="144px"
          className="object-contain p-1.5"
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
