import { FieldGallery } from "@/components/projects/field-gallery";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { CtaBanner } from "@/components/ui/cta-banner";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { fieldWork } from "@/data/company";
import { projectPhotosArePlaceholders, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Water supply, sanitation, flood, hydropower and infrastructure projects by Hydel Engineering Co. across Pakistan, searchable by status, category and year.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="Water supply, sanitation, flood, hydropower and infrastructure assignments, from 2012 to today."
        image="bridge"
        phase={2.8}
      />

      <section aria-labelledby="project-list" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <h2 id="project-list" className="sr-only">
          Project list
        </h2>
        <ProjectsExplorer projects={projects} />
        {projectPhotosArePlaceholders ? (
          <p className="mt-8 text-sm">Photos are illustrative and do not show the listed projects.</p>
        ) : null}
      </section>

      <section aria-labelledby="field-work" className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="field-work" title="Field Work" />
          <div className="mt-12">
            <FieldGallery items={fieldWork} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
