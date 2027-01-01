import { CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import { images } from "@/data/images";
import type { Project } from "@/data/projects";
import { StatusLabel } from "./status-label";

export function ProjectCard({ project, showImage = true }: { project: Project; showImage?: boolean }) {
  const photo = images[project.image];

  return (
    <article className="group flex h-full flex-col border border-line bg-white transition-colors duration-200 hover:border-sky">
      {showImage ? (
        <div className="clip-corner relative aspect-[16/10] overflow-hidden bg-mist">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
            quality={90}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <StatusLabel status={project.status} />
        <h3 className="mt-3 text-lg leading-snug font-semibold text-navy">{project.title}</h3>
        <p className="mt-2">{project.client}</p>
        {project.programme ? <p className="mt-2 text-sm text-ink/80">{project.programme}</p> : null}
        <SubAssignments project={project} />
        <dl className="mt-auto space-y-1.5 pt-5 text-[0.95rem]">
          <div className="flex gap-2.5">
            <dt>
              <MapPin aria-hidden="true" className="mt-1 size-4 text-blue" />
              <span className="sr-only">Location</span>
            </dt>
            <dd>{project.location}</dd>
          </div>
          <div className="flex gap-2.5">
            <dt>
              <CalendarDays aria-hidden="true" className="mt-1 size-4 text-blue" />
              <span className="sr-only">Duration</span>
            </dt>
            <dd>{project.duration}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function SubAssignments({ project }: { project: Project }) {
  if (!project.subAssignments) return null;
  return (
    <details className="mt-3">
      <summary className="w-fit py-1 text-sm font-semibold text-blue">
        {project.subAssignments.length} sub-assignments
      </summary>
      <ul className="mt-2 space-y-1.5 border-l-2 border-sky pl-4 text-sm">
        {project.subAssignments.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
