import type { Metadata } from "next";
import { OpenSourceArchive } from "@/components/OpenSourceArchive";

export const metadata: Metadata = {
  title: "Open Source — Mehul Negi | 貢献記録",
  description:
    "All 14 merged open-source pull requests by Mehul Negi across freeCodeCamp, stdlib-js, Cotal-AI, Hebbian-Robotics, and community repositories.",
};

export default function OpenSourcePage() {
  return <OpenSourceArchive />;
}
