import Image from "next/image";
import { images, type ImageKey } from "@/data/images";

function Diamond({ image, className, sizes }: { image: ImageKey; className: string; sizes: string }) {
  const photo = images[image];
  return (
    <div className={`clip-diamond absolute aspect-square ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} quality={90} className="object-cover" />
    </div>
  );
}

/** One large and two small diamond frames that share their diagonal edges. */
export function DiamondCluster({ main, top, bottom }: { main: ImageKey; top: ImageKey; bottom: ImageKey }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        className="absolute inset-0 size-full text-sky"
      >
        <path d="M34 11 L73 50 L34 89 L-5 50 Z" stroke="currentColor" strokeWidth={0.25} />
        <path d="M78 2 L98 22" stroke="var(--color-green)" strokeWidth={0.8} />
        <path d="M78 98 L98 78" stroke="var(--color-navy)" strokeWidth={0.8} />
      </svg>
      <Diamond image={main} className="top-[14%] left-0 w-[72%]" sizes="(min-width: 1024px) 24rem, 70vw" />
      <Diamond image={top} className="top-[2%] left-[56%] w-[42%]" sizes="(min-width: 1024px) 15rem, 42vw" />
      <Diamond image={bottom} className="top-[56%] left-[56%] w-[42%]" sizes="(min-width: 1024px) 15rem, 42vw" />
    </div>
  );
}
