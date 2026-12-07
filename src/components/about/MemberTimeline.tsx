"use client";

import Image from "next/image";
import { useState } from "react";
import type { CohortGroup, MemberItem } from "@/types/about";

function MemberAvatarCard({ member }: { member: MemberItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="group relative flex flex-col items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${member.name} - ${member.role}`}
        style={{ backgroundColor: member.accentColor }}
        className="relative m-2 flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-full text-xl font-bold text-white shadow-md ring-2 ring-bg-light transition-transform duration-200 hover:scale-105 sm:m-3 sm:h-24 sm:w-24"
      >
        {member.avatar ? (
          <Image
            src={member.avatar}
            alt={member.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        ) : (
          <span>{member.initials}</span>
        )}
      </button>

      {/* Tooltip on hover / tap */}
      <div
        className={`pointer-events-none absolute -top-14 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-black/5 bg-bg-light px-3 py-1.5 text-center shadow-lg transition-all duration-150 dark:border-gray-700 ${
          open ? "visible opacity-100 -translate-y-1" : "invisible opacity-0"
        }`}
      >
        <div className="text-xs font-bold text-text-dark">{member.name}</div>
        <div className="text-[11px] text-text">{member.role}</div>
      </div>

      <span className="mt-1 text-center text-xs font-medium text-text-semidark sm:hidden">
        {member.name}
      </span>
    </div>
  );
}

export function MemberTimeline({ cohorts }: { cohorts: CohortGroup[] }) {
  return (
    <div className="mx-auto mt-10 flex max-w-[767px] flex-col items-center">
      {cohorts.map((group) => (
        <div key={group.cohort} className="mt-10 w-full">
          <div className="-ml-[15px] flex items-center">
            <div className="rounded-full bg-bg text-primary">
              <svg
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="ml-7 text-3xl font-bold text-text-semidark sm:text-4xl">
              {group.cohort}
            </div>
          </div>

          <div className="flex items-stretch">
            <div className="-my-2 w-0.5 rounded-full bg-gradient-to-b from-primary via-primary-to to-primary-to/0" />
            <div className="ml-5 mt-5 flex flex-1 flex-wrap pb-4 sm:ml-7">
              {group.members.map((member) => (
                <MemberAvatarCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
