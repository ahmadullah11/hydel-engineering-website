import type { Metadata } from "next";
import { AccentLine } from "@/components/ui/accent-line";
import { ButtonLink } from "@/components/ui/button-link";
import { WaveLines } from "@/components/ui/wave-lines";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="on-dark relative flex min-h-[85svh] items-center overflow-hidden bg-navy text-white">
      <WaveLines className="inset-x-0 bottom-0 h-2/3 w-full text-sky/60" lines={9} phase={1} />
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8">
        <h1 className="text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.06] font-bold">Page not found</h1>
        <AccentLine onDark className="mt-6" />
        <p className="mt-6 max-w-lg text-lg text-white/90">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/" variant="sky">
            Go to the home page
          </ButtonLink>
          <ButtonLink href="/projects" variant="outlineLight">
            View Projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
