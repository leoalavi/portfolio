export interface CaseStudy {
  /** Context / Problem */
  context: string;
  /** What I Built */
  whatIBuilt: string;
  /** My Contribution */
  contribution: string;
  /** Architecture / Engineering Decisions */
  architecture?: string;
  /** Technical Challenges */
  challenges?: string;
  /** Testing */
  testing?: string;
  /** Deployment / Release */
  deployment: string;
  /** Stakeholder / User Impact */
  stakeholderImpact: string;
  /** Current Status */
  currentStatus: string;
  /** What I Would Improve Next: explicitly planned/roadmap items only */
  nextSteps?: string;
  /** Optional custom heading for the nextSteps section (defaults to "Future Direction") */
  nextStepsLabel?: string;
}

export interface Project {
  slug: string;
  title: string;
  category:
    | "Full-Stack Web"
    | "Applied AI Product"
    | "Mobile Development"
    | "AI / Machine Learning";
  /** Concise recruiter-facing status badge, e.g. "In Development", "Launched · Live Event", "Industry Project" */
  status?: string;
  year: string;
  description: string;
  tags: string[];
  links: {
    demo?: string;
    demoLabel?: string;
    repo?: string;
    repoLabel?: string;
    repoAlt?: string;
    repoAltLabel?: string;
    /** Project information / marketing site */
    info?: string;
    infoLabel?: string;
    /** App Store listing */
    store?: string;
    storeLabel?: string;
  };
  /** Full structured case study, used by flagship projects with a detail page */
  caseStudy?: CaseStudy;
  /** Legacy / simple fields, used when no full case study is provided */
  context?: string;
  fullDescription?: string;
  impact?: string;
  highlights?: string[];
  /**
   * Screenshot URLs for the project detail page.
   * - Omit (undefined): no screenshots section rendered.
   * - Empty array: placeholder slots rendered, ready for real images later.
   * - Populated array: actual screenshots rendered.
   */
  screenshots?: string[];
  /** When true, this entry is excluded from the resume projects section */
  resumeHide?: boolean;
}

export const projects: Record<string, Project> = {
  "syllabus-sync": {
    slug: "syllabus-sync",
    title: "Syllabus Sync: Full-Stack Student Productivity Platform",
    category: "Full-Stack Web",
    status: "MQ Incubator",
    year: "Dec 2025 – Present",
    resumeHide: true,
    description:
      "A full-stack student productivity platform for Macquarie University students, covering academic planning, deadlines and campus information, with a connected AI-assisted study layer through Sylla. Selected for the Macquarie University Incubator in May 2026.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
    links: {
      repo: "https://github.com/leoalavi/syllabus-sync",
      demo: "https://syllabus-sync.app",
      demoLabel: "Live Platform",
      info: "https://info.syllabus-sync.app",
      infoLabel: "Project Info",
      repoAlt: "https://github.com/leoalavi/Sylla",
      repoAltLabel: "Sylla Repo",
    },
    caseStudy: {
      context:
        "Macquarie University students juggle deadlines, timetables and study material across scattered tools. Syllabus Sync was co-founded to bring academic planning and campus information into one platform, with a connected AI-assisted study layer alongside it.",
      whatIBuilt:
        "A collaboratively built full-stack web platform using Next.js, React, TypeScript and Supabase (PostgreSQL), covering academic planning, deadlines, events and campus information, with authentication and a responsive, accessible UI. Sylla adds a connected AI-assisted study layer, and Campus Navigation is a connected mobile companion that receives destination deep links from the platform.",
      contribution:
        "Co-founder and developer. Co-developed with Raouf Abedini, who co-maintains the backend and security. I contribute to frontend development, authentication, responsive design, accessibility and automated testing, and implemented the destination-based deep linking between Syllabus Sync and Campus Navigation.",
      architecture:
        "Next.js with a Supabase (PostgreSQL) backend for data and authentication. Sylla is a separate, connected application that uses the Vercel AI SDK for streaming chat, with conversation history saved in the browser. The platform runs on Cloudflare Workers through OpenNext.",
      testing:
        "Automated testing with Vitest and Playwright, with CI/CD through GitHub Actions.",
      deployment: "Live on Cloudflare Workers, using the OpenNext adapter.",
      stakeholderImpact:
        "Presented to Macquarie University academics and stakeholders, leading to selection for the Macquarie University Incubator in May 2026. Participating in customer discovery, product validation, mentoring and founder development through the Incubator and the EDUCATE accelerator.",
      currentStatus:
        "Live and in active development. Sylla is an early-stage AI-assisted study layer; its live AI is switched off in the public demo.",
      nextSteps:
        "Planned: deeper personalisation of study support and expanded evaluation of the AI-assisted features as they develop. Not yet implemented.",
    },
  },
  sylla: {
    slug: "sylla",
    title: "Sylla – AI-Assisted Study Platform",
    category: "Applied AI Product",
    status: "In Development",
    year: "July 2026 – Present",
    description:
      "An AI-assisted study application with streaming chat, browser-saved conversation history and early study workflows, designed as a study layer for Syllabus Sync. Under active development: the public demo returns labelled preview replies.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel AI SDK",
      "Supabase",
      "Vitest",
    ],
    links: {
      repo: "https://github.com/leoalavi/Sylla",
      demo: "https://sylla.syllabus-sync.app/",
      demoLabel: "Public Demo",
    },
    fullDescription:
      "Sylla is an AI-assisted study application built with Next.js, React, TypeScript, Tailwind CSS, Supabase and the Vercel AI SDK. It has a streaming chat interface, conversation history saved in the browser and early study workflows, and is designed as a connected AI-assisted study layer within the broader Syllabus Sync ecosystem.",
    impact:
      "Under active development. Live AI chat is implemented but switched off in the public demo, which returns clearly labelled preview replies. The study tools currently run on a mock provider.",
    highlights: [
      "Built an AI-assisted study application with streaming responses, conversation history and study workflows using Next.js, TypeScript, Supabase and the Vercel AI SDK",
      "Developed early study features and workflows for explanations, summaries and structured learning support",
      "Designed Sylla as a connected AI-assisted study layer within the broader Syllabus Sync ecosystem",
    ],
  },
  "campus-navigation": {
    slug: "campus-navigation",
    title: "Campus Navigation – Flutter Campus Navigation App",
    category: "Mobile Development",
    status: "In Development",
    year: "March 2026 – Present",
    description:
      "Building a Flutter campus navigation app supporting destination discovery, route previews, transport information and access to key university locations. Implemented destination-based deep linking from Syllabus Sync, enabling direct web-to-mobile navigation, with a mobile-first, accessibility-focused interface and automated Flutter testing.",
    tags: [
      "Flutter",
      "Dart",
      "GoRouter",
      "Deep Linking",
      "GitHub Actions",
      "Flutter Testing",
    ],
    links: {
      repo: "https://github.com/leoalavi/campus-navigation",
    },
    caseStudy: {
      context:
        "Finding buildings, transport and services across a large campus is a common problem for students and visitors. Campus Navigation was built to solve this as a general-purpose campus navigation app.",
      whatIBuilt:
        "A Flutter app with destination discovery, route previews, transport information and access to key university locations, built with GoRouter for navigation and deep linking. It receives destination-based deep links from the Syllabus Sync web platform.",
      contribution:
        "Co-developed with Mohammad Raouf Abedini in Flutter and Dart. I contributed the navigation flows, the destination-based deep-linking integration with Syllabus Sync, and the accessibility-focused interface.",
      architecture:
        "Flutter and Dart, with GoRouter for routing and deep linking. Mobile-first, accessibility-focused interface.",
      testing: "Automated Flutter testing with GitHub Actions CI.",
      deployment: "In development; not yet publicly released.",
      stakeholderImpact: "Connected to Syllabus Sync via destination deep links.",
      currentStatus: "Pre-release and not yet on the app stores. The Open Day features from MQ Journey have been merged in.",
      nextSteps:
        "MQ Journey was originally a separate Open Day app. It has since been merged into Campus Navigation as an opt-in Open Day mode. Full feature and physical-device testing is still to be completed.",
      nextStepsLabel: "MQ Journey and Open Day",
    },
  },
  "astronomy-open-night": {
    slug: "astronomy-open-night",
    title: "Astronomy Open Night 2026 – Flutter Event Navigation App",
    category: "Mobile Development",
    status: "Launched · Live Event",
    year: "July 2026 – September 2026",
    description:
      "Co-developed and launched a Flutter event navigation app for Macquarie University's Astronomy Open Night 2026, supporting event information, venue discovery and Google Maps walking directions. A real, student-developed project used at a live event, available on the Apple App Store and the web. Not an official Macquarie University product.",
    tags: ["Flutter", "Dart", "Google Maps SDK", "Deep Linking", "Xcode"],
    links: {
      store: "https://apps.apple.com/au/app/astronomy-open-night-2026/id6808865067",
      storeLabel: "App Store",
      demo: "https://aon.syllabus-sync.app/",
      demoLabel: "Web App",
      repo: "https://github.com/leoalavi/MQ-Astronomy-Open-Night-2026",
    },
    caseStudy: {
      context:
        "Astronomy Open Night 2026 needed a way for attendees to find venues, sessions and walking routes across campus on the night. A student team, including me, worked with the organiser team and course staff to build a dedicated navigation app for the real event. This is a standalone project, separate from Syllabus Sync and Campus Navigation.",
      whatIBuilt:
        "A Flutter app for event navigation and venue discovery, covering event information, campus locations and in-app Google Maps walking directions from the user's current location to a selected venue. It supports deep linking and event-specific content, with accessibility considered throughout.",
      contribution:
        "Co-developed with Mohammad Raouf Abedini, who built the passport/QR and 360° panorama subsystem. I contributed to mobile development, testing, release preparation and the live event rollout across iOS and web, including iOS signing, provisioning and TestFlight setup through Xcode and App Store Connect.",
      architecture:
        "Built in Flutter, with in-app Google Maps integration for walking directions and an event-specific content setup scoped to the event's venues and sessions.",
      challenges:
        "Coordinating a release against a fixed event date meant getting Apple's signing, provisioning and TestFlight process right under time pressure, and incorporating organiser feedback on content and venues without derailing the schedule.",
      testing:
        "Final testing and an external organiser review through TestFlight before the event.",
      deployment:
        "Launched for Astronomy Open Night 2026 on the Apple App Store and the web, following external TestFlight testing and organiser review.",
      stakeholderImpact:
        "Built with the Astronomy Open Night organiser team and Macquarie University course staff, including a stakeholder walkthrough and organiser content updates. Supported attendees during the live event and gathered real-world feedback on usability and navigation.",
      currentStatus: "Completed. Used at the live Astronomy Open Night 2026 event.",
    },
  },
  "salesforce-ai-retail-agent": {
    slug: "salesforce-ai-retail-agent",
    title: "Salesforce AI Retail Agent",
    category: "Applied AI Product",
    status: "Upcoming Industry Project",
    year: "2026",
    resumeHide: true,
    description:
      "Upcoming Macquarie University PACE industry project with Salesforce, focused on exploring an AI-assisted retail experience for product recommendations, customer requirements and related retail workflows.",
    tags: ["Salesforce PACE", "Retail Domain", "Planned: LLM Integration"],
    links: {},
    caseStudy: {
      context:
        "This is an upcoming Macquarie University PACE industry project with Salesforce as the sponsor. The project has not started yet.",
      whatIBuilt:
        "Planned scope: an AI-assisted retail experience covering product recommendations, customer requirements and related retail workflows, likely using external LLM APIs. Development has not started, so this reflects the intended direction rather than built functionality.",
      contribution:
        "My specific role and contributions will be defined once the project begins.",
      deployment: "Not started.",
      stakeholderImpact:
        "Salesforce is the industry sponsor for this upcoming Macquarie University PACE project.",
      currentStatus: "Upcoming. Development has not started.",
      nextSteps:
        "Scope to be refined once the project starts.",
    },
  },
  "cifar-10-image-classification": {
    slug: "cifar-10-image-classification",
    title: "CIFAR-10 Image Classification: PyTorch Benchmark",
    category: "AI / Machine Learning",
    status: "ML Foundations",
    year: "Apr 2026 – Jul 2026",
    resumeHide: true,
    description:
      "An end-to-end image-classification project comparing a custom CNN, MobileNetV2 and ResNet-18 under controlled training and transfer-learning conditions. ResNet-18 achieved 87.48% test accuracy. The project includes Grad-CAM interpretability, INT8 quantisation, CLI inference and a live Gradio deployment.",
    fullDescription:
      "An end-to-end image-classification project comparing a custom CNN, MobileNetV2 and ResNet-18 under controlled training and transfer-learning conditions. ResNet-18 achieved 87.48% test accuracy using transfer learning, outperforming the custom CNN baseline. The project includes Grad-CAM visual interpretability, INT8 quantisation, command-line inference tools and a live Gradio demo deployed on Hugging Face Spaces.",
    tags: [
      "Python",
      "PyTorch",
      "torchvision",
      "NumPy",
      "Gradio",
      "Hugging Face Spaces",
      "Grad-CAM",
    ],
    links: {
      repo: "https://github.com/leoalavi/CIFAR-10-Image-Classification",
      demo: "https://cifar10.leoalavi.dev",
    },
    highlights: [
      "Designed and implemented an end-to-end deep learning pipeline comparing a custom CNN, MobileNetV2 and ResNet-18 under controlled conditions; ResNet-18 achieved 87.48% test accuracy using transfer learning, outperforming the custom CNN baseline",
      "Extended the project with Grad-CAM interpretability, INT8 quantisation, command-line inference tools and a Gradio demo deployed on Hugging Face Spaces",
    ],
  },
};

export interface Experience {
  title: string;
  company: string;
  period: string;
  note?: string;
  description: string[];
  type: "technical" | "customer";
  links?: {
    demo?: string;
    demoLabel?: string;
    repo?: string;
    repoLabel?: string;
    info?: string;
    infoLabel?: string;
  };
}

export const experiences: Experience[] = [
  {
    title: "Software Intern",
    company: "Calumino",
    period: "July 2026 – September 2026",
    type: "technical",
    description: [
      "Contributed to internal software tools and computer vision-related review workflows, implementing features, debugging issues and validating changes within an established engineering codebase.",
      "Developed and maintained Python-based tooling supporting internal review, annotation and computer vision workflows.",
      "Investigated issues across application code and runtime environments, including tracing inconsistent review-tool behaviour to an outdated backend process serving a stale API version.",
      "Collaborated with engineers through code reviews, technical discussions, testing and iterative development.",
    ],
  },
  {
    title: "Software Developer & Co-Founder",
    company: "Syllabus Sync",
    period: "December 2025 – Present",
    note: "Selected for the Macquarie University Incubator in May 2026",
    type: "technical",
    links: {
      demo: "https://syllabus-sync.app",
      demoLabel: "syllabus-sync.app",
      info: "https://info.syllabus-sync.app",
      infoLabel: "Project Info",
      repo: "https://github.com/leoalavi/syllabus-sync",
      repoLabel: "GitHub",
    },
    description: [
      "Co-founded and co-developed Syllabus Sync, a full-stack student productivity platform with connected AI-assisted study functionality through Sylla.",
      "Contribute to frontend development, authentication, responsive design, accessibility and automated testing using Next.js, TypeScript and Supabase.",
      "Implemented destination-based deep linking between Syllabus Sync and Campus Navigation, enabling direct web-to-mobile campus navigation.",
      "Participate in customer discovery, product validation, mentoring and founder development through the Macquarie University Incubator and EDUCATE accelerator.",
    ],
  },
  {
    title: "Web Developer",
    company: "SBR Group",
    period: "October 2023 – December 2024",
    note: "Promoted from a three-month internship to a paid development role",
    type: "technical",
    description: [
      "Improved the company’s WordPress website across mobile responsiveness, usability and page performance.",
      "Automated recurring internal coordination workflows using Monday.com, reducing manual follow-up and improving visibility of task ownership and progress.",
      "Collaborated with stakeholders to translate business requirements into practical website and workflow improvements.",
    ],
  },
  {
    title: "Sales Co-worker",
    company: "IKEA Australia",
    period: "May 2025 – Present",
    type: "customer",
    description: [
      "Resolve customer enquiries and coordinate across sales, logistics and warehouse teams in a high-volume retail environment.",
    ],
  },
  {
    title: "Sales Assistant",
    company: "Zara",
    period: "December 2024 – May 2025",
    type: "customer",
    description: [
      "Delivered customer service and supported product enquiries, transactions and stock operations in a high-volume retail environment.",
    ],
  },
];

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export const education: Education[] = [
  {
    degree: "Bachelor of Information Technology",
    institution: "Macquarie University",
    period: "July 2023 – December 2026",
    details: [
      "Majors: Artificial Intelligence · Web and Mobile Application Development",
      "WAM: 76/100 (Distinction)",
      "Relevant coursework and practical development across software engineering, full-stack development, mobile applications, databases, data structures and algorithms, and applied AI.",
    ],
  },
  {
    degree: "Certificate IV in Information Technology (Programming)",
    institution: "TAFE NSW",
    period: "July 2022 – July 2023",
    details: [
      "Practical training included HTML, CSS, JavaScript, PHP, MySQL, responsive design and database-driven application development.",
    ],
  },
];

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Dart", "Java", "SQL"],
  },
  {
    label: "Frontend & Mobile",
    skills: [
      "React",
      "Next.js",
      "Flutter",
      "Tailwind CSS",
      "Responsive Design",
      "Accessibility",
      "Deep Linking",
    ],
  },
  {
    label: "Backend & Databases",
    skills: [
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
      "Authentication",
      "Row-Level Security",
    ],
  },
  {
    label: "Cloud & Deployment",
    skills: ["AWS (Foundational)", "Microsoft Azure (Foundational)", "Vercel"],
  },
  {
    label: "Testing & DevOps",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vitest",
      "Playwright",
      "Flutter Testing",
      "CI/CD",
    ],
  },
  {
    label: "Artificial Intelligence",
    skills: [
      "Vercel AI SDK",
      "LLM Integration",
      "PyTorch",
      "Computer Vision",
      "Transfer Learning",
      "Model Evaluation",
      "Grad-CAM",
    ],
  },
];
