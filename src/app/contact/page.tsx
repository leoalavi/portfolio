import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Leo Alavi, a Software Engineer in Sydney, about graduate and junior software engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactClient />;
}

