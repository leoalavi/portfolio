import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";

export const SITE_TITLE = "Leo Alavi | Software Engineer | Full-Stack, AI & Cloud";
export const SITE_DESCRIPTION =
  "Leo Alavi is a Software Engineer in Sydney working across full-stack, AI and cloud technologies. Information Technology graduate from Macquarie University.";

export const PROFILE_IMAGE = "/leo-alavi.jpg";
export const PROFILE_IMAGE_ALT =
  "Leo Alavi – Software Engineer in Sydney, Australia";

const PERSON_ID = `${SITE_URL}/#person`;

/**
 * Metadata for one page. Next.js merges `openGraph`, `twitter` and `alternates`
 * shallowly, so each page needs the whole object or it loses the parent's
 * image and inherits the parent's canonical URL.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | Leo Alavi` : SITE_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [
        { url: PROFILE_IMAGE, width: 400, height: 400, alt: PROFILE_IMAGE_ALT },
      ],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [{ url: PROFILE_IMAGE, alt: PROFILE_IMAGE_ALT }],
    },
  };
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en-AU",
  about: { "@id": PERSON_ID },
};

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Leo Alavi",
  url: SITE_URL,
  image: `${SITE_URL}${PROFILE_IMAGE}`,
  description: SITE_DESCRIPTION,
  jobTitle: "Software Engineer",
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sydney",
    addressCountry: "AU",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Macquarie University",
    url: "https://www.mq.edu.au",
  },
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "Flutter",
    "Python",
    "Software Engineering",
    "Full-Stack Development",
    "Back-End Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Web Development",
    "Mobile Application Development",
    "Cloud Computing",
  ],
  sameAs: [GITHUB_URL, LINKEDIN_URL],
};

export function profilePageJsonLd(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${path}`,
    mainEntity: person,
  };
}
