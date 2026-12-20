import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Leo Alavi, a Graduate Software Engineer in Sydney working across full-stack, applied AI and cloud.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactClient />;
}

