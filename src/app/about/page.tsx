import type { Metadata } from "next";
import { AboutArchive } from "@/components/AboutArchive";

export const metadata: Metadata = {
  title: "About — Mehul Negi | 概要",
  description:
    "Profile, engineering focus, GitHub achievements, and background of Mehul Negi — CS student and software developer based in Bangalore, India.",
};

export default function AboutPage() {
  return <AboutArchive />;
}
