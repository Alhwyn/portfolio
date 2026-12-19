import { Plus_Jakarta_Sans } from "next/font/google";
import { HomePage } from "@/components/HomePage";
import { PersonIntro } from "@/components/PersonIntro";
import { WorkExperienceList } from "@/components/WorkExperienceList";
import { personFacts } from "@/lib/profile";
import { getProjectsForList, HOME_PROJECT_SLUGS } from "@/lib/projects";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sectionHeadingClass =
  "m-0 mb-4 text-sm font-medium tracking-tight text-neutral-900";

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
    <ul
      className={`${plusJakarta.className} m-0 max-w-[18rem] list-disc pl-4 text-xs leading-snug text-neutral-900`}
    >
      {personFacts.map((fact) => (
        <li key={fact}>{fact}</li>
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
