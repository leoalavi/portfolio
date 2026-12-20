import type { Metadata } from "next";
import { pageMetadata, profilePageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Leo Alavi, a Graduate Software Engineer in Sydney who studied Information Technology at Macquarie University, working across full-stack, applied AI and cloud.",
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
