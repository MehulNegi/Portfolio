import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects — Mehul Negi | 制作物一覧",
  description:
    "Full catalog of Mehul Negi's featured projects, hackathon builds, and browser-native AI/LLM experiments.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
