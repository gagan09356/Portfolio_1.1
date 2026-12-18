export const profile = {
  name: "Gagan Sharma",
  handle: "gagan09356",
  role: "Java backend developer",
  location: "Ireland",
  timezone: "Europe/Dublin",
  years: "6+",
  publicRepos: 27,
  github: "https://github.com/gagan09356",
  avatar: "https://avatars.githubusercontent.com/u/50589028?v=4",
  linkedin: "https://linkedin.com/in/gagan-sharma-a8b115122",
  x: "https://x.com/DevGagu",
  leetcode: "https://leetcode.com/u/ppkSZIabhw/",
  headline: "I build the services behind the screen.",
  summary:
    "Java backend developer with 6+ years designing and delivering Spring Boot applications, REST APIs, database integrations, and distributed systems.",
  summaryMore:
    "I like software that stays reliable, modern architecture when it earns its keep, and the seam where a traditional backend meets an AI-powered tool.",
  creed:
    "Core backend Java by trade. Curious about AI, architecture, and everything that makes systems better.",
  lines: [
    "Backend Java Developer",
    "Spring Boot & microservices",
    "APIs, auth, and AI-powered apps",
  ],
  now: "Host Your Event, a ShopNest catalog MCP server, and NeetCode in Java.",
} as const

export type Lane =
  | "platforms"
  | "services"
  | "ai"
  | "systems"
  | "fullstack"

export const lanes: { id: Lane | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "platforms", label: "Platforms" },
  { id: "services", label: "Services" },
  { id: "ai", label: "AI" },
  { id: "systems", label: "Systems" },
  { id: "fullstack", label: "Full stack" },
]

export type Skill = {
  id: string
  name: string
  note: string
}

export const skillGroups: { id: string; label: string; items: Skill[] }[] = [
  {
    id: "backend",
    label: "Backend",
    items: [
      {
        id: "java",
        name: "Java",
        note: "The default language. Host Your Event and the auth service target Java 17.",
      },
      {
        id: "spring",
        name: "Spring",
        note: "Spring for web, data, and security around the services below.",
      },
      {
        id: "spring-boot",
        name: "Spring Boot",
        note: "Boot apps for events, catalog, auth, appointments, and CRUD services.",
      },
      {
        id: "hibernate",
        name: "Hibernate",
        note: "JPA mappings, including a repo dedicated to custom queries.",
      },
      {
        id: "maven",
        name: "Maven",
        note: "Builds the services. The catalog MCP server ships as one shaded jar.",
      },
      {
        id: "rest",
        name: "REST APIs",
        note: "Register, login, booking, and catalog endpoints with a clear contract.",
      },
      {
        id: "kafka",
        name: "Kafka",
        note: "On the profile as part of the backend toolkit, next to the Spring services.",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & data",
    items: [
      {
        id: "javascript",
        name: "JavaScript",
        note: "Used alongside React for the event planner and employee screens.",
      },
      {
        id: "react",
        name: "React",
        note: "Host Your Event frontend and the employee management UI.",
      },
      {
        id: "html",
        name: "HTML5",
        note: "Markup for the full-stack projects that ship a browser UI.",
      },
      {
        id: "css",
        name: "CSS3",
        note: "Styling for those same browser UIs.",
      },
      {
        id: "mysql",
        name: "MySQL",
        note: "The database behind Host Your Event and the auth service.",
      },
      {
        id: "firebase",
        name: "Firebase",
        note: "A Spring Boot project wired to Firebase.",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & learning",
    items: [
      {
        id: "python",
        name: "Python",
        note: "Cover Letter Generator, a small Groq-backed app deployed on Vercel.",
      },
      {
        id: "docker",
        name: "Docker",
        note: "Listed with the cloud-native tools I'm exploring beside the JVM.",
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        note: "Listed with Docker as part of the cloud-native learning track.",
      },
      {
        id: "git",
        name: "Git",
        note: "Everything public lives under github.com/gagan09356.",
      },
      {
        id: "actions",
        name: "GitHub Actions",
        note: "On the profile next to Jenkins as CI tooling.",
      },
      {
        id: "jenkins",
        name: "Jenkins",
        note: "On the profile next to GitHub Actions as CI tooling.",
      },
      {
        id: "agents",
        name: "AI agents",
        note: "An MCP server for a product catalog, plus a cover-letter model on Groq.",
      },
    ],
  },
]

export const allSkills = skillGroups.flatMap((group) => group.items)

export type ProjectLink = { label: string; href: string }

export type Project = {
  slug: string
  name: string
  summary: string
  detail: string
  language: string
  stack: string[]
  skills: string[]
  lanes: Lane[]
  links: ProjectLink[]
  files: string[]
  note: string
}

export const projects: Project[] = [
  {
    slug: "host-your-event",
    name: "Host Your Event",
    summary:
      "Event and venue booking. Planners request halls, hosts accept, then payment starts.",
    detail:
      "A Spring Boot platform for planning events and booking venues, with a React frontend for the booking flow. A planner asks for one or more halls with a start, an end, a guest count, and a note. The host accepts or declines while the request is pending. After acceptance, checkout starts an order and confirming it marks the booking paid. Each role has its own booking list.",
    language: "Java",
    stack: ["Java 17", "Spring Boot 4", "MySQL", "React", "TypeScript"],
    skills: ["java", "spring", "spring-boot", "mysql", "react", "javascript", "maven", "rest"],
    lanes: ["platforms", "fullstack"],
    links: [
      { label: "API", href: "https://github.com/gagan09356/HostYourEvent" },
      {
        label: "Frontend",
        href: "https://github.com/gagan09356/HostYourEventFrontend",
      },
    ],
    files: [
      "HostYourEvent/",
      "src/main/java · Spring Boot 4",
      "MySQL · venues, halls, requests",
      "HostYourEventFrontend/",
      "sign in → request halls → host decision → pay",
    ],
    note: "POST a hall request while it is pending. Payment starts only after the host accepts.",
  },
  {
    slug: "catalog-mcp",
    name: "Catalog MCP Server",
    summary:
      "A Java MCP server that exposes the ShopNest catalog over stdio.",
    detail:
      "A small Model Context Protocol server, built with Java and Maven, that gives MCP clients the ShopNest product catalog. An inspector or a desktop agent launches the shaded jar and speaks JSON-RPC on stdin and stdout. It negotiates protocol 2025-06-18 and publishes three tools. The transport is stdio, so the process has no HTTP port.",
    language: "Java",
    stack: ["Java", "Maven", "MCP SDK 2.0.1", "stdio"],
    skills: ["java", "maven", "agents"],
    lanes: ["ai", "services"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/ProductCatalogMCPServer",
      },
    ],
    files: [
      "catalogmcp/",
      "shaded jar · maven-shade-plugin",
      "transport · stdio",
      "protocol · 2025-06-18",
      "tools · 3",
    ],
    note: "The sibling Product Catalog repo is the REST service this server sits beside.",
  },
  {
    slug: "user-auth",
    name: "User Auth Service",
    summary:
      "Email and password registration, a JWT on login, and a filter in front of protected routes.",
    detail:
      "A Spring Boot auth service. POST /auth/register creates a user from email and password. POST /auth/login returns a JWT. Protected routes, including GET /user/me and GET /user/validate, expect Authorization: Bearer. A JWT filter checks the token before the handler runs. It needs Java 17, Maven, MySQL, and the environment variables DB_PASS and JWT_SECRET.",
    language: "Java",
    stack: ["Java 17", "Spring Boot", "JWT", "MySQL", "Maven"],
    skills: ["java", "spring", "spring-boot", "mysql", "rest", "maven"],
    lanes: ["services"],
    links: [
      { label: "Repository", href: "https://github.com/gagan09356/UserAuthService" },
    ],
    files: [
      "POST /auth/register",
      "POST /auth/login",
      "GET  /user/me",
      "GET  /user/validate",
      "env · DB_PASS, JWT_SECRET",
    ],
    note: "The runnable jar is produced with ./mvnw clean package -DskipTests.",
  },
  {
    slug: "cover-letter",
    name: "Cover Letter Generator",
    summary:
      "Paste a CV, get a cover letter. Python, Groq, and a live Vercel deploy.",
    detail:
      "A lightweight web app that writes a professional cover letter from CV text so an application does not start from a blank page. It runs on Python 3.9+ and calls a Groq model. The public demo is deployed on Vercel.",
    language: "Python",
    stack: ["Python 3.9+", "Groq", "Vercel"],
    skills: ["python", "agents"],
    lanes: ["ai"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/CoverLetterGenerator",
      },
      { label: "Live demo", href: "https://cover-letter-generator-opal.vercel.app/" },
    ],
    files: [
      "input · CV text",
      "model · Groq",
      "output · cover letter",
      "host · Vercel",
    ],
    note: "This is the one project with a public URL you can try without cloning.",
  },
  {
    slug: "product-catalog",
    name: "Product Catalog",
    summary: "Backend product catalog service with REST APIs, paired with the MCP server.",
    detail:
      "The REST side of the catalog work. The public profile describes it as a backend product catalog service. The MCP server next to it is how agents read that catalog without an HTTP hop.",
    language: "Java",
    stack: ["Java", "Spring Boot", "REST"],
    skills: ["java", "spring", "spring-boot", "rest"],
    lanes: ["services"],
    links: [
      { label: "Repository", href: "https://github.com/gagan09356/ProductCatalog" },
    ],
    files: ["ProductCatalog/", "REST API", "pairs with catalogmcp"],
    note: "Described from the GitHub profile. The repo has no README of its own.",
  },
  {
    slug: "employee-management",
    name: "Employee Management",
    summary: "Employee CRUD with a React client and a Spring Boot API.",
    detail:
      "A full-stack CRUD application for employee records. The repository description is a React frontend on a Spring Boot backend.",
    language: "Java",
    stack: ["Java", "Spring Boot", "React"],
    skills: ["java", "spring", "spring-boot", "react", "javascript", "rest"],
    lanes: ["fullstack"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/Employee_Management",
      },
    ],
    files: ["React client", "Spring Boot API", "employee CRUD"],
    note: "An earlier full-stack slice: screens in React, records in Spring.",
  },
  {
    slug: "online-appointment",
    name: "Online Appointment",
    summary: "An appointment site for a clinic.",
    detail:
      "A web project for booking appointments at a clinic. The repository is the whole site, not a library.",
    language: "Web",
    stack: ["Web", "Appointments"],
    skills: ["javascript", "html", "css"],
    lanes: ["fullstack", "platforms"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/OnlineAppointment-",
      },
    ],
    files: ["clinic appointments", "browser app"],
    note: "Repo name keeps the trailing hyphen: OnlineAppointment-.",
  },
  {
    slug: "bookmyshow-lld",
    name: "BookMyShow LLD",
    summary: "Low-level design for a ticket-booking flow, in Java.",
    detail:
      "A low-level design exercise inspired by movie ticket booking. It sits with the other systems sketches: tickets, payments, and how the objects fit together before a framework shows up.",
    language: "Java",
    stack: ["Java", "Low-level design"],
    skills: ["java"],
    lanes: ["systems"],
    links: [
      { label: "Repository", href: "https://github.com/gagan09356/BookMyShowLLD" },
    ],
    files: ["booking objects", "Java"],
    note: "A design repo. The profile lists it under both projects and practice.",
  },
  {
    slug: "universal-ticket",
    name: "Universal Ticket System",
    summary: "A Java ticketing system.",
    detail:
      "A ticketing implementation in Java, from the same stretch of work as the booking design studies.",
    language: "Java",
    stack: ["Java"],
    skills: ["java"],
    lanes: ["systems"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/UniversalTicketSystem",
      },
    ],
    files: ["tickets", "Java"],
    note: "The profile describes it as a ticketing system implementation.",
  },
  {
    slug: "payment-gateway",
    name: "Payment Gateway",
    summary: "A Java study of payment-gateway flow, built with Spring Boot.",
    detail:
      "A Spring Boot study of payment-gateway concepts and how a charge moves through the flow. The repository name is spelled PaymentGatway.",
    language: "Java",
    stack: ["Java", "Spring Boot"],
    skills: ["java", "spring", "spring-boot"],
    lanes: ["systems", "services"],
    links: [
      { label: "Repository", href: "https://github.com/gagan09356/PaymentGatway" },
    ],
    files: ["PaymentGatway/", "payment flow study"],
    note: "The GitHub repo keeps the original spelling, PaymentGatway.",
  },
  {
    slug: "spring-firebase",
    name: "Spring Boot with Firebase",
    summary: "Spring Boot connected to Firebase.",
    detail:
      "A Java project whose repository is Spring Boot integrated with Firebase. The name is the spec: SprtngBootWithFireBase.",
    language: "Java",
    stack: ["Java", "Spring Boot", "Firebase"],
    skills: ["java", "spring", "spring-boot", "firebase"],
    lanes: ["services"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/SprtngBootWithFireBase",
      },
    ],
    files: ["Spring Boot", "Firebase"],
    note: "No README in the repo. The description is the integration the name states.",
  },
  {
    slug: "tweet-telegram",
    name: "Tweet to Telegram",
    summary: "Forwards tweets into a Telegram chat. You bring the API keys.",
    detail:
      "A Java app that needs a Twitter developer app and a Telegram bot. The repository walks through creating the developer account and then filling API key, access token, bot id, and chat id in TweetToTelegramApp. Those values stay on your machine.",
    language: "Java",
    stack: ["Java", "Twitter API", "Telegram"],
    skills: ["java"],
    lanes: ["services"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/TweetNotificationToTelegram",
      },
    ],
    files: ["TweetToTelegramApp.java", "Twitter credentials", "Telegram bot + chat"],
    note: "Credentials are placeholders in the source. Nothing secret is published here.",
  },
  {
    slug: "jpa-crud",
    name: "JPA CRUD with custom queries",
    summary: "Spring Boot CRUD through JPA, plus queries that are not the defaults.",
    detail:
      "A focused backend exercise: basic create, read, update, and delete with Spring Data JPA, then custom queries beside the derived ones.",
    language: "Java",
    stack: ["Java", "Spring Boot", "JPA", "Hibernate"],
    skills: ["java", "spring", "spring-boot", "hibernate"],
    lanes: ["services"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/gagan09356/JPACrudwithCustomQuery",
      },
    ],
    files: ["entity", "repository", "custom query"],
    note: "The README is one line, and it is accurate: CRUD plus custom queries.",
  },
]

export const practice = [
  {
    slug: "neetcode",
    name: "NeetCode submissions",
    summary: "Java solutions from NeetCode.io practice.",
    href: "https://github.com/gagan09356/neetcode-submissions",
    meta: "Java · active",
  },
  {
    slug: "leetcode",
    name: "LeetCode",
    summary: "The practice profile linked from the GitHub README.",
    href: "https://leetcode.com/u/ppkSZIabhw/",
    meta: "Profile",
  },
  {
    slug: "spring-rest",
    name: "Master Spring Boot REST",
    summary: "A reference repo of REST examples kept beside the services.",
    href: "https://github.com/gagan09356/Master_SprinBoot_REST",
    meta: "Java · reference",
  },
] as const

export const focus = [
  {
    id: "services" as const,
    title: "APIs that stay boring",
    copy: "Auth, catalog, and CRUD. A token, a filter, a query you can read six months later.",
  },
  {
    id: "platforms" as const,
    title: "A booking platform",
    copy: "Host Your Event: halls, a host's yes or no, and payment only after that yes.",
  },
  {
    id: "systems" as const,
    title: "Systems on paper",
    copy: "Ticket booking, a ticket system, and a payment-gateway study before the framework.",
  },
  {
    id: "ai" as const,
    title: "AI next to the JVM",
    copy: "An MCP server over stdio, and a cover letter written from a CV.",
  },
]

export const heroFiles = [
  {
    id: "booking",
    filename: "booking.flow",
    caption: "Host Your Event",
    body: `planner requests halls
  start, end, guests, note

host
  accept | decline     # while pending

on accept
  checkout starts an order
  confirm marks it paid

each role keeps a booking list`,
    output: "pending → host accepts → checkout → paid",
  },
  {
    id: "auth",
    filename: "auth.http",
    caption: "User Auth Service",
    body: `POST /auth/register
POST /auth/login          # returns a JWT

GET /user/me
GET /user/validate
Authorization: Bearer <token>

Java 17 · Maven · MySQL
DB_PASS · JWT_SECRET`,
    output: "201 created · jwt issued · filter on the protected routes",
  },
  {
    id: "mcp",
    filename: "catalog.mcp",
    caption: "Catalog MCP Server",
    body: `transport   stdio
protocol   2025-06-18
sdk        mcp 2.0.1
build      maven shade → one jar
tools      3
catalog    ShopNest

# stdio only
# an MCP client launches the jar`,
    output: "stdio ready · 3 tools · no HTTP port",
  },
] as const

export const sections = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "practice", label: "Practice" },
  { id: "contact", label: "Contact" },
] as const

export function skillById(id: string) {
  return allSkills.find((skill) => skill.id === id)
}

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function filterProjects(options: {
  query: string
  lane: Lane | "all"
  skill: string | null
}) {
  const query = options.query.trim().toLowerCase()
  return projects.filter((project) => {
    if (options.lane !== "all" && !project.lanes.includes(options.lane)) return false
    if (options.skill && !project.skills.includes(options.skill)) return false
    if (!query) return true
    const haystack = [
      project.name,
      project.summary,
      project.detail,
      project.language,
      project.stack.join(" "),
      project.slug,
    ]
      .join(" ")
      .toLowerCase()
    return haystack.includes(query)
  })
}
