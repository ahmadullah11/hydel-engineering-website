import { organogram, type OrgBranch } from "@/data/company";

const box = "relative z-10 border border-line bg-white px-4 py-3 text-center text-[0.95rem] leading-snug";

function TeamsRoles({ teams }: { teams: string[][] }) {
  return (
    <div className="w-full">
      <div aria-hidden="true" className="relative h-5 w-full">
        <span className="absolute top-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-sky" />
        <span className="absolute top-2.5 right-1/4 left-1/4 h-px bg-sky" />
        <span className="absolute top-2.5 left-1/4 h-2.5 w-px -translate-x-1/2 bg-sky" />
        <span className="absolute top-2.5 left-3/4 h-2.5 w-px -translate-x-1/2 bg-sky" />
      </div>
      <div className="grid grid-cols-2">
        {teams.map((roles, team) => (
          <ol key={team} className="px-1.5">
            {roles.map((role, index) => (
              <li key={`${role}-${index}`}>
                {index > 0 ? <span aria-hidden="true" className="mx-auto block h-6 w-px bg-sky" /> : null}
                <span className={`${box} flex min-h-16 items-center justify-center !px-2`}>{role}</span>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </div>
  );
}

function ListRoles({ roles }: { roles: string[] }) {
  return (
    <div className="relative w-full">
      <span aria-hidden="true" className="absolute top-0 left-1/2 h-4 w-px -translate-x-1/2 bg-sky" />
      <span aria-hidden="true" className="absolute top-4 right-1/2 left-3 h-px bg-sky" />
      <ul className="mt-4 space-y-3">
        {roles.map((role, index) => {
          const last = index === roles.length - 1;
          return (
            <li key={`${role}-${index}`} className="flex">
              <span aria-hidden="true" className="relative w-6 shrink-0">
                <span
                  className={`absolute top-0 left-3 w-px -translate-x-1/2 bg-sky ${last ? "h-1/2" : "-bottom-3"}`}
                />
                <span className="absolute top-1/2 right-0 left-3 h-px -translate-y-1/2 bg-sky" />
              </span>
              <span className={`${box} flex-1 text-left`}>{role}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function BranchRoles({ branch }: { branch: OrgBranch }) {
  if (branch.layout === "teams") {
    return <TeamsRoles teams={branch.teams} />;
  }

  return <ListRoles roles={branch.roles} />;
}

/** Desktop tree with a stacked, spine-connected version on small screens. */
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
            <li key={branch.title} className="relative flex flex-col items-center px-3 pt-8 xl:px-5">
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
              <span aria-hidden="true" className="absolute top-0 left-1/2 h-8 w-px -translate-x-1/2 bg-sky" />
              <div className="relative z-10 flex min-h-[4.5rem] w-full items-center justify-center border-t-4 border-green bg-white px-3 py-3 text-center font-display leading-snug font-semibold text-navy shadow-[0_0_0_1px_var(--color-line)]">
                {branch.title}
              </div>
              <BranchRoles branch={branch} />
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:hidden">
        <div className="flex flex-col items-center">
          <p className="w-full max-w-xs bg-navy px-5 py-4 text-center font-display font-semibold text-white">{head}</p>
          <span aria-hidden="true" className="h-6 w-px bg-sky" />
        </div>
        <div className="relative">
          <span aria-hidden="true" className="absolute top-0 right-1/2 left-3 h-px bg-sky" />
          <ul className="space-y-4">
            {branches.map((branch, index) => {
              const last = index === branches.length - 1;
              return (
                <li key={branch.title} className="flex">
                  <span aria-hidden="true" className="relative w-6 shrink-0">
                    <span
                      className={`absolute top-0 left-3 w-px -translate-x-1/2 bg-sky ${last ? "h-7" : "-bottom-4"}`}
                    />
                    <span className="absolute top-7 right-0 left-3 h-px bg-sky" />
                  </span>
                  <div className="relative min-w-0 flex-1 border border-line bg-white">
                    <p className="flex min-h-14 items-center justify-center border-t-4 border-b border-green border-b-line px-3 py-2.5 text-center font-display leading-snug font-semibold text-navy">
                      {branch.title}
                    </p>
                    <div className="px-3 pb-5 sm:px-4">
                      <BranchRoles branch={branch} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
