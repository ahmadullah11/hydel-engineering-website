import type { ProjectStatus } from "@/data/projects";

export function StatusLabel({ status }: { status: ProjectStatus }) {
  const done = status === "Completed";
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap ${done ? "text-green" : "text-blue"}`}
    >
      <span
        aria-hidden="true"
        className={`size-2.5 rotate-45 ${done ? "bg-green" : "border-2 border-blue"}`}
      />
      {status}
    </span>
  );
}
