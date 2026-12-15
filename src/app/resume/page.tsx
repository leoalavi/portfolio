import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ResumeClient } from "./ResumeClient";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Leo Alavi, Software Engineer: full-stack, AI and cloud. Bachelor of Information Technology, Macquarie University, 2026.",
  path: "/resume",
});

export default function ResumePage() {
  return <ResumeClient />;
}
