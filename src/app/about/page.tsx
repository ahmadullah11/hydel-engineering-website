import Image from "next/image";
import { Organogram } from "@/components/about/organogram";
import { CtaBanner } from "@/components/ui/cta-banner";
import { DiamondCluster } from "@/components/ui/diamond-cluster";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WaveLines } from "@/components/ui/wave-lines";
import {
  climateChange,
  equipment,
  hydropower,
  introduction,
  registrations,
  urbanPortfolio,
} from "@/data/company";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Hydel Engineering Co. is a Peshawar consultancy working since 2011 in water supply, sanitation, drainage, hydropower and climate change studies.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Hydel Engineering Co."
        intro="A Peshawar consultancy for water, hydropower, infrastructure and climate change studies, working since 2011."
        image="riverValley"
        phase={0.6}
      />

      <section aria-labelledby="introduction" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <SectionHeading id="introduction" title="Introduction" />
            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-navy">{introduction.lead}</p>
            {introduction.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-5 max-w-2xl">
                {paragraph}
              </p>
            ))}
          </div>
          <Reveal>
            <DiamondCluster main="treatmentPlant" top="engineeringPlans" bottom="riverBridge" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="urban" className="bg-mist pt-16 pb-28 lg:pt-24 lg:pb-40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHeading id="urban" title="Urban infrastructure portfolio">
              <p>{urbanPortfolio.text}</p>
            </SectionHeading>
            <h3 className="mt-8 font-semibold text-navy">Modelling software</h3>
            <p className="mt-1">{urbanPortfolio.tools.join(", ")}</p>
          </div>
          <ul className="self-start border-t border-line">
            {urbanPortfolio.schemes.map((scheme) => (
              <li
                key={scheme.name}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4"
              >
                <span className="font-display text-lg font-semibold text-navy">{scheme.name}</span>
                {scheme.place ? <span>{scheme.place}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="hydropower"
        className="on-dark edge-both relative z-10 -my-[4vw] overflow-hidden bg-navy text-white"
      >
        <Image src={images.damRelease.src} alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <WaveLines className="inset-x-0 bottom-0 h-1/2 w-full text-sky/40" phase={2.4} />
        <div className="relative mx-auto max-w-7xl px-5 py-[calc(4vw+4rem)] sm:px-8 lg:py-[calc(4vw+5.5rem)]">
          <SectionHeading id="hydropower" title="Hydropower" onDark>
            <p>{hydropower.text}</p>
          </SectionHeading>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {hydropower.stations.map((station) => (
              <div key={station.name} className="border-l-2 border-sky pl-6">
                <dt className="font-display text-2xl font-semibold">{station.name}</dt>
                <dd className="mt-1 text-lg text-white/90">{station.capacity ?? "Hydropower project"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="climate" className="pt-32 pb-16 lg:pt-44 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="clip-slash relative aspect-[4/3]">
              <Image
                src={images.mountainStream.src}
                alt={images.mountainStream.alt}
                fill
                sizes="(min-width: 1024px) 38rem, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <SectionHeading id="climate" title="Climate change">
            {climateChange.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
          </SectionHeading>
        </div>
      </section>

      <section aria-labelledby="organogram" className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="organogram" title="Organogram" />
          <div className="mt-12">
            <Organogram />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-24">
        <div>
          <SectionHeading id="equipment" title="Equipment and safety resources" />
          <table aria-labelledby="equipment" className="mt-10 w-full text-left">
            <thead>
              <tr className="bg-navy text-white">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Item
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Quantity
                </th>
              </tr>
            </thead>
            <tbody>
              {equipment.map((row) => (
                <tr key={row.item} className="border-b border-line even:bg-mist">
                  <th scope="row" className="px-5 py-3 font-normal">
                    {row.item}
                  </th>
                  <td className="px-5 py-3 text-right font-semibold text-navy tabular-nums">{row.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <SectionHeading title="Registrations" />
          <ul className="mt-10 grid max-w-md gap-4">
            {registrations.map((registration) => (
              <li
                key={registration.name}
                className="flex h-28 items-center justify-center border border-line bg-white px-6 py-4"
              >
                <Image
                  src={registration.logo}
                  alt={`${registration.name} – ${registration.fullName}`}
                  width={registration.width}
                  height={registration.height}
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  className="max-h-16 w-auto max-w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
