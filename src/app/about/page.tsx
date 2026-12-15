import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Leo Alavi, a Software Engineer in Sydney and Information Technology graduate from Macquarie University, working across full-stack, AI and cloud.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Leo Alavi",
    description:
      "Software Engineer in Sydney working across full-stack, AI and cloud. Co-founder of Syllabus Sync.",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
