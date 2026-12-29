"use client";

import { LayoutGrid, Search, Table2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  projectCategories,
  projectStatuses,
  projectYears,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";
import { ProjectCard, SubAssignments } from "./project-card";
import { StatusLabel } from "./status-label";

const PAGE_SIZE = 12;

type Filters = {
  query: string;
  status: ProjectStatus | "";
  category: ProjectCategory | "";
  year: string;
};

const noFilters: Filters = { query: "", status: "", category: "", year: "" };

const fieldClass =
  "h-12 w-full rounded-[3px] border border-[#7f8ea3] bg-white px-3.5 text-ink placeholder:text-[#5b6678]";

function matches(project: Project, { query, status, category, year }: Filters) {
  if (status && project.status !== status) return false;
  if (category && !project.categories.includes(category)) return false;
  if (year) {
    const [start, end] = project.years;
    if (Number(year) < start || Number(year) > end) return false;
  }

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;

  const text = [
    project.title,
    project.client,
    project.location,
    project.programme,
    project.duration,
    ...project.categories,
    ...(project.subAssignments ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return words.every((word) => text.includes(word));
}

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filters, setFilters] = useState(noFilters);
  const [view, setView] = useState<"grid" | "table">("grid");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const results = useMemo(() => projects.filter((project) => matches(project, filters)), [projects, filters]);
  const visible = view === "grid" ? results.slice(0, limit) : results;
  const filtered = Object.values(filters).some(Boolean);

  const update = (change: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...change }));
    setLimit(PAGE_SIZE);
  };

  const reset = () => {
    setFilters(noFilters);
    setLimit(PAGE_SIZE);
  };

  return (
    <div>
      <form
        role="search"
        aria-label="Projects"
        onSubmit={(event) => event.preventDefault()}
        className="grid gap-4 border border-line bg-mist p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-[1.6fr_1fr_1.4fr_0.8fr]"
      >
        <div>
          <label htmlFor="project-search" className="mb-1.5 block font-semibold text-navy">
            Search
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-blue"
            />
            <input
              id="project-search"
              type="search"
              value={filters.query}
              onChange={(event) => update({ query: event.target.value })}
              placeholder="Title, client or location"
              className={`${fieldClass} pl-11`}
            />
          </div>
        </div>
        <div>
          <label htmlFor="project-status" className="mb-1.5 block font-semibold text-navy">
            Status
          </label>
          <select
            id="project-status"
            value={filters.status}
            onChange={(event) => update({ status: event.target.value as Filters["status"] })}
            className={fieldClass}
          >
            <option value="">Any status</option>
            {projectStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="project-category" className="mb-1.5 block font-semibold text-navy">
            Category
          </label>
          <select
            id="project-category"
            value={filters.category}
            onChange={(event) => update({ category: event.target.value as Filters["category"] })}
            className={fieldClass}
          >
            <option value="">All categories</option>
            {projectCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="project-year" className="mb-1.5 block font-semibold text-navy">
            Year
          </label>
          <select
            id="project-year"
            value={filters.year}
            onChange={(event) => update({ year: event.target.value })}
            className={fieldClass}
          >
            <option value="">Any year</option>
            {projectYears.map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <p role="status" className="font-medium">
            {results.length === visible.length
              ? `${results.length} ${results.length === 1 ? "project" : "projects"}`
              : `Showing ${visible.length} of ${results.length} projects`}
          </p>
          {filtered ? (
            <button
              type="button"
              onClick={reset}
              className="min-h-11 font-semibold text-blue underline-offset-4 hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>
        <div role="group" aria-label="View" className="flex rounded-[3px] border-2 border-navy">
          {(
            [
              ["grid", "Grid", LayoutGrid],
              ["table", "Table", Table2],
            ] as const
          ).map(([value, label, Icon]) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className={`flex min-h-11 items-center gap-2 px-4 font-semibold transition-colors ${
                view === value ? "bg-navy text-white" : "bg-white text-navy hover:bg-mist"
              }`}
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-8 border border-dashed border-sky px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold text-navy">No projects match these filters</p>
          <p className="mt-2">Try a shorter search, or clear the filters to see all {projects.length} projects.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 min-h-12 rounded-[3px] bg-navy px-6 font-semibold text-white transition-colors hover:bg-blue"
          >
            Clear filters
          </button>
        </div>
      ) : null}

      {results.length > 0 && view === "grid" ? (
        <>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
          {results.length > visible.length ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setLimit((current) => current + PAGE_SIZE)}
                className="min-h-12 rounded-[3px] border-2 border-navy px-8 font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                Show more projects
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      {results.length > 0 && view === "table" ? (
        <>
          <table className="mt-8 hidden w-full border-collapse text-left text-[0.95rem] md:table">
            <caption className="sr-only">Projects with client, location, status and duration</caption>
            <thead>
              <tr className="bg-navy text-white">
                {["Title", "Client", "Location", "Status", "Duration"].map((heading) => (
                  <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((project) => (
                <tr key={project.id} className="border-b border-line align-top even:bg-mist">
                  <th scope="row" className="w-[38%] px-4 py-4 font-semibold text-navy">
                    {project.title}
                    <div className="font-normal text-ink">
                      <SubAssignments project={project} />
                    </div>
                  </th>
                  <td className="px-4 py-4">{project.client}</td>
                  <td className="px-4 py-4">{project.location}</td>
                  <td className="px-4 py-4">
                    <StatusLabel status={project.status} />
                  </td>
                  <td className="px-4 py-4 lg:whitespace-nowrap">{project.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-8 space-y-4 md:hidden">
            {results.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} showImage={false} />
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
