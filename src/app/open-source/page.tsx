import type { Metadata } from "next";
import { OpenSourcePageV3 } from "@/components/OpenSourcePageV3";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "14 verified merged pull requests by Mehul Pundir Negi across Cotal-AI, Hebbian-Robotics, stdlib-js, freeCodeCamp, and community repositories.",
  alternates: { canonical: "/open-source" },
};

export default function OpenSourcePage() {
  return <OpenSourcePageV3 />;
}
