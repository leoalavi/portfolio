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
  "Leo Alavi is a Software Engineer in Sydney working across full-stack, AI and cloud technologies. Completed the degree requirements for a Bachelor of Information Technology at Macquarie University; graduation expected February 2027.";

export const PROFILE_IMAGE = "/leo-alavi.webp";
export const PROFILE_IMAGE_WIDTH = 444;
export const PROFILE_IMAGE_HEIGHT = 517;
// Square JPEG cut from the top of the same photo: social cards crop to a square
// and do not all accept WebP.
export const SOCIAL_IMAGE = "/leo-alavi.jpg";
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
        { url: SOCIAL_IMAGE, width: 444, height: 444, alt: PROFILE_IMAGE_ALT },
      ],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [{ url: SOCIAL_IMAGE, alt: PROFILE_IMAGE_ALT }],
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
  image: [`${SITE_URL}${PROFILE_IMAGE}`, `${SITE_URL}${SOCIAL_IMAGE}`],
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
  affiliation: {
    "@type": "Organization",
    "@id": "https://www.syllabus-sync.app/#organization",
    name: "Syllabus Sync",
    url: "https://www.syllabus-sync.app",
  },
};

// Identifiers match the ones on info.syllabus-sync.app.
const SYLLABUS_SYNC_APP_ID = "https://www.syllabus-sync.app/#app";

const ecosystemApps: Record<string, Record<string, unknown>> = {
  "syllabus-sync": {
    "@id": SYLLABUS_SYNC_APP_ID,
    name: "Syllabus Sync",
    url: "https://www.syllabus-sync.app",
    operatingSystem: "Web",
    sameAs: "https://info.syllabus-sync.app",
  },
  sylla: {
    "@id": "https://sylla.syllabus-sync.app/#app",
    name: "Sylla",
    url: "https://sylla.syllabus-sync.app",
    operatingSystem: "Web",
    isPartOf: { "@id": SYLLABUS_SYNC_APP_ID },
  },
  "campus-navigation": {
    "@id": "https://info.syllabus-sync.app/#campus-navigation",
    name: "Campus Navigation",
    operatingSystem: "iOS, Android",
    sameAs: "https://github.com/leoalavi/campus-navigation",
    isPartOf: { "@id": SYLLABUS_SYNC_APP_ID },
  },
};

/** Structured data for the Syllabus Sync products; null for other projects. */
export function ecosystemAppJsonLd(slug: string, description: string) {
  const app = ecosystemApps[slug];
  if (!app) return null;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    applicationCategory: "EducationalApplication",
    description,
    creator: [
      { "@type": "Person", "@id": PERSON_ID, name: "Leo Alavi", url: SITE_URL },
      {
        "@type": "Person",
        "@id": "https://info.syllabus-sync.app/#raouf-abedini",
        name: "Mohammad Raouf Abedini",
        alternateName: "Raouf Abedini",
        sameAs: "https://github.com/Raoof128",
      },
    ],
    ...app,
  };
}

export function profilePageJsonLd(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}${path}#profilepage`,
    url: `${SITE_URL}${path}`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: person,
  };
}
