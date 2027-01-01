import Image from "next/image";
import { images, type ImageKey } from "@/data/images";

function SquareFrame({
  image,
  sizes,
  accent,
}: {
  image: ImageKey;
  sizes: string;
  accent: string;
}) {
  const photo = images[image];
  return (
    <div className={`relative aspect-square w-full overflow-hidden rounded-md border-2 ${accent} bg-mist`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        quality={90}
        className="object-cover"
      />
    </div>
  );
}

/** One large square on the left and two smaller squares stacked on the right. */
export function SquareCollage({ main, top, bottom }: { main: ImageKey; top: ImageKey; bottom: ImageKey }) {
  return (
    <div className="mx-auto flex w-full max-w-[34rem] items-stretch gap-4">
      <div className="w-[58%] self-center">
        <SquareFrame
          image={main}
          sizes="(min-width: 1024px) 20rem, 55vw"
          accent="border-navy shadow-[0_18px_40px_-26px_rgb(10_31_68/0.55)]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4">
        <SquareFrame image={top} sizes="(min-width: 1024px) 14rem, 38vw" accent="border-blue" />
        <SquareFrame image={bottom} sizes="(min-width: 1024px) 14rem, 38vw" accent="border-green" />
      </div>
    </div>
  );
}
