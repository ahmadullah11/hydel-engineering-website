import Image from "next/image";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { AccentLine } from "./accent-line";
import { ButtonLink, buttonBase, buttonStyles } from "./button-link";

export function CtaBanner() {
  const phone = company.phones[0];

  return (
    <section aria-labelledby="cta-heading" className="on-dark relative overflow-hidden bg-blue text-white">
      <div className="clip-slash-left absolute inset-y-0 right-0 hidden w-[44%] lg:block">
        <Image src={images.pipeline.src} alt="" fill sizes="44vw" className="object-cover" />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="lg:max-w-[52%]">
          <h2 id="cta-heading" className="text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.12] font-bold">
            Planning a water, energy or infrastructure project?
          </h2>
          <AccentLine onDark onBlue className="mt-5" />
          <p className="mt-6 max-w-lg text-lg">
            Tell us the location, the stage you are at and the service you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/contact" variant="navy" className="hover:!bg-white hover:!text-navy">
              Get in Touch
            </ButtonLink>
            <a href={phone.href} className={`${buttonBase} ${buttonStyles.outlineLight}`}>
              Call {phone.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
