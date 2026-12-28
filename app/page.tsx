import { Fragment } from "react";
import { HomePage } from "@/components/HomePage";
import { PersonIntro } from "@/components/PersonIntro";
import { WorkExperienceList } from "@/components/WorkExperienceList";
import {
  personFacts,
  personFactText,
  type PersonFact,
} from "@/lib/profile";
import { getProjectsForList, HOME_PROJECT_SLUGS } from "@/lib/projects";

const sectionHeadingClass =
  "m-0 mb-4 text-sm font-medium tracking-tight text-neutral-900";

const inlineLinkClass =
  "text-neutral-900 underline decoration-neutral-900/35 underline-offset-2 transition-opacity hover:opacity-60";

function renderPersonFact(fact: PersonFact) {
  if (typeof fact === "string") return fact;

  return fact.map((segment, index) => {
    switch (segment.type) {
      case "text":
        return <Fragment key={index}>{segment.text}</Fragment>;
      case "link":
        return (
          <a
            key={index}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLinkClass}
          >
            {segment.label}
          </a>
        );
      default: {
        const exhaustive: never = segment;
        return exhaustive;
      }
    }
  });
}

export default function Home() {
  const projects = getProjectsForList(HOME_PROJECT_SLUGS);

  const workSection = (
    <section id="work" aria-labelledby="work-heading">
      <h2 id="work-heading" className={sectionHeadingClass}>
        Work
      </h2>
      <WorkExperienceList />
    </section>
  );

  const bioSection = (
    <ul className="m-0 max-w-[18rem] list-disc space-y-2.5 pl-4 text-[13px] leading-[1.55] text-neutral-800 marker:text-neutral-900/35">
      {personFacts.map((fact) => (
        <li key={personFactText(fact)} className="text-pretty">
          {renderPersonFact(fact)}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <PersonIntro />
      <HomePage
        projects={projects}
        workSection={workSection}
        bioSection={bioSection}
      />
    </>
  );
}
