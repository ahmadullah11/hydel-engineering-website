import Image from "next/image";
import { images, type ImageKey } from "@/data/images";
import { AccentLine } from "./accent-line";
import { WaveLines } from "./wave-lines";

export function PageHeader({
  title,
  intro,
  image,
  phase = 0,
}: {
  title: string;
  intro: string;
  image: ImageKey;
  phase?: number;
}) {
  const photo = images[image];

  return (
    <section className="on-dark edge-bottom relative overflow-hidden bg-navy text-white">
      <WaveLines className="inset-x-0 bottom-0 h-3/4 w-full text-sky/45" phase={phase} />
      <div className="mx-auto grid max-w-7xl lg:min-h-[30rem] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 flex flex-col justify-center px-5 pt-28 pb-10 sm:px-8 lg:pt-32 lg:pb-28">
          <h1 className="max-w-xl text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.06] font-bold">{title}</h1>
          <AccentLine onDark className="mt-6" />
          <p className="mt-6 max-w-lg text-lg text-white/85">{intro}</p>
        </div>
      </div>
      <div className="clip-slash-left relative h-60 w-full sm:h-80 lg:absolute lg:top-20 lg:right-0 lg:bottom-0 lg:h-auto lg:w-[46%]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
