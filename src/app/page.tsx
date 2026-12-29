import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { AccentLine } from "@/components/ui/accent-line";
import { ButtonLink } from "@/components/ui/button-link";
import { CtaBanner } from "@/components/ui/cta-banner";
import { DiamondCluster } from "@/components/ui/diamond-cluster";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WaveLines } from "@/components/ui/wave-lines";
import { company, focusAreas, hero, introduction, stats } from "@/data/company";
import { images } from "@/data/images";
import { projectPhotosArePlaceholders, recentProjects } from "@/data/projects";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${company.name} | Water, Hydropower and Infrastructure Consultants, Peshawar`,
  description: company.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="on-dark edge-bottom relative isolate flex min-h-[min(92svh,52rem)] items-center overflow-hidden bg-navy text-white">
        <Image
          src={images.heroDam.src}
          alt={images.heroDam.alt}
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-[60%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-navy/75 lg:bg-transparent lg:bg-[linear-gradient(100deg,rgb(10_31_68/0.93)_30%,rgb(10_31_68/0.42)_78%)]"
        />
        <WaveLines className="inset-x-0 bottom-0 -z-10 h-1/2 w-full text-sky/60" lines={9} />
        <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-24 sm:px-8 lg:pb-32">
          <h1 className="max-w-4xl text-[clamp(2.1rem,5.4vw,4.1rem)] leading-[1.06] font-bold">
            {hero.heading}
          </h1>
          <AccentLine onDark className="mt-7" />
          <p className="mt-7 max-w-xl text-lg text-white/90 sm:text-xl">{hero.subheading}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/projects" variant="sky">
              View Projects
            </ButtonLink>
            <ButtonLink href="/contact" variant="outlineLight">
              Get in Touch
            </ButtonLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="focus-heading" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading id="focus-heading" title="Five focus areas" />
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {focusAreas.map((area, index) => (
            <li key={area.title}>
              <Reveal delay={index * 0.06} className="h-full">
                <Link href={area.href} className="group flex h-full gap-5 lg:flex-col">
                  <span className="clip-diamond grid size-20 shrink-0 place-items-center bg-navy text-white transition-colors duration-200 group-hover:bg-blue lg:size-24">
                    <area.icon aria-hidden="true" className="size-7 lg:size-8" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block font-display text-lg leading-snug font-semibold text-navy group-hover:text-blue">
                      {area.title}
                    </span>
                    <span className="mt-2 block">{area.summary}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="intro-heading" className="overflow-hidden bg-mist pt-16 pb-28 lg:pt-24 lg:pb-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <DiamondCluster main="bridge" top="survey" bottom="treatmentPlant" />
          </Reveal>
          <div>
            <SectionHeading id="intro-heading" title="An engineering consultancy based in Peshawar">
              <p>{introduction.lead}</p>
            </SectionHeading>
            <p className="mt-5 max-w-2xl">{introduction.body[1]}</p>
            <ButtonLink href="/about" variant="outline" className="mt-8">
              Read more
              <span className="sr-only">about {company.name}</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-label="Key figures"
        className="on-dark edge-both relative z-10 -my-[4vw] overflow-hidden bg-navy text-white"
      >
        <WaveLines className="inset-0 size-full text-sky/35" phase={1.8} />
        <dl className="relative mx-auto grid max-w-7xl gap-10 px-5 py-[calc(4vw+3.5rem)] sm:grid-cols-3 sm:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-l-2 border-sky pl-6">
              <dt className="mt-1 text-lg text-white/85">{stat.label}</dt>
              <dd className="font-display text-5xl leading-none font-bold tracking-tight lg:text-6xl">
                {stat.prefix ? <span className="mr-2 text-2xl font-semibold lg:text-3xl">{stat.prefix}</span> : null}
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="services-heading" className="pt-32 pb-16 lg:pt-44 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading id="services-heading" title="Services from feasibility to construction supervision" />
            <div className="clip-slash relative mt-10 aspect-[5/4] w-full max-w-lg">
              <Image
                src={images.engineeringPlans.src}
                alt={images.engineeringPlans.alt}
                fill
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <ul className="border-t border-line">
              {services.map((service) => (
                <li key={service.slug} className="border-b border-line">
                  <Link
                    href={`/services#${service.slug}`}
                    className="group grid grid-cols-[2rem_1fr_1.25rem] items-start gap-x-4 py-6 transition-colors hover:bg-mist sm:px-4"
                  >
                    <service.icon aria-hidden="true" className="mt-0.5 size-6 text-blue" strokeWidth={1.7} />
                    <span>
                      <span className="block font-display text-lg leading-snug font-semibold text-navy">
                        {service.title}
                      </span>
                      <span className="mt-1.5 block">{service.description}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 size-5 text-blue transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/services" className="mt-8">
              View all services
            </ButtonLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="projects-heading" title="Recent projects" />
            <ButtonLink href="/projects" variant="outline">
              View all projects
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project, index) => (
              <li key={project.id}>
                <Reveal className="h-full" delay={(index % 3) * 0.07} lift>
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
          {projectPhotosArePlaceholders ? (
            <p className="mt-6 text-sm">Photos are illustrative and do not show the listed projects.</p>
          ) : null}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
