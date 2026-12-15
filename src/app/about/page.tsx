import type { Metadata } from "next";
import { pageMetadata, profilePageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Leo Alavi, a Software Engineer in Sydney and Information Technology graduate from Macquarie University, working across full-stack, AI and cloud.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageJsonLd("/about")} />
      <AboutClient />
    </>
  );
}
