import { ArrowUpRight, Braces, Code2, CodeXml, Terminal } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { codingProfiles } from "@/data/coding-profiles";
import type { CodingProfileId } from "@/types/portfolio";

const profileIcons: Record<CodingProfileId, typeof Code2> = {
  leetcode: Code2,
  codeforces: Terminal,
  codechef: Braces,
  codelab: CodeXml,
};

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="py-12">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Find me online" title="Coding Profiles" />

        <p className="mx-auto max-w-2xl text-center text-muted-foreground">
          Explore my coding profiles and problem-solving journey across
          different platforms.
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {codingProfiles.map((profile) => {
            const Icon = profileIcons[profile.id];

            return (
              <li key={profile.id}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${profile.name} profile in a new tab`}
                  className="group relative flex h-full flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm transition-all duration-200 motion-reduce:transition-none hover:-translate-y-0.5 hover:border-primary hover:shadow-md motion-reduce:hover:translate-y-0 sm:p-6"
                >
                  <ArrowUpRight
                    aria-hidden="true"
                    className="absolute top-3 right-3 size-4 text-muted-foreground transition-colors duration-200 group-hover:text-primary motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-semibold sm:text-base">
                    {profile.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
