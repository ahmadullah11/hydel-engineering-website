"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import type { GalleryItem } from "@/data/company";
import { images } from "@/data/images";

const controlClass =
  "grid size-12 place-items-center rounded-[3px] text-white transition-colors hover:bg-white/15";

export function FieldGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const current = items[index];

  const step = (change: number) => setIndex((value) => (value + change + items.length) % items.length);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((item, itemIndex) => {
          const wide = itemIndex === 0 || itemIndex === items.length - 1 || itemIndex === 3 || itemIndex === 4;
          return (
            <li key={item.title} className={wide ? "col-span-2" : ""}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setIndex(itemIndex);
                  setOpen(true);
                }}
                className="group relative block h-52 w-full overflow-hidden bg-navy text-left sm:h-72"
              >
                <Image
                  src={images[item.image].src}
                  alt={images[item.image].alt}
                  fill
                  sizes={wide ? "(min-width: 1024px) 40rem, 100vw" : "(min-width: 1024px) 20rem, 50vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_31_68/0.92),rgb(10_31_68/0.05)_65%)]"
                />
                <span className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-5">
                  <span className="block leading-snug font-semibold sm:text-lg">{item.title}</span>
                  {item.placeholder ? <span className="mt-0.5 block text-sm text-white/90">Placeholder photo</span> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label="Field work photos"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="modal on-dark m-auto w-[min(68rem,calc(100vw-1.5rem))] max-w-none bg-navy p-0 text-white"
      >
        <div className="relative h-[min(68dvh,42rem)] w-full bg-black/30">
          <Image
            key={current.image}
            src={images[current.image].src}
            alt={images[current.image].alt}
            fill
            loading="eager"
            sizes="(min-width: 1100px) 68rem, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 p-3 sm:px-6 sm:py-4">
          <p aria-live="polite" className="min-w-0 basis-full sm:flex-1 sm:basis-auto">
            <span className="block font-semibold">{current.title}</span>
            <span className="block text-sm text-white/80">
              {index + 1} of {items.length}
              {current.placeholder ? ", placeholder photo" : ""}
            </span>
          </p>
          <div className="ml-auto flex gap-1">
            <button type="button" onClick={() => step(-1)} className={controlClass}>
              <ChevronLeft aria-hidden="true" className="size-6" />
              <span className="sr-only">Previous photo</span>
            </button>
            <button type="button" onClick={() => step(1)} className={controlClass}>
              <ChevronRight aria-hidden="true" className="size-6" />
              <span className="sr-only">Next photo</span>
            </button>
            <button type="button" onClick={() => setOpen(false)} className={controlClass}>
              <X aria-hidden="true" className="size-6" />
              <span className="sr-only">Close photos</span>
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
