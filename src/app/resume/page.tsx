import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ResumeClient } from "./ResumeClient";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Leo Alavi, Graduate Software Engineer: full-stack, applied AI and cloud. Information Technology, Macquarie University.",
  path: "/resume",
});

export default function ResumePage() {
  return <ResumeClient />;
}
