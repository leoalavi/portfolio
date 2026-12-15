import type { Metadata } from "next";
import { ResumeClient } from "./ResumeClient";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Leo Alavi, Software Engineer: full-stack, AI and cloud. Bachelor of Information Technology, Macquarie University, 2026.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: "Resume | Leo Alavi",
    description:
      "Software engineering resume with projects, skills, experience, education and PDF download.",
  },
};

export default function ResumePage() {
  return <ResumeClient />;
}
