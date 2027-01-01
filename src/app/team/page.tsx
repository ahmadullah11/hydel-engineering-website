import { Organogram } from "@/components/about/organogram";
import { TeamGrid } from "@/components/team/team-grid";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { team } from "@/data/team";
import { publicFileExists } from "@/lib/public-file";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Team",
  description:
    "Meet the eight key experts at Hydel Engineering Co. in hydropower, hydrology, drainage, structures, disaster management and finance.",
  path: "/team",
});

export default function TeamPage() {
  const members = team.map((member) => {
    const file = `images/team/${member.slug}.jpg`;
    return { ...member, photo: publicFileExists(file) ? `/${file}` : null };
  });

  return (
    <>
      <PageHeader
        title="Team"
        intro="Eight key experts in hydropower, hydrology, water supply, structures, disaster management and finance."
        image="engineeringPlans"
        phase={2}
      />
      <section aria-label="Key experts" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <TeamGrid members={members} />
      </section>
      <section aria-labelledby="team-organogram" className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="team-organogram" title="Organogram">
            <p>How our technical, water and sanitation, and administration teams are connected.</p>
          </SectionHeading>
          <div className="mt-12">
            <Organogram />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
