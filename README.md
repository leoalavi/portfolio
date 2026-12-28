<div align="center">

<!-- Typing animation -->
[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2800&pause=700&color=7C3AED&center=true&vCenter=true&width=860&lines=Leo+Alavi+%E2%80%94+Software+Engineer;Full-Stack+%C2%B7+AI+%C2%B7+Cloud;Next.js+%C2%B7+React+%C2%B7+TypeScript+%C2%B7+Tailwind+CSS;Sydney%2C+Australia+%C2%B7+Australian+Citizen+%C2%B7+Macquarie+BIT+2026;Open+to+Software+Engineering+Roles)](https://leoalavi.dev)

<!-- Badges -->
![Next.js](https://img.shields.io/badge/Next.js_16-000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

</div>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

# leoalavi.dev — Personal Portfolio

> **A modern personal portfolio built with Next.js, React, TypeScript and Tailwind CSS, showcasing my full-stack, AI and Flutter mobile projects.**

This repository contains the personal portfolio of **Leo Alavi**, a software engineer and Australian citizen who completed a Bachelor of Information Technology at Macquarie University in 2026, majoring in Artificial Intelligence and Web and Mobile Application Development.

The website presents my software-engineering experience, technical projects, education and current focus across full-stack development, AI and cloud technologies.

**[🔗 Live Site](https://www.leoalavi.dev)** &nbsp;·&nbsp; **[💼 LinkedIn](https://www.linkedin.com/in/leo-alavi/)** &nbsp;·&nbsp; **[🐙 GitHub](https://github.com/leoalavi)**

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## Overview

This portfolio was built to present my technical work in a clear, accessible and professional way as evidence of practical software engineering.

It includes:

- full-stack web projects built with Next.js, React, TypeScript, Supabase and PostgreSQL
- Flutter mobile-development work
- applied AI and machine-learning projects using Python, PyTorch and the Vercel AI SDK
- technical experience, education and downloadable resume
- live demos and source repositories where publicly available

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## ✨ Highlights

```text
╔══════════════════════════════════════════════════════════════════════╗
║  🌓  System-aware light and dark theme                               ║
║  📱  Responsive design across mobile, tablet and desktop             ║
║  ⚡  Next.js App Router and static generation where supported         ║
║  ♿  Accessible navigation, semantic structure and focus states       ║
║  🎬  Reduced-motion support                                          ║
║  🔍  SEO metadata, Open Graph and structured data                    ║
║  🗂️  Reusable project, experience and skills data                    ║
║  🚀  Deployed on Cloudflare Workers                                  ║
║  ✅  TypeScript and ESLint quality checks                            ║
╚══════════════════════════════════════════════════════════════════════╝
```

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 🗂️ Pages & Sections

| Page | Description |
| :--- | :--- |
| **Home** | Software engineer introduction, technology overview, featured projects, focus areas, skills and contact call to action |
| **About** | Professional summary, technical focus, experience, and education |
| **Projects** | Project gallery covering full-stack web, Flutter mobile and applied AI work, with live demos and source links where available |
| **Resume** | Web-based resume with professional summary, skills, projects, experience, education and downloadable PDF |
| **Contact** | Email, LinkedIn, GitHub and location information |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 🏗️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 with App Router |
| **UI** | React 19, Tailwind CSS 4 and Framer Motion |
| **Language** | TypeScript |
| **Components** | Reusable custom components, CVA and Lucide Icons |
| **Theming** | System-aware light and dark themes using CSS custom properties |
| **Fonts** | Geist Sans and Geist Mono through `next/font` |
| **Images** | Next.js Image optimisation |
| **SEO** | Metadata API, Open Graph, Twitter Cards, canonical URLs and JSON-LD structured data |
| **Deployment** | Cloudflare Workers (OpenNext), deployed manually |
| **Quality** | ESLint, TypeScript, accessibility checks and production builds |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App Router pages and layouts
│   ├── layout.tsx        # Root layout, metadata and shared navigation
│   ├── page.tsx          # Home page
│   ├── globals.css       # Theme tokens and shared styles
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   ├── projects/         # Project listing and dynamic [slug] detail pages
│   ├── resume/           # Resume page with PDF download
│   ├── sitemap.ts        # Generated sitemap
│   └── robots.ts         # Generated robots rules
├── components/
│   ├── layout/           # Navbar and Footer
│   └── ui/               # Reusable interface components
├── lib/
│   ├── constants.ts      # Site URL, contact info, social links
│   ├── data.ts           # Shared project, experience, education and skills data
│   └── utils.ts          # Shared utilities and Framer Motion variants
└── public/
    └── leo-alavi.webp   # Public images and downloadable assets
```

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## Design Approach

The interface uses a consistent theme-aware visual system with reusable colour tokens, glass-style surfaces, responsive spacing, gradient accents and motion that respects reduced-motion preferences.

The design aims to remain visually distinctive without reducing readability, accessibility or navigation clarity.

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 🧩 Key Technical Decisions

| Decision | Rationale |
| :--- | :--- |
| **CSS-based theme handling** | Uses system preferences and CSS custom properties to provide consistent light and dark themes with minimal client-side state |
| **Shared typed data** | Projects, experience, education and skills are stored in shared data structures to reduce repeated content across pages |
| **Static rendering** | Portfolio pages are pre-rendered where possible to improve reliability and loading performance |
| **Framer Motion** | Used for restrained page and section transitions while respecting reduced-motion preferences |
| **Next.js Image** | Used for responsive image delivery and loading optimisation |
| **Accessibility** | Semantic HTML, keyboard navigation, visible focus states and reduced-motion support are treated as core requirements |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## Accessibility and Quality

The portfolio is designed with accessibility and maintainability in mind.

Current quality considerations include:

- semantic HTML and logical heading structure
- keyboard-accessible navigation
- visible focus states
- skip-to-content support
- descriptive link labels and image alt text
- responsive layouts
- reduced-motion support
- TypeScript and ESLint checks
- production-build validation

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 🚀 Quick Start

### Prerequisites

- Node.js
- npm

### Setup

```bash
# Clone repository
git clone https://github.com/leoalavi/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
# Run lint
npm run lint

# Run tests
npm test

# Run production build
npm run build

# Start production server
npm start
```

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## Deployment

The production website runs on the Cloudflare Worker `portfolio` (moved from Vercel on 9 December 2026). There are no automatic deployments: pushing to GitHub changes nothing live.

**Deploy** from a clean checkout (OpenNext copies `.env*` files into the build, so don't build from a folder that has any):

```bash
npm ci
npm run lint
CLOUDFLARE_ACCOUNT_ID=d630de5216d2cdc67a6497b7fc709ea4 npm run cf:deploy
```

Then check `https://www.leoalavi.dev`, `/projects` and `/Leo_Resume.pdf`.

**Roll back** to the previous version (instant, no rebuild):

```bash
CLOUDFLARE_ACCOUNT_ID=d630de5216d2cdc67a6497b7fc709ea4 npx wrangler rollback --name portfolio
```

Or pick a version in Cloudflare → Workers & Pages → `portfolio` → Deployments. To restore an older commit, check it out and deploy it as above.

**Domains** (all in Cloudflare): `www.leoalavi.dev` is the Worker route in `wrangler.jsonc`. `leoalavi.dev`, `pouyaalavi.dev` and `www.pouyaalavi.dev` redirect to it (308, path and query kept) with a Redirect Rule in each zone. Email forwarding (Cloudflare Email Routing MX records) is separate; leave those records alone.

Live site: [https://www.leoalavi.dev](https://www.leoalavi.dev)

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 📌 Featured Portfolio Projects

### 1. Syllabus Sync Ecosystem - Student Experience Platform

A full-stack student productivity platform for Macquarie University students, covering academic planning, deadlines and campus information, with a connected AI-assisted study layer through Sylla. Co-founded and co-developed with Raouf Abedini; my work includes frontend, authentication, accessibility and testing. Runs on Cloudflare Workers. Selected for the Macquarie University Incubator in May 2026.

| | |
| :--- | :--- |
| **Stack** | Next.js · React · TypeScript · Supabase · PostgreSQL · Tailwind CSS · Vitest · Playwright |
| **Status** | MQ Incubator |
| **Links** | [Live Platform](https://syllabus-sync.app) · [Project Info](https://info.syllabus-sync.app) · [Source](https://github.com/leoalavi/syllabus-sync) · [Sylla Repo](https://github.com/leoalavi/Sylla) |

### 2. Sylla - AI-Assisted Study Platform

An AI-assisted study application with streaming chat, browser-saved conversation history and early study workflows, built as a study layer for Syllabus Sync. Live AI functionality is temporarily disabled, and the public demo returns labelled preview replies.

| | |
| :--- | :--- |
| **Stack** | Next.js · React · TypeScript · Tailwind CSS · Vercel AI SDK · Supabase · Vitest |
| **Status** | Preview — Live AI Temporarily Disabled |
| **Links** | [Public Demo](https://sylla.syllabus-sync.app/) · [Source](https://github.com/leoalavi/Sylla) |

### 3. Campus Navigation - Flutter Wayfinding App

A Flutter campus navigation app supporting destination discovery, route previews, transport information and access to key university locations, with destination-based deep linking from Syllabus Sync. Co-developed with Mohammad Raouf Abedini; not yet released on the app stores.

| | |
| :--- | :--- |
| **Stack** | Flutter · Dart · GoRouter · Google Maps · Deep Linking · GitHub Actions · Flutter Testing |
| **Status** | In Development — Public Release Pending |
| **Links** | [Source](https://github.com/leoalavi/campus-navigation) |

### 4. Astronomy Open Night 2026 - Flutter Event Navigation App

A Flutter event navigation app co-developed with Mohammad Raouf Abedini and launched for Macquarie University's Astronomy Open Night 2026, supporting event information, venue discovery and Google Maps walking directions, available on the Apple App Store and the web. A real, student-developed project used at a live event; not an official Macquarie University product.

| | |
| :--- | :--- |
| **Stack** | Flutter · Dart · Google Maps SDK · Deep Linking · Xcode |
| **Status** | Completed; launched for the live event (July 2026 - September 2026) |
| **Links** | [App Store](https://apps.apple.com/au/app/astronomy-open-night-2026/id6808865067) · [Web App](https://aon.syllabus-sync.app/) · [Source](https://github.com/leoalavi/MQ-Astronomy-Open-Night-2026) |

### 5. Salesforce AI Shopping Agent - Industry Capstone Project

A six-person Macquarie University capstone (COMP3850 PACE) with Salesforce as industry partner, delivered as a working prototype. The source repository is private.

| | |
| :--- | :--- |
| **Stack** | Python · FastAPI · React · Supabase · LLM integration · pytest |
| **Status** | Team prototype |

### 6. VisionBench - Computer Vision Model Benchmark

A PyTorch benchmark comparing DINOv2, SigLIP 2, ConvNeXt and ResNet-18 on accuracy, speed, memory and licensing. A linear probe on DINOv2 ViT-S/14 reached 97.47% on the 10,000-image CIFAR-10 test set (single run), compared with 87.48% for the original ResNet-18. 177 automated tests pass in CI. The public demo compares DINOv2, SigLIP 2 and ConvNeXt.

| | |
| :--- | :--- |
| **Stack** | Python · PyTorch · Transformers · DINOv2 · SigLIP 2 · ConvNeXt · Gradio · pytest |
| **Links** | [Live Demo](https://visionbench.leoalavi.dev) · [Source](https://github.com/leoalavi/VisionBench) |

### 7. KnowledgeFlow - Cloud-Native Document Processing Platform

An event-driven document processing platform, designed for serverless AWS, that turns PDF and text documents into text chunks with page references for AI applications. Local development is complete and tested against emulators of the AWS services. It has not been deployed to AWS.

| | |
| :--- | :--- |
| **Stack** | Python · FastAPI · Pydantic · Docker · S3, SQS and DynamoDB APIs · pytest |
| **Status** | Local build complete, AWS deployment planned for 2027 |
| **Links** | [Source](https://github.com/leoalavi/KnowledgeFlow) |

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:0a0a0f,30:7c3aed,60:38bdf8,100:0a0a0f&height=2" width="100%"/>

<br/>

## 📄 License

No open-source licence file is currently included in this repository, so all rights are reserved by default. Individual projects linked from this portfolio may have their own separate licensing and repository visibility.

<br/>

<div align="center">

### `> ping --author`

```text
> Target      : Leo Alavi — Software Engineer
> University  : Macquarie University
> Degree      : Bachelor of Information Technology
> Majors      : Artificial Intelligence and Web and Mobile Application Development
> Completed   : 2026
> Location    : Sydney, Australia
> Citizenship : Australian citizen
> Status      : [●] ONLINE
```

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7c3aed?style=for-the-badge&logo=linkedin&logoColor=ffffff&labelColor=0a0a0f)](https://www.linkedin.com/in/leo-alavi/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-38bdf8?style=for-the-badge&logo=github&logoColor=ffffff&labelColor=0a0a0f)](https://github.com/leoalavi)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-34d399?style=for-the-badge&logo=googlechrome&logoColor=ffffff&labelColor=0a0a0f)](https://leoalavi.dev)
[![Email](https://img.shields.io/badge/Email-Contact-f59e0b?style=for-the-badge&logo=gmail&logoColor=09090b&labelColor=0a0a0f)](mailto:leo@leoalavi.dev)

</div>
