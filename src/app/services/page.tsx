import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Hydrological studies, water supply and drainage design, treatment plants, master planning, roads, dams and hydropower, surveys and project execution.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Eight services covering water, energy, roads and buildings, from first survey to construction supervision."
        image="survey"
        phase={1.2}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[17rem_1fr] lg:gap-16 lg:py-24">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 border-l border-line">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="-ml-px block border-l-2 border-transparent py-2.5 pl-5 leading-snug font-medium hover:border-blue hover:text-blue"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16 lg:space-y-20">
          {services.map((service) => (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid items-start gap-7 md:grid-cols-[0.85fr_1fr] md:gap-10"
            >
              <Reveal>
                <div className="clip-slash relative aspect-[4/3]">
                  <Image
                    src={images[service.image].src}
                    alt={images[service.image].alt}
                    fill
                    sizes="(min-width: 1024px) 26rem, (min-width: 768px) 42vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <div>
                <service.icon aria-hidden="true" className="size-8 text-blue" strokeWidth={1.6} />
                <h2
                  id={`${service.slug}-title`}
                  className="mt-3 text-[clamp(1.4rem,2.4vw,1.75rem)] leading-tight font-bold text-navy"
                >
                  {service.title}
                </h2>
                <p className="mt-3 text-lg">{service.description}</p>
                {service.groups ? (
                  <dl className="mt-5 space-y-4">
                    {service.groups.map((group) => (
                      <div key={group.label}>
                        <dt className="font-semibold text-navy">{group.label}</dt>
                        <dd className="mt-1">{group.items.join(", ")}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-blue underline-offset-4 hover:underline"
                >
                  Ask about this service
                  <span className="sr-only">: {service.title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBanner />
    </>
  );
}
