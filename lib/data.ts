// Single source of truth for all portfolio content.
// Edit text here; components only handle layout.

export const siteUrl = "https://portfolio-1-seven-iota.vercel.app";

export const profileData = {
  name: "Natnael Yohannes",
  title: "Full-Stack Engineer",
  stack: "TypeScript · React · Node.js",
  tagline: "I build and ship production web apps and browser extensions.",
  location: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  availability: "Open to remote roles",
  headshot: "/natnael-headshot.jpg",
  portrait: "/natnael-yohannes.jpg",
  about: [
    "I'm a full-stack engineer who likes owning a feature from the first sketch to production. I work across React and Next.js frontends, Node.js and NestJS APIs, and PostgreSQL, Supabase or Firebase data layers.",
    "By day I'm a full-stack developer at Syntax Software Solution. I also deliver projects for remote clients, and I recently designed, built and launched SiteProof, a paid Chrome extension for website QA, on the Chrome Web Store.",
    "I care about accessible, fast interfaces, clean APIs and clear async communication, which is what makes remote teams work.",
  ],
  highlights: [
    { label: "Shipped solo", value: "A paid Chrome extension, live on the Web Store" },
    { label: "Full stack", value: "React / Next.js → Node.js / NestJS → PostgreSQL" },
    { label: "Remote-ready", value: "Freelance delivery for remote clients, UTC+3" },
    { label: "Education", value: "BSc Computer Science, HiLCoE" },
  ],
  contact: {
    email: "Natiyohannes.2017@gmail.com",
    github: "https://github.com/Nat1-Y",
    githubHandle: "Nat1-Y",
    linkedin: "https://www.linkedin.com/in/natnael-yohannes-898952275/",
    cv: "/Natnael_Yohannes_CV.pdf",
  },
  experience: [
    {
      company: "SiteProof",
      position: "Founder & Developer",
      location: "Remote",
      period: "2026 – Present",
      link: "https://chromewebstore.google.com/detail/siteproof-%E2%80%94-website-qa-cl/eniccihcpglngbalgkhmcjjegfnjdmcl",
      tech: ["TypeScript", "React", "Manifest V3", "axe-core", "pdf-lib", "Dodo Payments"],
      achievements: [
        "Designed, built and launched SiteProof, a paid Chrome extension for website QA and client audits, now live on the Chrome Web Store.",
        "Architected the Manifest V3 extension (service worker, content scripts and side panel) in TypeScript and React.",
        "Combined axe-core accessibility testing with SEO, performance, image and link checks, and generated client-ready PDF reports with pdf-lib.",
        "Implemented paid subscriptions and license-key activation with Dodo Payments, owning the product end to end from design to store listing.",
      ],
    },
    {
      company: "Syntax Software Solution",
      position: "Full-Stack Developer",
      location: "Addis Ababa, Ethiopia",
      period: "Present",
      tech: ["React", "Node.js", "Express", "NestJS", "PostgreSQL", "Supabase", "Firebase"],
      achievements: [
        "Build and ship full-stack features end to end, from React interfaces to Node.js/Express and NestJS services.",
        "Design and integrate REST APIs with validation, authentication and attention to performance.",
        "Contribute to the company's production exit-exam platform (melaexam.com).",
        "Model data in PostgreSQL, Supabase and Firebase so the product stays maintainable as it grows.",
        "Triage and fix production issues with the team, shipping improvements quickly and reliably.",
      ],
    },
    {
      company: "Freelance",
      position: "Full-Stack Developer",
      location: "Remote",
      period: "Ongoing",
      tech: ["Next.js", "React", "Vite", "Node.js", "NestJS", "Supabase", "Firebase"],
      achievements: [
        "Deliver websites and web apps for clients from scope to deployment, including zebansecurityservices.com.",
        "Integrate APIs, third-party services and databases to fit each client's requirements.",
        "Work async with remote clients: clear written updates, milestones delivered on time, fast iteration on feedback.",
      ],
    },
    {
      company: "HiLCoE – Datanomics Center",
      position: "Software Development Intern",
      location: "Addis Ababa, Ethiopia",
      period: "Jun 2022 – Aug 2022",
      tech: ["Backend", "Databases", "Flutter"],
      achievements: [
        "Built backend features and database integrations with a team of developers on real-world projects.",
        "Helped develop cross-platform mobile apps in Flutter with responsive UI.",
        "Worked in an agile team with daily stand-ups and suggested workflow improvements.",
      ],
    },
  ],
  education: {
    institution: "HiLCoE School of Computer Science and Technology",
    degree: "BSc in Computer Science",
    location: "Addis Ababa, Ethiopia",
  },
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  status: string;
  tech: string[];
  problem: string;
  solution: string;
  result: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  icon?: string;
  highlights?: { title: string; body: string }[];
};

export const featuredProject: Project = {
  id: "EXHIBIT A",
  title: "SiteProof",
  tagline: "Website QA & client audits, as a Chrome extension",
  status: "Live on Chrome Web Store",
  tech: ["TypeScript", "React", "Manifest V3", "axe-core", "pdf-lib", "Dodo Payments"],
  problem:
    "Freelancers and agencies spend hours checking client sites for accessibility, SEO and performance issues by hand, then rewriting the findings into something a client can read.",
  solution:
    "A Chrome side-panel extension that audits the current page in one click, highlights every issue on the page, crawls whole sites and exports a client-ready PDF report.",
  // TODO: add a real metric once you have one (installs, paying users, reports generated).
  result:
    "Published on the Chrome Web Store with paid subscriptions and license keys. Designed, built, monetized and launched solo.",
  link: "https://chromewebstore.google.com/detail/siteproof-%E2%80%94-website-qa-cl/eniccihcpglngbalgkhmcjjegfnjdmcl",
  linkLabel: "Install from Chrome Web Store",
  image: "/projects/siteproof-audit.jpg",
  imageAlt: "SiteProof side panel auditing a web page, with an 85/100 score and issues highlighted on the page",
  secondaryImage: "/projects/siteproof-report.jpg",
  secondaryImageAlt: "A SiteProof PDF audit report showing the executive summary and score by category",
  icon: "/projects/siteproof-icon.png",
  highlights: [
    {
      title: "Manifest V3 architecture",
      body: "Service worker, content scripts and side panel coordinated through message passing, within MV3's event-driven lifecycle.",
    },
    {
      title: "Accessibility auditing",
      body: "axe-core runs inside the inspected page; results merge with SEO, performance, image and link checks into one weighted score with plain-language fixes.",
    },
    {
      title: "Client-ready PDF reports",
      body: "Multi-page reports (executive summary, category scores, findings) generated in the browser with pdf-lib. Page content stays on the user's machine.",
    },
    {
      title: "Payments & licensing",
      body: "Paid subscriptions and license-key activation and validation through Dodo Payments.",
    },
  ],
};

// TODO: add real screenshots to /public/projects and set `image` on each project.
export const projects: Project[] = [
  {
    id: "EXHIBIT B",
    title: "Mela Exam",
    tagline: "Exit-exam platform · Syntax Software Solution",
    status: "In production",
    tech: ["React", "Node.js", "Express", "PostgreSQL"],
    problem: "Students preparing for exit exams needed a dependable place to practise and sit exams online.",
    solution: "Full-stack features across a React frontend and a Node.js/Express API on PostgreSQL, as part of the Syntax team.",
    // TODO: add a real metric (e.g. number of students or exams taken).
    result: "Running in production and maintained by the team.",
    link: "https://melaexam.com",
    linkLabel: "melaexam.com",
  },
  {
    id: "EXHIBIT C",
    title: "Zeban Security Services",
    tagline: "Company website · Freelance client",
    status: "Live",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    problem: "A security company in Ethiopia needed a credible online presence that explains its services and brings in enquiries.",
    solution: "Built a responsive site presenting personal protection, building security, CCTV and event security services.",
    result: "Live and serving the client's customers.",
    link: "https://zebansecurityservices.com/",
    linkLabel: "zebansecurityservices.com",
  },
  {
    id: "EXHIBIT D",
    title: "Football Fields",
    tagline: "Field management app · Client project",
    status: "Delivered",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    problem: "A client needed a web app to manage their football fields in one place.",
    solution: "Built a MERN app to list and manage football fields, from the API and data model to the UI.",
    result: "Delivered to the client. Live demo no longer hosted.",
  },
  {
    id: "EXHIBIT E",
    title: "Rental Management",
    tagline: "Property rental system · Client project",
    status: "Prototype",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    problem: "A client needed a system to manage rental properties and their records.",
    solution: "Built a MERN prototype for managing rental listings and records.",
    result: "Prototype delivered. Live demo no longer hosted.",
  },
];

export const skillGroups = [
  {
    name: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "NestJS", "REST APIs", "Auth & validation", "Python"],
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
  },
  {
    name: "Browser Extensions",
    items: ["Chrome Manifest V3", "Service workers & messaging", "axe-core", "pdf-lib"],
  },
  {
    name: "Tooling & Cloud",
    items: ["Git & GitHub", "CI/CD", "Vercel", "Docker (basics)", "Postman", "Payments integration"],
  },
  {
    name: "Mobile",
    items: ["Flutter"],
  },
];
