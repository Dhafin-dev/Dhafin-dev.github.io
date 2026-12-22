export type ProjectCategory = "All" | "Full-Stack" | "AI & Web" | "Robotics & IoT";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  year: string;
  role: string;
  context: string;
  summary: string;
  headline: string;
  description: string;
  accentBg: string;
  accentText: string;
  accentBadgeBg: string;
  accentBorder: string;
  previewType: "laundrylog" | "rtconnect" | "skillbridge" | "meri" | "atp";
  stack: string[];
  links: {
    github?: string;
    live?: string;
  };
  metrics: ProjectMetric[];
  problem: string;
  solution: string;
  architecture: string[];
  highlights: string[];
  outcome: string;
  award?: string;
  span?: "wide" | "normal";
}

export interface FieldCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  stat: string;
  statLabel: string;
  bg: string;
  accent: string;
  badge: string;
  tag: string;
}

export interface LeadershipItem {
  role: string;
  org: string;
  period: string;
  badge: string;
  summary: string;
  accentBg: string;
  accentText: string;
}

export interface CredentialItem {
  label: string;
  value: string;
  detail: string;
  bg: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: string;
  skills: string[];
}

export const PROFILE = {
  name: "Ahmad Dhafin Al Farisy",
  shortName: "Dhafin",
  monogram: "AD",
  role: "Information Systems Undergraduate · Builder & Ambassador",
  tagline: "Full-Stack Systems, Applied AI & Autonomous Robotics",
  location: "Surabaya, East Java, Indonesia",
  university: "Universitas Airlangga",
  degree: "Information Systems (2024 – Present)",
  gpa: "3.63 / 4.00",
  semester: "Through Semester 5",
  availability: "Open for 2026",
  availabilityNote: "Internships, research collaborations & product engineering roles",
  email: "ahmdhafin@gmail.com",
  phone: "082333456057",
  phoneDisplay: "+62 823-3345-6057",
  github: "https://github.com/Dhafin-dev",
  githubHandle: "@Dhafin-dev",
  website: "https://dhafin-dev.github.io/",
  linkedin: "https://www.linkedin.com/in/ahmdhafin/",
  linkedinHandle: "in/ahmdhafin",
  instagram: "https://instagram.com/ahmdhafin",
  instagramHandle: "@ahmdhafin",
  bioLead:
    "I design and ship resilient web platforms, civic AI tools, and award-winning autonomous robots — bridging systems thinking from Universitas Airlangga with hands-on leadership across campus and community.",
  bioExtended:
    "Currently pursuing Information Systems at Universitas Airlangga (GPA 3.63/4.00), I move comfortably between Next.js/PostgreSQL architecture, Flutter + RAG mobile apps, microcontroller robotics, and public representation as Duta FST UNAIR 2026 and Top 5 Duta SDGs UNAIR 2026.",
};

export const FIELD_CARDS: FieldCard[] = [
  {
    id: "duta-fst",
    eyebrow: "BADGE · 01 · SHUFFLE ↻",
    title: "Duta FST UNAIR 2026",
    subtitle: "Head of Ops · Asrama BTK UNAIR",
    stat: "2026",
    statLabel: "Active Mandate",
    bg: "#DBEAFE",
    accent: "#1D4ED8",
    badge: "Leadership",
    tag: "Universitas Airlangga",
  },
  {
    id: "intl-gold",
    eyebrow: "BADGE · 02 · SHUFFLE ↻",
    title: "2× Intl Gold Medalist",
    subtitle: "ISIF (Bali) & I2ASPO (Surabaya) 2024",
    stat: "2× GOLD",
    statLabel: "IYSA Competitions",
    bg: "#FFD447",
    accent: "#141413",
    badge: "Robotics & IoT",
    tag: "Bali & Surabaya",
  },
  {
    id: "top-sdgs",
    eyebrow: "BADGE · 03 · SHUFFLE ↻",
    title: "Top 5 Duta SDGs UNAIR",
    subtitle: "Sustainability advocacy & outreach",
    stat: "TOP 5",
    statLabel: "UNAIR 2026",
    bg: "#B8F28B",
    accent: "#166534",
    badge: "Impact",
    tag: "SDGs Centre",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "laundrylog",
    index: "01",
    title: "LaundryLog",
    shortTitle: "LaundryLog",
    category: "Full-Stack",
    tags: ["Full-Stack", "SaaS", "QR-First"],
    year: "2025",
    role: "Creator & Full-Stack Engineer",
    context: "Independent Product Build",
    summary: "QR-first multi-tenant Laundry OS with thermal receipt tracking and live order workflow.",
    headline: "Turning paper laundry stubs into a multi-tenant QR operating system.",
    description:
      "Built for neighborhood laundromats needing fast intake, real-time order status tracking, and zero-friction customer receipts via scannable QR codes.",
    accentBg: "#DBEAFE",
    accentText: "#1D4ED8",
    accentBadgeBg: "#1D4ED8",
    accentBorder: "#93C5FD",
    previewType: "laundrylog",
    stack: ["Next.js", "TypeScript", "Prisma ORM", "Supabase", "PostgreSQL", "Tailwind CSS"],
    links: {
      live: "https://laundrylog-app.vercel.app/",
      github: "https://github.com/Dhafin-dev/laundrylog-app",
    },
    metrics: [
      { label: "Stack", value: "Next.js 15" },
      { label: "Database", value: "Supabase PG" },
      { label: "Architecture", value: "Multi-Tenant" },
      { label: "Type Safety", value: "TS 5.7 + Prisma" },
    ],
    problem:
      "Local laundry businesses still rely on handwritten carbon receipts that are easy to lose, slow to reconcile, and leave customers messaging staff repeatedly to check if orders are ready.",
    solution:
      "Designed a QR-first workflow where every order generates a crisp digital & printable thermal ticket. Customers scan once to track washing, drying, ironing, and pickup readiness while owners manage tenant-scoped operations cleanly.",
    architecture: [
      "Next.js 15 App Router with TypeScript 5.7 for cohesive UI and server-ready architecture",
      "Prisma ORM layered over Supabase PostgreSQL with multi-tenant outlet separation",
      "Thermal-friendly receipt generator paired with scannable QR order codes",
      "Tailwind CSS v4 interface tuned for rapid counter-desk touch interactions",
    ],
    highlights: [
      "Live deployed web app on laundrylog-app.vercel.app",
      "Instant order weight & pricing calculation in thermal preview",
      "Tenant isolation for multiple laundry branches or partners",
      "Zero-account friction for customers scanning their pickup receipt",
    ],
    outcome:
      "Shipped as a live, production-ready SaaS foundation demonstrating end-to-end relational modeling, clean responsive UX, and practical local-business digitization.",
    span: "wide",
  },
  {
    slug: "rtconnect",
    index: "02",
    title: "RTConnect",
    shortTitle: "RTConnect",
    category: "AI & Web",
    tags: ["Mobile", "RAG AI", "Civic Tech"],
    year: "2025",
    role: "Developer · Kelompok 3 PPL UNAIR",
    context: "Software Engineering Project (PPL UNAIR)",
    summary: "Neighborhood civic app with TanyaRT RAG assistant, 6-digit PIN digital signature & QR PDF letters.",
    headline: "Modernizing neighborhood administration with grounded AI and signed QR documents.",
    description:
      "Developed with Kelompok 3 PPL UNAIR to unify resident letters, neighborhood announcements, and verified digital signatures inside a single mobile-first experience.",
    accentBg: "#DCFCE7",
    accentText: "#166534",
    accentBadgeBg: "#166534",
    accentBorder: "#86EFAC",
    previewType: "rtconnect",
    stack: ["Flutter", "Dart", "Python", "Flask", "Supabase", "Docker", "RAG AI"],
    links: {
      github: "https://github.com/Dhafin-dev/RTConnect",
    },
    metrics: [
      { label: "Mobile Client", value: "Flutter" },
      { label: "Backend API", value: "Python Flask" },
      { label: "PIN Guard", value: "15m Lock / 5×" },
      { label: "Deployment", value: "Docker" },
    ],
    problem:
      "Neighborhood (RT/RW) letter requests, resident inquiries, and approvals often happen in scattered chat threads with little audit trail or verification against forgery.",
    solution:
      "Built RTConnect combining a Flutter mobile client, containerized Python Flask API, Supabase backend, TanyaRT RAG assistant for policy Q&A, and a 6-digit PIN signature workflow with 15-minute lockout after 5 failed attempts.",
    architecture: [
      "Cross-platform Flutter mobile interface for residents and RT administrators",
      "Python Flask backend containerized with Docker for reproducible deployment",
      "TanyaRT Retrieval-Augmented Generation (RAG) endpoint grounded on local civic documents",
      "6-digit PIN signing flow with brute-force lockout (5 tries → 15 min cooldown) and QR-verifiable PDF output",
    ],
    highlights: [
      "TanyaRT RAG assistant answers civic procedure questions with source references",
      "Hardened 6-digit PIN digital signature with 15-minute lockout policy",
      "Automated PDF letter generation embedded with verification QR codes",
      "Collaborative team engineering delivered for PPL UNAIR",
    ],
    outcome:
      "Delivered a complete civic-tech workflow blending applied AI, mobile UX, and security-conscious document signing suitable for real neighborhood governance.",
    span: "normal",
  },
  {
    slug: "skillbridge",
    index: "03",
    title: "SkillBridge Rework",
    shortTitle: "SkillBridge",
    category: "Full-Stack",
    tags: ["Full-Stack", "AI & Web", "Platform"],
    year: "2025",
    role: "Lead Developer & Architect",
    context: "Academic & UMKM Collaboration Platform",
    summary: "Collaboration platform connecting students, academia, and UMKM/industry using FastAPI & Gemini AI.",
    headline: "Bridging university talent with UMKM & industry briefs through AI-assisted workflows.",
    description:
      "Re-architected web platform pairing a clean, modern frontend with Python FastAPI, Supabase PostgreSQL 15, and Google Gemini integration for smarter matching and project scoping.",
    accentBg: "#DDD6FE",
    accentText: "#5B21B6",
    accentBadgeBg: "#5B21B6",
    accentBorder: "#C4B5FD",
    previewType: "skillbridge",
    stack: ["HTML/CSS/JS", "Python", "FastAPI", "Supabase", "PostgreSQL", "Gemini AI"],
    links: {
      github: "https://github.com/Dhafin-dev/SkillBridge-Rework",
    },
    metrics: [
      { label: "Backend", value: "FastAPI" },
      { label: "Database", value: "PostgreSQL 15" },
      { label: "AI Engine", value: "Gemini 3.8 Flash" },
      { label: "Domain", value: "EdTech × UMKM" },
    ],
    problem:
      "Students struggle to find real-world briefs matched to their strengths, while UMKM and industry partners face high friction when framing clear digital project scopes.",
    solution:
      "Reworked SkillBridge around structured collaboration pipelines using a fast HTML5/CSS3/ES6+ frontend, asynchronous Python FastAPI services, Supabase PostgreSQL 15 persistence, and Gemini AI guidance.",
    architecture: [
      "Lightweight modular HTML5, CSS3, and ES6+ JavaScript client interface",
      "Python FastAPI service layer exposing clean, typed REST endpoints",
      "Supabase PostgreSQL 15 schema organizing briefs, roles, and milestones",
      "Google Gemini AI integration assisting scoping and discovery flows",
    ],
    highlights: [
      "Complete architectural rework designed for clarity and maintainability",
      "Seamless connection between academic learners and local businesses",
      "Clean relational schema backed by Supabase PostgreSQL 15",
      "FastAPI backend with structured AI assistance workflows",
    ],
    outcome:
      "Produced a scalable rework repository showcasing pragmatic full-stack engineering, AI integration, and clean separation of reference assets from active development.",
    span: "normal",
  },
  {
    slug: "meri-robot",
    index: "04",
    title: "MERI Robot",
    shortTitle: "MERI Robot",
    category: "Robotics & IoT",
    tags: ["Robotics", "IoT", "Gold Medal"],
    year: "2024",
    role: "Robotics & Firmware Developer",
    context: "ISIF 2024 · IYSA Bali",
    summary: "Autonomous medical carrier robot reducing infection risk in clinical wards. Gold Medal ISIF 2024.",
    headline: "Autonomous medical delivery built to keep healthcare workers safer.",
    description:
      "Engineered MERI (Medical Carrier Robot) to transport medicine and essential supplies across patient zones autonomously with live IoT telemetry — earning a Gold Medal at ISIF 2024 in Bali.",
    accentBg: "#FEF3C7",
    accentText: "#92400E",
    accentBadgeBg: "#B45309",
    accentBorder: "#FCD34D",
    previewType: "meri",
    stack: ["C++", "Arduino", "IoT Telemetry", "Autonomous Navigation", "Sensors"],
    links: {},
    metrics: [
      { label: "Award", value: "Gold Medal" },
      { label: "Event", value: "ISIF 2024 Bali" },
      { label: "Organizer", value: "IYSA" },
      { label: "Firmware", value: "C++ / Arduino" },
    ],
    problem:
      "Direct human delivery of medications and samples inside isolation or infectious-disease wards increases exposure risk and places repetitive workload on frontline staff.",
    solution:
      "Built an autonomous mobile carrier combining obstacle-aware navigation, microcontroller control loops, and IoT telemetry so staff can dispatch and monitor ward deliveries remotely.",
    architecture: [
      "Embedded C++ / Arduino firmware governing drive motors and sensor polling",
      "Autonomous pathing and real-time obstacle-avoidance safety thresholds",
      "IoT telemetry packet reporting for battery health, speed, and delivery state",
      "Modular carrier bay designed around hospital hygiene constraints",
    ],
    highlights: [
      "Winner of Gold Medal at International Science & Invention Fair (ISIF) 2024, Bali",
      "Practical public-health framing focused on infection prevention",
      "Real-time simulated telemetry concept featured in SYS.LAB below",
      "Cross-disciplinary blend of hardware control and systems design",
    ],
    outcome:
      "Awarded Gold Medal by IYSA at ISIF 2024, validating the prototype's real-world medical utility, engineering execution, and presentation clarity.",
    award: "Gold Medal · ISIF 2024",
    span: "normal",
  },
  {
    slug: "atp-biawak",
    index: "05",
    title: "ATP Biawak UGV",
    shortTitle: "ATP Biawak",
    category: "Robotics & IoT",
    tags: ["UGV", "Vision", "Gold Medal"],
    year: "2024",
    role: "Systems & IoT Builder",
    context: "I2ASPO 2024 · IYSA Surabaya",
    summary: "Portable tactical unmanned ground vehicle with computer vision & IoT control. Gold Medal I2ASPO 2024.",
    headline: "Compact unmanned ground reconnaissance designed for rapid field deployment.",
    description:
      "Developed ATP Biawak, a portable unmanned ground vehicle integrating microcontroller actuation, computer vision pipelines, and connected control applications — winning Gold at I2ASPO 2024.",
    accentBg: "#FFEDD5",
    accentText: "#C2410C",
    accentBadgeBg: "#FF5A26",
    accentBorder: "#FDBA74",
    previewType: "atp",
    stack: ["Computer Vision", "Microcontroller", "IoT", "C++", "Python"],
    links: {},
    metrics: [
      { label: "Award", value: "Gold Medal" },
      { label: "Event", value: "I2ASPO 2024" },
      { label: "Location", value: "Surabaya" },
      { label: "Modality", value: "Portable UGV" },
    ],
    problem:
      "Inspecting tight, hazardous, or hard-to-reach terrain puts human operators at risk, while conventional robotic rigs are often too bulky for rapid transport.",
    solution:
      "Designed ATP Biawak as a lightweight, portable UGV chassis paired with microcontroller control, IoT telemetry applications, and computer vision support for remote inspection.",
    architecture: [
      "Compact portable UGV drivetrain optimized for rough-surface agility",
      "Microcontroller command layer bridged to connected operator apps",
      "Computer vision integration assisting visual reconnaissance and detection",
      "Rapid-assembly hardware layout suited for field demonstrations",
    ],
    highlights: [
      "Winner of Gold Medal at I2ASPO 2024 (IYSA, Surabaya)",
      "Second international robotics gold medal earned in 2024",
      "Combines physical prototyping with connected software control",
      "Built with emphasis on portability and operator situational awareness",
    ],
    outcome:
      "Earned Gold Medal at I2ASPO 2024, establishing a strong track record in applied hardware-software innovation alongside full-stack web engineering.",
    award: "Gold Medal · I2ASPO 2024",
    span: "normal",
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    role: "Head of Operational Division",
    org: "Asrama Bhineka Tunggal Ika UNAIR",
    period: "Dec 2025 – Present",
    badge: "Operations",
    summary:
      "Leading daily operational coordination, facility readiness, and cross-division workflows for university dormitory residents.",
    accentBg: "#DBEAFE",
    accentText: "#1D4ED8",
  },
  {
    role: "Student Ambassador (Duta FST 2026)",
    org: "Faculty of Science & Technology UNAIR",
    period: "Feb 2026 – Present",
    badge: "Ambassador",
    summary:
      "Representing FST UNAIR in academic outreach, prospective student engagements, and institutional storytelling.",
    accentBg: "#FFEDD5",
    accentText: "#C2410C",
  },
  {
    role: "Top 5 Ambassador (Duta SDGs 2026)",
    org: "Universitas Airlangga",
    period: "Oct 2026 – Present",
    badge: "SDGs",
    summary:
      "Selected among the Top 5 SDGs Ambassadors championing campus sustainability literacy and community action.",
    accentBg: "#FEF3C7",
    accentText: "#92400E",
  },
  {
    role: "Steering Committee — Bina Desa 2025",
    org: "BEM Social & Environmental Dept",
    period: "Mar – Dec 2025",
    badge: "Community",
    summary:
      "Co-directed program strategy, cross-team execution, and community empowerment initiatives for Bina Desa 2025.",
    accentBg: "#DCFCE7",
    accentText: "#166534",
  },
  {
    role: "Volunteer & Liaison Officer",
    org: "SDGs Centre Airlangga University",
    period: "Mar – Jul 2025",
    badge: "Liaison",
    summary:
      "Coordinated stakeholder communications and event logistics supporting university-wide sustainability programs.",
    accentBg: "#DDD6FE",
    accentText: "#5B21B6",
  },
  {
    role: "Education Department",
    org: "Karang Taruna",
    period: "Jan 2024 – Jan 2025",
    badge: "Youth Tech",
    summary:
      "Built an interactive youth education platform and facilitated local learning programs for neighborhood youth.",
    accentBg: "#BAE6FD",
    accentText: "#0369A1",
  },
];

export const COMMUNITY_NOTE = {
  role: "Volunteer",
  org: "Remaja Masjid Agung Surabaya",
  period: "Jan 2024 – Dec 2025",
};

export const CREDENTIALS: CredentialItem[] = [
  {
    label: "EF SET English",
    value: "C2 (84/100)",
    detail: "Proficient · Highest CEFR band",
    bg: "#DBEAFE",
  },
  {
    label: "UKBI 2024–2026",
    value: "703",
    detail: "Very Excellent · Reading 755",
    bg: "#DCFCE7",
  },
  {
    label: "ELPT 2024–2026",
    value: "557",
    detail: "Above doctoral minimum score",
    bg: "#FEF3C7",
  },
  {
    label: "Academic GPA",
    value: "3.63 / 4.00",
    detail: "Information Systems · Sem 5",
    bg: "#DDD6FE",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend & Mobile",
    accent: "#1D4ED8",
    skills: ["Next.js", "React", "TypeScript", "Flutter", "Dart", "Tailwind CSS", "HTML/CSS/JS"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    accent: "#166534",
    skills: ["Supabase", "PostgreSQL", "Prisma ORM", "Python", "FastAPI", "Flask", "PHP", "MySQL", "Docker"],
  },
  {
    id: "ai-robotics",
    title: "AI, Robotics & IoT",
    accent: "#FF5A26",
    skills: ["Gemini AI", "RAG AI", "Arduino", "C++", "IoT Telemetry", "Computer Vision", "Sensors"],
  },
  {
    id: "design",
    title: "Design & Media",
    accent: "#5B21B6",
    skills: ["Figma", "Canva", "CapCut"],
  },
];

export const TANYART_QA = [
  {
    id: "domisili",
    question: "How do I request a Surat Keterangan Domisili?",
    answer:
      "Submit your request via RTConnect → Services → Domisili Letter with your KTP/KK ID. Your RT head signs it digitally using a 6-digit PIN, and you receive a QR-verifiable PDF directly in the app.",
    source: "SOP-RT04-2025.pdf · Sec. 2.1",
    confidence: "96%",
    security: "6-digit PIN sign · 15m lockout after 5 fails",
  },
  {
    id: "iuran",
    question: "When is the monthly neighborhood fee (Iuran) due?",
    answer:
      "Monthly community fees are due by the 10th of each month. Payment receipts are logged automatically inside the resident ledger for transparent RT/RW reconciliation.",
    source: "Peraturan-RT-2025.pdf · Sec. 4.3",
    confidence: "94%",
    security: "Verified resident ledger entry",
  },
  {
    id: "pin",
    question: "What happens if someone guesses my signing PIN?",
    answer:
      "RTConnect enforces a strict brute-force protection policy: after 5 consecutive invalid 6-digit PIN attempts, signing is locked for 15 minutes and logged for security review.",
    source: "Security-Policy.md · Auth Guard",
    confidence: "99%",
    security: "Rate-limited PIN verification enabled",
  },
];

export const MERI_ROUTES = [
  {
    id: "ward-a",
    label: "Pharmacy → Ward A",
    distance: "42 m",
    eta: "01:18",
    battery: 88,
    velocity: "0.74 m/s",
    clearance: "1.42 m",
    status: "Autonomous Cruise",
    waypoints: ["Base", "Corridor 2", "Lift B", "Ward A"],
  },
  {
    id: "isolation",
    label: "Lab → Isolation Wing",
    distance: "68 m",
    eta: "02:05",
    battery: 79,
    velocity: "0.62 m/s",
    clearance: "0.95 m",
    status: "Obstacle Yielding",
    waypoints: ["Lab", "Airlock", "Zone C", "ISO-03"],
  },
  {
    id: "dock",
    label: "Ward A → Charging Dock",
    distance: "29 m",
    eta: "00:54",
    battery: 64,
    velocity: "0.80 m/s",
    clearance: "1.88 m",
    status: "Return to Base",
    waypoints: ["Ward A", "Main Hall", "Ramp 1", "Dock"],
  },
];
