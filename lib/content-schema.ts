import { z } from "zod";

// No DB or server imports here: the admin editor (client) shares these.
const s = (max: number) => z.string().trim().max(max);
const req = (max: number) => s(max).min(1);

export const serviceIcons = ["react", "server", "mobile", "database", "code", "ai", "dashboard", "globe", "tools"] as const;

export const contentSchemas = {
  profile: z.object({
    name: req(80),
    title: req(120),
    company: s(120),
    tagline: s(300),
    location: s(120),
    email: z.string().trim().email().max(320),
    linkedin: s(300),
    github: s(300),
    cvUrl: s(300),
    availability: s(80),
    roles: z.array(req(60)).min(1).max(8),
    stats: z.array(z.object({ value: req(12), label: req(40) })).max(4),
  }),
  about: z.object({
    paragraphs: z.array(req(1200)).min(1).max(6),
    highlights: z.array(z.object({ title: req(60), text: req(160) })).max(3),
  }),
  skills: z
    .array(z.object({ title: req(40), blurb: s(80), skills: z.array(req(40)).max(30) }))
    .max(8),
  services: z.object({
    intro: s(600),
    items: z
      .array(
        z.object({
          title: req(80),
          description: req(400),
          highlights: z.array(req(80)).max(6),
          icon: z.enum(serviceIcons),
        }),
      )
      .max(8),
  }),
  sections: z.object({
    about: z.object({ title: req(100) }),
    projects: z.object({ title: req(100), subtitle: s(300) }),
    skills: z.object({ title: req(100), subtitle: s(300) }),
    services: z.object({
      title: req(100),
      ctaTitle: req(100),
      ctaText: s(500),
      ctaButton: req(40),
    }),
    experience: z.object({ title: req(100) }),
    contact: z.object({ title: req(100), subtitle: s(300), responseTime: s(80) }),
    footer: z.object({ text: s(300) }),
  }),
  experience: z
    .array(
      z.object({
        title: req(80),
        location: req(120),
        description: req(1200),
        date: req(40),
        logo: s(300),
      }),
    )
    .max(12),
  testimonials: z
    .array(
      z.object({
        quote: s(600),
        name: s(120),
        role: s(160),
        company: s(160),
      }),
    )
    .max(6),
};

export type SectionKey = keyof typeof contentSchemas;

/**
 * When the built-in defaults of a section are rewritten, list the date here.
 * Copies saved from /admin before that date are ignored, so the new defaults show.
 * Anything saved from /admin after the date wins again.
 */
export const defaultsChangedAt: Partial<Record<SectionKey, string>> = {
  services: "2026-12-30T12:00:00Z", // Backend highlights match the real stack (no NestJS)
  profile: "2026-12-30T12:00:00Z", // Honest experience wording, new LinkedIn URL, no past employer as current
  about: "2026-12-30T12:00:00Z", // Experience wording and Python/AI focus
  skills: "2026-12-30T12:00:00Z", // Python, FastAPI, Django REST Framework, Gemini, Vapi
  experience: "2026-12-30T12:00:00Z", // Titles match LinkedIn; IIFATECH added; real results
};
export const sectionKeys = Object.keys(contentSchemas) as SectionKey[];

export type Profile = z.infer<typeof contentSchemas.profile>;
export type AboutContent = z.infer<typeof contentSchemas.about>;
export type SkillGroup = z.infer<typeof contentSchemas.skills>[number];
export type ServicesContent = z.infer<typeof contentSchemas.services>;
export type Experience = z.infer<typeof contentSchemas.experience>[number];
export type TestimonialsContent = z.infer<typeof contentSchemas.testimonials>;
export type SectionsContent = z.infer<typeof contentSchemas.sections>;
export type SiteContent = { [K in SectionKey]: z.infer<(typeof contentSchemas)[K]> };

export const defaultContent: SiteContent = {
  profile: {
    name: "Osama Ayub",
    title: "Full-Stack Software Engineer",
    company: "",
    tagline: "with nearly 2 years of experience building React, Next.js, Node.js and Python (FastAPI) apps with AI features.",
    location: "Lahore, Pakistan",
    email: "osama.ayubwebdev@gmail.com",
    linkedin: "https://www.linkedin.com/in/osama-ayub/",
    github: "https://github.com/osamaayub",
    cvUrl: "/CV.pdf",
    availability: "Open to new opportunities",
    roles: ["scalable web apps", "clean REST APIs", "polished interfaces", "full-stack products"],
    stats: [
      { value: "Nearly 2", label: "Years experience" },
      { value: "10+", label: "Products shipped" },
      { value: "Next.js", label: "Core stack" },
      { value: "PK", label: "Lahore, Pakistan" },
    ],
  },
  about: {
    paragraphs: [
      "I’m a **Full-Stack Software Engineer** with **nearly 2 years of professional experience** building production web applications with React, Next.js, Node.js and TypeScript, plus Python (FastAPI) and LLM features such as RAG and AI agents.",
      "As a freelancer on Upwork and at **SensViz, Cogilent Solutions, IIFA TECH and Narsun Studios**, I’ve built REST APIs, role-based authentication and fast, responsive interfaces for multi-role assessment and recruitment platforms. Lately I build AI products end to end, like ApplyPilot, FitScore and DocChat below.",
      "Outside of coding, I enjoy gaming, movies, and time with friends, along with **learning new technologies**.",
    ],
    highlights: [
      { title: "Performance first", text: "Fast loads, lean bundles, smooth interactions." },
      { title: "Secure by default", text: "Validated inputs, solid auth, safe APIs." },
      { title: "End-to-end ownership", text: "From schema design to polished UI." },
    ],
  },
  skills: [
    {
      title: "Languages",
      blurb: "Core languages I write daily",
      skills: ["TypeScript", "JavaScript (ES6+)", "Python", "SQL", "HTML5", "CSS3"],
    },
    {
      title: "Frontend",
      blurb: "Fast, accessible interfaces",
      skills: ["React", "Next.js (SSR, App Router)", "Redux Toolkit", "Tailwind CSS", "Material UI", "Responsive Design"],
    },
    {
      title: "Backend",
      blurb: "Reliable APIs and auth",
      skills: ["Node.js", "Express.js", "FastAPI", "Django REST Framework", "REST APIs", "JWT", "OAuth2", "Clerk RBAC", "Server Actions"],
    },
    {
      title: "Databases",
      blurb: "Modeling and performance",
      skills: ["PostgreSQL", "MongoDB", "Mongoose", "MySQL", "Database Indexing"],
    },
    {
      title: "DevOps & AI",
      blurb: "Shipping and LLM integrations",
      skills: ["Docker", "AWS (EC2, S3)", "CI/CD", "Jest", "OpenAI", "Anthropic", "Google Gemini", "RAG", "LangChain", "Pinecone", "Vapi"],
    },
    {
      title: "Tools",
      blurb: "How I work",
      skills: ["Git", "GitHub", "Postman", "VS Code", "Cursor", "Agile/Scrum"],
    },
  ],
  services: {
    intro:
      "The same services I offer on Upwork: full-stack web apps, AI features and the dashboards, APIs and websites around them. Fixed-price or hourly, with clear milestones and a working demo early.",
    items: [
      {
        title: "AI & LLM integration",
        description: "Add AI that actually helps your users: chat with your documents, support bots and smart features inside your existing app, with sources cited and costs kept under control.",
        highlights: ["OpenAI & Claude APIs", "RAG over your docs", "Streaming chat UI", "Usage limits & cost control"],
        icon: "ai",
      },
      {
        title: "Full-stack web apps & MVPs",
        description: "From idea to a live product: a Next.js app with sign-in, a database, payments-ready structure and a clean codebase your next developer will thank you for.",
        highlights: ["Next.js & React", "Node.js & TypeScript", "Auth & user accounts", "Deployed on Vercel"],
        icon: "react",
      },
      {
        title: "Admin dashboards & internal tools",
        description: "Turn spreadsheets and manual work into a dashboard: KPIs, charts, searchable tables, filters, CSV export and role-based access.",
        highlights: ["Charts & KPIs", "Tables with search & filters", "CSV export", "Role-based access"],
        icon: "dashboard",
      },
      {
        title: "Business websites & landing pages",
        description: "Fast, mobile-first websites that rank and convert, with content you can update yourself. Ideal for startups, cafes, clinics and local businesses.",
        highlights: ["Next.js & Tailwind", "SEO & Lighthouse 90+", "Contact & booking forms", "Easy content updates"],
        icon: "globe",
      },
      {
        title: "Backend, REST APIs & databases",
        description: "Reliable APIs and data models your web and mobile apps can trust, with validation, authentication and tests.",
        highlights: ["Node.js, Express & FastAPI", "PostgreSQL & MongoDB", "JWT / OAuth", "Drizzle & Prisma"],
        icon: "server",
      },
      {
        title: "Bug fixes, speed & maintenance",
        description: "Stuck with a broken build, slow pages or an app nobody wants to touch? I find the cause, fix it and leave the code easier to work on.",
        highlights: ["React & Next.js fixes", "Performance tuning", "Upgrades & refactors", "Ongoing support"],
        icon: "tools",
      },
    ],
  },
  sections: {
    about: { title: "Engineering with care" },
    projects: {
      title: "Ideas turned into experiences",
      subtitle:
        "A collection of full-stack products, thoughtful interfaces, and real-world solutions. Explore the experience or dive into the code.",
    },
    skills: {
      title: "My skills",
      subtitle: "The tools I use to turn complex problems into simple, dependable experiences.",
    },
    services: {
      title: "Services",
      ctaTitle: "Have a project in mind?",
      ctaText:
        "Tell me what you want to build or fix. I'll reply with a short plan, a timeline and a fixed price or hourly estimate. You can hire me here or through Upwork, whichever you prefer.",
      ctaButton: "Start a Conversation",
    },
    experience: { title: "My experience" },
    contact: {
      title: "Let's work together",
      subtitle: "Have a project, an idea, or a role in mind? Send a message and let's talk.",
      responseTime: "Usually within a day or two",
    },
    footer: { text: "Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, MongoDB and Resend." },
  },
  // One line per bullet point.
  experience: [
    {
      title: "Freelance Full-Stack Software Engineer",
      location: "Upwork, Remote",
      description: [
        "Deliver web applications and AI features for startups, agencies and small businesses as an independent full-stack engineer.",
        "Build full-stack apps and SaaS MVPs with React, Next.js, Node.js, PostgreSQL and MongoDB.",
        "Add LLM features such as chat assistants, document Q&A and content generation with the OpenAI and Gemini APIs.",
        "Set up authentication and role-based access, then deploy to Vercel and AWS with documentation and handover.",
      ].join("\n"),
      date: "Oct 2026 - Present",
      logo: "",
    },
    {
      title: "Associate Software Engineer",
      location: "SensViz, Lahore, PK",
      description: [
        "Full-stack engineer on EquiJudge, a role-based SaaS platform that Arabian horse judges and show organizers use to train, test and evaluate judging performance (500+ users).",
        "Led the TypeScript redesign of the Settings page and Sidebar (40% fewer navigation complaints).",
        "Refactored category switching with React Hooks (30% faster page refresh).",
        "Built a sortable, filterable Test Library over 1,200+ records (50% faster lookups).",
        "Introduced Jest testing (20% fewer post-release defects).",
        "Delivered a lead management platform connecting barbershops with hair transplant clinics.",
      ].join("\n"),
      date: "Aug 2025 - Jul 2026",
      logo: "/sensviz.jpeg",
    },
    {
      title: "Software Engineer",
      location: "Cogilent Solutions, Islamabad, PK",
      description: [
        "Software engineer on BrightSpyre, a Next.js recruitment portal with 1,000+ monthly active users.",
        "Restructured the Next.js architecture (20% longer sessions).",
        "Added Clerk role-based access control (30% fewer unauthorized requests).",
        "Cut the bundle by 25% with code splitting and lazy loading, raising Lighthouse performance by 18 points.",
      ].join("\n"),
      date: "Feb 2025 - Jan 2026",
      logo: "/cogilent.jpeg",
    },
    {
      title: "Full-Stack Developer Intern",
      location: "IIFA TECH, Lahore, PK",
      description: [
        "Built a full-stack, responsive job portal in an 8-week Agile sprint with React, Node.js, Express and MongoDB, handling 200+ candidate applications.",
        "Added JWT authentication and server-side validation for the REST APIs, cutting authentication errors by 25%.",
      ].join("\n"),
      date: "Aug 2024 - Oct 2024",
      logo: "/Ifatech.jpeg",
    },
    {
      title: "Frontend Developer Intern",
      location: "Narsun Studios, Lahore, PK",
      description: [
        "Frontend developer intern on a MERN stack product team, delivering features in agile sprints.",
        "Built features with React, Node.js, Express and MongoDB.",
        "Connected MongoDB data models to Express APIs and React screens.",
        "Took part in sprint planning and code reviews.",
      ].join("\n"),
      date: "Jan 2024 - Apr 2024",
      logo: "/Narsun.jpeg",
    },
  ],
  // One blank row so the admin editor shows the field shape; the section
  // stays hidden on the site until a quote is filled in.
  testimonials: [{ quote: "", name: "", role: "", company: "" }],
};
