import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import { CaseStudy } from "@/components/CaseStudy";
import { getProject } from "@/lib/projects";

const project = getProject("patreon")!;

export const metadata: Metadata = {
  title: `${project.company} | ${profile.name}`,
  robots: { index: false },
};

export default function Page() {
  if (project.comingSoon) {
    return (
      <div className="study-placeholder">
        <p>Patreon</p>
        <h1>Coming soon</h1>
      </div>
    );
  }
  return <CaseStudy project={project} />;
}
