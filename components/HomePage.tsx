"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import {
  ProjectList,
  type ProjectListItem,
} from "@/components/ProjectList";

const ProjectPreview = dynamic(() => import("@/components/ProjectPreview"), {
  ssr: false,
});

const prefetchProjectPreview = () => {
  void import("@/components/ProjectPreview");
};

type HomePageProps = {
  projects: ProjectListItem[];
  workSection: ReactNode;
  bioSection: ReactNode;
};

const sectionHeadingClass =
  "m-0 mb-4 text-sm font-medium tracking-tight text-neutral-900";

export function HomePage({
  projects,
  workSection,
  bioSection,
}: HomePageProps) {
  const [selected, setSelected] = useState<ProjectListItem | null>(null);

  return (
    <main className="relative flex flex-1 items-center gap-10 px-6 pb-24 sm:gap-14 sm:px-10 lg:px-16">
      <div className="relative z-10 w-full max-w-[18rem] shrink-0">
        <div className="flex flex-col gap-y-10">
          {workSection}

          <section id="projects" aria-labelledby="projects-heading">
            <h2 id="projects-heading" className={sectionHeadingClass}>
              Projects
            </h2>
            <ProjectList
              projects={projects}
              activeId={selected?.id ?? null}
              onProjectHover={prefetchProjectPreview}
              onProjectSelect={(project) =>
                setSelected((current) =>
                  current?.id === project.id ? null : project,
                )
              }
            />
          </section>

          {bioSection}
        </div>
      </div>

      <div
        aria-hidden={!selected}
        className="flex min-w-0 flex-1 items-center justify-center"
      >
        {selected &&
        (selected.previewSrc || (selected.previewImages?.length ?? 0) > 0) ? (
          <ProjectPreview project={selected} />
        ) : null}
      </div>
    </main>
  );
}
