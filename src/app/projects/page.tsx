import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ProjectsClient } from "./ProjectsClient";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Full-stack web, Flutter mobile and applied AI projects by Sydney-based software engineer Leo Alavi.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}

