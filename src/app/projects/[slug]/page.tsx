import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { ProjectDetailClient } from "./ProjectDetailClient";
import type { Metadata } from "next";
import { ecosystemAppJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[slug];
  if (!project) return { title: "Project Not Found" };

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
  });
}

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) notFound();

  const app = ecosystemAppJsonLd(slug, project.description);

  return (
    <>
      {app && <JsonLd data={app} />}
      <ProjectDetailClient project={project} />
    </>
  );
}

