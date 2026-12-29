import { ChevronDown } from "lucide-react";
import { organogram, type OrgBranch } from "@/data/company";

const box = "relative border bg-white px-4 py-3 text-center text-[0.95rem] leading-snug";

function BranchRoles({ branch }: { branch: OrgBranch }) {
  if (branch.layout === "teams") {
    return (
      <div className="grid grid-cols-2 gap-2">
        {branch.teams.map((roles, team) => (
          <ol key={team}>
            {roles.map((role) => (
              <li key={role}>
                <span aria-hidden="true" className="mx-auto block h-6 w-px bg-sky" />
                <span className={`${box} flex min-h-16 items-center justify-center !px-2 border-line`}>{role}</span>
              </li>
            ))}
          </ol>
        ))}
      </div>
    );
  }

  return (
    <ul className="ml-4 border-l border-sky pt-2">
      {branch.roles.map((role, index) => (
        <li
          key={`${role}-${index}`}
          className="relative pt-4 pl-5 before:absolute before:top-[calc(50%+0.5rem)] before:left-0 before:h-px before:w-5 before:bg-sky last:after:absolute last:after:top-[calc(50%+0.5rem+1px)] last:after:bottom-0 last:after:-left-px last:after:w-px last:after:bg-mist"
        >
          <span className={`${box} block border-line text-left`}>{role}</span>
        </li>
      ))}
    </ul>
  );
}

/** Tree on large screens, accordion on small ones. Only one is ever exposed to assistive tech. */
export function Organogram() {
  const { head, branches } = organogram;

  return (
    <>
      <div className="hidden lg:block">
        <div className="flex flex-col items-center">
          <p className="min-w-64 bg-navy px-8 py-4 text-center font-display text-lg font-semibold text-white">{head}</p>
          <span aria-hidden="true" className="h-8 w-px bg-sky" />
        </div>
        <ul className="grid grid-cols-[1.4fr_1fr_1fr]">
          {branches.map((branch, index) => (
            <li key={branch.title} className="relative px-3 pt-8 xl:px-5">
              <span
                aria-hidden="true"
                className={`absolute top-0 h-px bg-sky ${
                  index === 0
                    ? "right-0 left-1/2"
                    : index === branches.length - 1
                      ? "right-1/2 left-0"
                      : "inset-x-0"
                }`}
              />
              <span aria-hidden="true" className="absolute top-0 left-1/2 h-8 w-px bg-sky" />
              <p className="flex min-h-[4.5rem] items-center justify-center border-t-4 border-green bg-white px-3 py-3 text-center font-display leading-snug font-semibold text-navy shadow-[0_0_0_1px_var(--color-line)]">
                {branch.title}
              </p>
              <BranchRoles branch={branch} />
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:hidden">
        <p className="bg-navy px-5 py-4 text-center font-display font-semibold text-white">{head}</p>
        <span aria-hidden="true" className="mx-auto block h-5 w-px bg-sky" />
        <div className="space-y-3">
          {branches.map((branch, index) => (
            <details
              key={branch.title}
              open={index === 0}
              className="group border border-t-4 border-line border-t-green bg-mist"
            >
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 bg-white px-5 py-3 font-display font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {branch.title}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-blue transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pt-1 pb-5">
                <BranchRoles branch={branch} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
