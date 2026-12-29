"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Reveal } from "@/components/ui/reveal";
import type { TeamMember } from "@/data/team";

export type TeamCardMember = TeamMember & { photo: string | null };

const tones = ["bg-navy", "bg-blue", "bg-green"];

function Portrait({ member, tone, className }: { member: TeamCardMember; tone: string; className: string }) {
  return (
    <div className={`relative grid shrink-0 place-items-center overflow-hidden ${member.photo ? "rounded-full" : "clip-diamond"} ${tone} ${className}`}>
      {member.photo ? (
        <Image src={member.photo} alt="" fill sizes="12rem" className="object-cover object-top" />
      ) : (
        <span aria-hidden="true" className="font-display text-4xl font-semibold tracking-wide text-white">
          {member.initials}
        </span>
      )}
    </div>
  );
}

export function TeamGrid({ members }: { members: TeamCardMember[] }) {
  // The member stays selected while the dialog fades out, so its content doesn't vanish early.
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const selected = members[selectedIndex];

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {members.map((member, index) => (
          <li key={member.slug}>
            <Reveal className="h-full" delay={(index % 4) * 0.06} lift>
              <article className="flex h-full flex-col border border-line bg-white p-6">
                <Portrait member={member} tone={tones[index % tones.length]} className="size-36" />
                <h2 className="mt-6 text-xl leading-snug font-semibold tracking-normal text-navy">{member.name}</h2>
                <p className="mt-2 leading-snug font-medium text-blue">{member.roles.join(" / ")}</p>
                <p className="mt-3 mb-6">{member.summary}</p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setSelectedIndex(index);
                    setOpen(true);
                  }}
                  className="mt-auto min-h-11 w-full rounded-[3px] border-2 border-navy px-4 py-2 font-semibold text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
                >
                  View profile
                  <span className="sr-only"> of {member.name}</span>
                </button>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        labelledBy="profile-name"
        className="modal m-auto max-h-[calc(100dvh-2rem)] w-[min(44rem,calc(100vw-2rem))] max-w-none overflow-y-auto bg-white p-0 text-ink"
      >
        <div className="relative p-6 sm:p-10">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-3 right-3 z-10 grid size-11 place-items-center text-navy hover:bg-mist"
          >
            <X aria-hidden="true" className="size-6" />
            <span className="sr-only">Close profile</span>
          </button>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Portrait member={selected} tone={tones[selectedIndex % tones.length]} className="size-32" />
            <div className="sm:pr-8">
              <h2 id="profile-name" className="text-2xl leading-tight font-bold text-navy">
                {selected.name}
              </h2>
              <p className="mt-2 font-medium text-blue">{selected.roles.join(" / ")}</p>
            </div>
          </div>
          <div className="mt-8 space-y-6 border-t border-line pt-6">
            <div>
              <h3 className="font-semibold text-navy">Experience</h3>
              {selected.profile.map((line) => (
                <p key={line} className="mt-2">
                  {line}
                </p>
              ))}
            </div>
            {selected.education ? (
              <div>
                <h3 className="font-semibold text-navy">Qualifications</h3>
                <ul className="mt-2 space-y-1">
                  {selected.education.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {selected.tools ? (
              <div>
                <h3 className="font-semibold text-navy">Software</h3>
                <p className="mt-2">{selected.tools.join(", ")}</p>
              </div>
            ) : null}
          </div>
        </div>
      </Modal>
    </>
  );
}
