import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { getProject } from "@/lib/projects";

const project = getProject("self-serve-email-imports")!;

export const metadata: Metadata = {
  title: "Patreon — Coming soon",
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
