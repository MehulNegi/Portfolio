import type { Metadata } from "next";
import { ProjectsPageV3 } from "@/components/ProjectsPageV3";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Eight verified software engineering projects across browser runtimes, event-driven backends, GraphQL interfaces, CLI tooling, and AI labs.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsPageV3 />;
}
