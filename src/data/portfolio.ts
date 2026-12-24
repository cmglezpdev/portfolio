import type { AdditionalWork, EarlierExperience, Experience, OpenSourceContribution, Product, ProductStage, Profile, Project } from '../types/portfolio';

export const profile: Profile = {
  name: 'Carlos Manuel González',
  shortName: 'Carlos Manuel',
  title: 'AI Software Engineer',
  email: 'carlos@cmglezp.dev',
  location: 'Mexico',
  description: 'I build backend services, payment systems, and full-stack SaaS products, including AI-powered applications with agentic workflows. I care about scalable systems, software architecture, and system design. I use coding agents in my daily development workflow. B.Sc. in Computer Science.',
  portrait: '/images/profile/carlos-manuel.webp',
  socials: [
    { label: 'GitHub', url: 'https://github.com/cmglezpdev' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/cmglezpdev/' },
    { label: 'X / Twitter', url: 'https://twitter.com/cmglezpdev' },
  ],
};

export const sectionIntros = {
  experience: 'My work across healthcare software, SaaS platforms, payments, and AI applications.',
  work: ['Personal products and small tools.', 'Things I wanted to exist, so I built them.'],
  openSource: 'Pull requests to tools I use every day.',
  articles: 'Notes on agents and software, with my own numbers when I have them.',
};

export const about: string[] = [
  'I\'m a Cuban software engineer based in Mexico and a Computer Science graduate of the University of Havana. I started in backend development, building services for payments and business operations, then took on technical leadership and full-stack product development.',
  'I work across backend services, full-stack products, and AI-powered applications. I\'m especially interested in scalable systems, software architecture, and system design. I\'m growing my AI engineering practice by building AI features and full AI applications. In my daily work, I use coding agents for implementation, review, and iteration.',
];

export const capabilities: { title: string; text: string }[] = [
  { title: 'Build applications', text: 'TypeScript · NestJS · React · C# / .NET · PostgreSQL' },
  { title: 'Engineer AI features', text: 'Vercel AI SDK · Tool calling · RAG · MCP · Evaluation' },
  { title: 'Deploy & operate', text: 'Docker · Dokploy · CI/CD · Grafana · AWS' },
  { title: 'Explore infrastructure', text: 'AWS · Terraform · Infrastructure as code' },
];

export const experience: Experience[] = [
  {
    company: 'AOShield Solutions',
    location: 'Canada · Remote',
    logo: '/images/companies/aoshield.webp',
    period: { start: '2026-09' },
    current: true,
    context: 'Healthcare software',
    roles: [{
      title: 'Software Engineer',
      period: { start: '2026-09' },
      description: 'Developing healthcare software for a Canadian client, working primarily on the C# / .NET Core API and related React and TypeScript interfaces in an Azure-hosted environment.',
      points: [
        'Modernizing legacy API workflows across multiple entities to use the platform\'s shared claims-based authorization patterns.',
        'Shipping fixes and refactoring application services and shared packages used across the API and frontend.',
        'Participating in sprint planning and code reviews, delivering product integrations and deploying API and frontend changes to production.',
        'Helping individual teammates adopt AI-assisted development through hands-on guidance on MCP, reusable skills, and workflow automation, including generating and automating tests for parts of the codebase.',
      ],
      tags: ['C#', '.NET Core', 'React', 'TypeScript', 'Azure'],
    }],
  },
  {
    company: 'Dara Services',
    location: 'Odessa, Texas, United States · Remote',
    logo: '/images/companies/dara.webp',
    period: { start: '2023-10', end: '2026-09' },
    current: false,
    roles: [
      {
        title: 'Software Engineer · Technical Lead',
        period: { start: '2026-01', end: '2026-09' },
        description: 'Led development of a new multi-tenant agency platform, built from scratch as a modular monolith with NestJS and React.',
        points: [
          'Initially coordinated five developers across backend, web, and mobile, defining tasks, reviewing code, and directing architecture. Later took ownership of full-stack implementation as the team became smaller.',
          'Designed and implemented modules for operations, products, commerce, AI agents, flight-ticket records, and customer communications across WhatsApp, Instagram and Messenger, with agency-scoped data and configurable business workflows.',
          'Built AI agents with Vercel AI SDK and AI Gateway, including model selection, business tools, document retrieval, and external MCP connections. Added tool approvals, structured results in chat, and usage and cost tracking.',
          'Built scheduled agents for recurring tasks and automated workflows within the platform.',
          'Implemented configurable roles and attribute-based permission conditions shared by API requests and agent tools. Translated supported conditions into database query filters.',
          'Configured self-hosted deployment with Docker and Dokploy, automated image delivery through CI/CD, and integrated AWS S3 document storage using CDK.',
          'Built observability with Grafana, Prometheus, and Loki, including application logs and dashboards for infrastructure, API performance, and AI usage.',
        ],
        tags: ['TypeScript', 'NestJS', 'React', 'PostgreSQL', 'Redis', 'Modular monolith', 'AI agents', 'AWS S3', 'Self-hosted', 'Docker', 'Dokploy', 'CI/CD', 'Grafana'],
        caseStudy: '/work/dara-platform/',
      },
      {
        title: 'Backend Software Engineer',
        period: { start: '2023-10', end: '2026-01' },
        description: 'Built backend services for an earlier microservices platform supporting remittances, commerce, and customer communications.',
        points: [
          'Built a remittance backend with Supabase and PostgreSQL processing up to 9,000 monthly transactions. Implemented payment-state tracking, idempotent partner requests, and delivery and settlement records.',
          'Developed a multi-provider payment gateway with a common integration layer for Stripe, Openpay, NMI, and Elavon.',
          'Designed and maintained domain microservices for CRM, commerce, mobile recharges, identity, payments, and customer support across WhatsApp, Instagram, and Messenger.',
          'Implemented backend services with NestJS, PostgreSQL, Redis, and RabbitMQ, and worked on .NET services with GraphQL. Delivered Docker-based services on self-hosted infrastructure alongside product and engineering teams.',
          'During the transition, optimized Docker images and CI pipelines, reducing typical build times by approximately 60% and lowering GitHub Actions costs.',
        ],
        tags: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Supabase', '.NET', 'GraphQL', 'RabbitMQ', 'Microservices', 'Docker', 'Self-hosted', 'Payments'],
      },
    ],
  },
];

export const earlierExperience: EarlierExperience[] = [
  {
    company: 'DasMex',
    location: 'Mexico · Remote',
    logo: '/images/companies/dasmex.webp',
    title: 'Full-stack Developer',
    period: { start: '2023-08', end: '2023-11' },
    description: 'Built full-stack features for Biomas, a pet management and services platform.',
    points: [
      'Developed Next.js interfaces and NestJS backend API routes for platform products and services.',
      'Integrated MercadoPago and PayPal into checkout and payment workflows.',
      'Built scheduling, job management, and service listings for veterinary and animal care professionals, working on new platform capabilities.',
    ],
    tags: ['Next.js', 'NestJS', 'TypeScript', 'GraphQL', 'MercadoPago', 'PayPal'],
  },
  {
    company: 'NTSprint',
    location: 'Seattle, Washington, United States · Remote',
    logo: '/images/companies/ntsprint.webp',
    title: 'Software Engineer Intern',
    period: { start: '2023-02', end: '2023-03' },
    description: 'Maintained a real estate web application during a two-month internship.',
    points: [
      'Updated ASP.NET Web Forms interfaces, fixed frontend defects, and wrote SQL queries for data retrieval and database maintenance.',
      'Worked with designers and developers in a Scrum team.',
    ],
    tags: ['C#', 'ASP.NET Web Forms', 'SQL Server'],
  },
];

export const projects: Project[] = [
  {
    slug: 'nativo',
    name: 'Nativo',
    category: 'Personal product',
    headline: 'Practice English with your own texts, browser-generated audio, and writing feedback.',
    summary: 'An English-learning app that turns pasted texts into reading lessons with audio generated locally in the browser, contextual vocabulary, and idiom detection. A writing editor provides corrections you can accept or reject.',
    status: 'In active development',
    visual: 'nativo',
    images: [
      { src: '/images/projects/nativo/read-lesson.webp', description: 'Nativo reading view with audio playback and contextual vocabulary definitions.' },
      { src: '/images/projects/nativo/lesson-library.webp', description: 'Nativo lesson library with imported texts and generated audio.' },
      { src: '/images/projects/nativo/writing.webp', description: 'Nativo writing editor with grammar suggestions to accept or reject.' },
    ],
    featured: true,
    tags: ['Full-stack', 'Applied AI', 'Text-to-speech', 'Language learning', 'Stripe'],
    links: [{ label: 'Visit Nativo', url: 'https://soundlikenative.com' }],
    sourceNote: 'Private source code',
    overview: 'Nativo brings reading, listening, vocabulary, and writing practice into one application. You choose the material: a passage from a book, an article, or any text you want to study. A speech model downloaded into the browser generates the audio locally.',
    howItWorks: [
      'Create a lesson by pasting its content and adding a title, description, and optional source information. Generate its audio to listen to the lesson or individual sentences while reading in sentence or page view. The generated audio is saved for later playback.',
      'Words are highlighted according to how well you know them. Select a word or phrase to see its contextual meaning and pronunciation, hear it aloud, or add a note. Mark words as ignored or assign a familiarity level; known words stop being highlighted. An optional English-level setting initializes familiar vocabulary from earlier levels so common words do not clutter the reading view. You can also reveal a Spanish translation.',
      'Expression detection is optional. Run it on a lesson to identify and save phrasal verbs and idioms for study. For writing practice, create a document and use Check to review grammar and coherence feedback, accepting or rejecting individual corrections.',
    ],
    decisions: [
      { title: 'Paste content directly', text: 'I chose copy and paste rather than automatic article scraping. It gives the user control over the exact passage and avoids unreliable extraction and formatting across different websites.' },
      { title: 'Detect expressions, then validate their context', text: 'I split lesson text into chunks and extract idioms and phrasal verbs in separate calls. A second stage validates each candidate against the surrounding text to reduce false positives. Accepted and rejected results are stored for review, and I use reference examples and a comparison script to evaluate changes.' },
    ],
  },
  {
    slug: 'linkseek',
    name: 'LinkSeek',
    category: 'Personal product',
    headline: 'Save, organize, and find links with their notes and related resources.',
    summary: 'A bookmark manager with editable page details, collections, tags, notes, and related links. It fetches available page metadata when you add a URL.',
    status: 'Working product',
    visual: 'linkseek',
    images: [
      { src: '/images/projects/linkseek/library.webp', description: 'LinkSeek bookmark library with search and nested collections.' },
      { src: '/images/projects/linkseek/bookmark-details.webp', description: 'LinkSeek bookmark details with tags, related links, and notes.' },
      { src: '/images/projects/linkseek/import-links.webp', description: 'LinkSeek import dialog for saving multiple links into collections.' },
      { src: '/images/projects/linkseek/landing-page.webp', description: 'LinkSeek landing page introducing the bookmark manager.' },
    ],
    featured: true,
    tags: ['Full-stack', 'Bookmark management', 'Product development'],
    links: [{ label: 'Visit LinkSeek', url: 'https://linkseek.app' }],
    sourceNote: 'Private source code',
    overview: 'LinkSeek is a bookmark manager for collecting web resources and keeping the context that makes them useful. Alongside each URL, you can store a title, description, image, and notes, then organize it in a collection or connect it to related links.',
    howItWorks: [
      'After signing up, paste a URL to add a bookmark. LinkSeek fetches the page and tries to retrieve its title, description, favicon, and social preview image. You can edit the details before saving and add your own notes.',
      'Use collections and tags to organize your library, and search to find saved resources. Related links connect individual bookmarks without requiring them to belong to the same collection.',
    ],
    decisions: [],
  },
  {
    slug: 'openwhispr-proxy',
    name: 'OpenWhispr Proxy',
    category: 'Open-source tool',
    headline: 'Connect OpenWhispr to Vercel AI Gateway and track your dictation usage.',
    summary: 'A local proxy that adapts OpenWhispr\'s audio transcription requests for Vercel AI Gateway and routes transcript cleanup through the same service. Includes a usage dashboard, SQLite request history, and a prebuilt Docker image.',
    status: 'Open source',
    visual: 'proxy',
    images: [
      { src: '/images/projects/openwhispr-proxy/banner.webp', description: 'OpenWhispr Proxy routes voice requests through an AI Gateway and tracks usage.' },
      { src: '/images/projects/openwhispr-proxy/dashboard.webp', description: 'OpenWhispr Proxy dashboard with request filters, usage charts, costs, and request history.' },
    ],
    featured: true,
    tags: ['Backend', 'AI integration', 'NestJS', 'Docker', 'SQLite'],
    links: [{ label: 'View source', url: 'https://github.com/cmglezpdev/openwhispr-proxy' }],
    sourceNote: 'Public source code',
    overview: 'OpenWhispr Proxy lets OpenWhispr use Vercel AI Gateway for audio transcription and transcript cleanup. It runs locally between the application and the gateway, adapting the audio API format and recording usage for both audio and text requests.',
    howItWorks: [
      'Run the proxy and configure OpenWhispr to send requests to it. The proxy maps the incoming parameters to the gateway\'s API and returns responses in the format OpenWhispr expects. A prebuilt Docker image is available through GitHub Container Registry, so you can run it without building the image yourself.',
      'Each request is recorded in SQLite. The dashboard shows recorded costs, audio duration, activity over time, and usage by model. A searchable request table supports filters such as date range, operation, model, and cost, so you can inspect transcription and text-cleanup activity in one place.',
      'Open `/dashboard` on your local proxy address to explore the dashboard.',
    ],
    decisions: [
      { title: 'Adapt the existing client requests', text: 'I inspected the endpoints, parameters, and response formats OpenWhispr uses and implemented the corresponding routes in NestJS with the Vercel AI SDK. Text requests already work with the gateway\'s OpenAI-compatible API; the audio transcription format is the compatibility gap the proxy handles.' },
      { title: 'Keep request history locally', text: 'I added SQLite to retain per-request usage and cost records, then built a dashboard over that history. Docker volume persistence keeps the records between container restarts.' },
    ],
  },
  {
    slug: 'dara-platform',
    format: 'case-study',
    name: 'Dara agency platform',
    category: 'Professional work · Dara Services',
    headline: 'A multi-tenant platform with shared business modules and configurable AI agents.',
    summary: 'Engineering decisions behind Dara\'s agency platform: a modular monolith, shared contracts, AI tools with user-level permissions, and a smaller set of supported models.',
    status: 'Small early-user rollout',
    visual: 'agents',
    images: [],
    featured: false,
    tags: ['TypeScript', 'NestJS', 'React', 'Modular monolith', 'AI agents', 'Access control'],
    links: [],
    sourceNote: 'Selected architecture and implementation decisions',
    overview: 'Dara\'s earlier platform was built for the company\'s own operations. Its roles, integrations, and commerce workflows assumed a single business. The new product would let independent agencies subscribe to business modules and manage their own organizations. That required rethinking the domain, authentication, and data boundaries.',
    problem: 'I designed the application architecture and worked across the NestJS backend and React frontend. With a shrinking team, a limited infrastructure budget, and pressure to ship an MVP, I prioritized simpler deployment and shared code. The existing business assumptions made adapting the old system less practical than starting a new product.',
    contributions: [
      'Built business modules, organization-scoped permissions, and agent interfaces with tools, document retrieval, external MCP connections, and usage tracking.',
      'Set up self-hosted deployment and CI/CD. Moved image builds to GitHub Actions to avoid competing with the running application for server resources.',
    ],
    decisions: [
      { title: 'Keep module boundaries without separate services', text: 'The earlier microservices added communication and deployment overhead. I chose a modular monolith so a smaller team could operate one backend. Modules owned their data and interacted through contracts, dependency injection, or events. The trade-off was enforcing those boundaries inside a shared codebase. Reviews caught cross-module dependencies, including AI-generated ones, that needed refactoring. I used explicit development rules and code review to keep one module from reaching directly into another\'s repositories.' },
      { title: 'Share contracts and client logic across applications', text: 'I organized the API, web, and mobile applications in a Turborepo monorepo. Shared Zod schemas supplied validation and types; shared services and hooks handled API calls and client logic. The web used these packages first, and the mobile administration app reused them as development began. This reduced duplicated logic and made corrections reusable. TypeScript caught incompatible type changes, while shared runtime validation kept constraints consistent. Keeping the code together also gave coding agents context across application boundaries.' },
      { title: 'Run agent tools through existing business services', text: 'Agents helped users query several modules without navigating each screen. During early use, a flight-business user asked for upcoming flights and records awaiting payment confirmation. Tools reused the same services as the ordinary interface. Each tool could run directly, request approval, or be disabled. Approval allowed the tool to execute; the backend still checked the acting user\'s permissions. If that user lacked permission, the operation failed and the agent received the error. This kept business authorization in the backend while letting users control which actions an agent could attempt.' },
      { title: 'Support a smaller, tested set of models', text: 'Offering more models also meant supporting differences in tool-calling capabilities, provider requirements, cost, and behavior. I narrowed the list to models I had manually tested with the agents, using public comparisons to help select candidates. This made compatibility easier to check with the time available. Those were practical manual checks, not a formal quality-evaluation system. Supporting another model meant checking it before enabling it.' },
    ],
    outcome: 'The platform had roughly three months of production use before I left, with a small group of early customers and direct onboarding. Flights saw real use; operations and interactive agents had limited adoption. Recurring agents remained experimental and were tested internally.',
    next: 'I would start with a narrower MVP. Configurable permission conditions anticipated future needs but took substantial effort to implement and verify, while few were used. I would keep entity-and-action permissions and add conditional rules as concrete workflows required them. Faster implementation with AI did not remove the need to validate demand or limit complexity.',
  },
];

// Stages describe where a product is, not its version: version numbers go stale here.
// `filled` draws a solid dot; the others get a hollow one.
export const productStages: Record<ProductStage, { label: string; filled: boolean }> = {
  available: { label: 'Available', filled: true },
  beta: { label: 'Beta', filled: false },
  early: { label: 'Early development', filled: false },
};

export const products: Product[] = [
  {
    name: 'OpenYap',
    kind: 'macOS app · Dictation',
    stage: 'available',
    description: 'Open-source dictation for macOS. Press a hotkey, speak, and it pastes the cleaned text at your cursor, using your own API key.',
    stack: ['Electron', 'React', 'Swift', 'AI SDK'],
    website: 'https://openyap.cmglezp.dev',
    source: 'https://github.com/cmglezpdev/openyap',
    images: [
      { src: '/images/projects/openyap/banner.webp', description: 'OpenYap analytics view with words, audio time, requests, and cost, above a dictation in progress.' },
      { src: '/images/projects/openyap/website.webp', description: 'OpenYap website: stop typing, talk into any app.' },
    ],
  },
  {
    name: 'Dogear',
    kind: 'macOS app · Reading',
    stage: 'available',
    description: 'A free PDF and EPUB reader for Mac with highlights, notes, ink, and reading stats. Your books and notes stay on your computer. Next I want an MCP server so an AI agent can read a book together with my notes on it.',
    stack: ['Electron', 'React', 'PDF.js', 'foliate-js'],
    website: 'https://dogear.cmglezp.dev',
    source: 'https://github.com/cmglezpdev/dogear',
    images: [
      { src: '/images/projects/dogear/reader.webp', description: 'Dogear reading view with highlights, a freehand stroke, a sticky note, and the notes panel.' },
      { src: '/images/projects/dogear/statistics.webp', description: 'Dogear reading statistics with streaks, a calendar of reading days, and progress by book.' },
      { src: '/images/projects/dogear/website.webp', description: 'Dogear website, where you can highlight lines and leave notes on the page itself.' },
    ],
  },
  {
    name: 'Reclaim',
    kind: 'macOS app · Developer tooling',
    stage: 'early',
    description: 'A desktop app that shows what fills the disk on a developer Mac and cleans it safely: app and package manager caches, build output such as node_modules and target, old Git worktrees from coding agents, and Docker data. Every cleanup goes through a plan you review first. Built with Rust and Tauri, in early development.',
    stack: ['Rust', 'Tauri', 'React'],
    source: 'https://github.com/cmglezpdev/reclaim',
    images: [
      { src: '/images/projects/reclaim/overview.webp', description: 'Reclaim overview splitting 308 GB into what can go without a check, what needs a look first, and your own files.' },
      { src: '/images/projects/reclaim/caches.webp', description: 'Reclaim caches list with size, risk, and whether each cache regenerates.' },
      { src: '/images/projects/reclaim/worktrees.webp', description: 'Reclaim worktrees list with a safe-to-delete verdict and the branch of each worktree.' },
    ],
    icon: '/images/projects/reclaim/icon.webp',
  },
  {
    name: 'Refined AzDO',
    kind: 'Browser extension · Developer tooling',
    stage: 'available',
    description: 'A browser extension that adds many small improvements to Azure DevOps, in the spirit of Refined GitHub. It started with pull requests, and I am extending it to the rest of the site.',
    stack: ['TypeScript', 'WXT', 'React'],
    website: 'https://refined-azdo.cmglezp.dev',
    source: 'https://github.com/cmglezpdev/refined-azdo',
    images: [
      { src: '/images/projects/refined-azdo/website.webp', description: 'Refined AzDO website: Azure DevOps, refined, with the pull request list as the extension shows it.' },
      { src: '/images/projects/refined-azdo/status.webp', description: 'Refined AzDO shows what each pull request waits on, with every required check behind its icon.' },
      { src: '/images/projects/refined-azdo/prompt.webp', description: 'Refined AzDO prompt menu that hands the active comments of a pull request to your coding agent.' },
      { src: '/images/projects/refined-azdo/repository.webp', description: 'Refined AzDO files view, where the tree can browse the whole repository and not only the changed files.' },
      { src: '/images/projects/refined-azdo/blame.webp', description: 'Refined AzDO blame on click, with the author, date, commit and pull request of a line.' },
    ],
  },
  {
    name: 'Veta',
    kind: 'CLI · Developer tooling',
    stage: 'available',
    description: 'A CLI that turns a YouTube video or playlist into a clean Markdown transcript, with chapters as headings and every paragraph linked to its exact second. It also writes a prompt so your AI agent can turn the transcript into timestamped study notes. Open source.',
    stack: ['TypeScript', 'Node', 'yt-dlp'],
    website: 'https://veta.cmglezp.dev',
    source: 'https://github.com/cmglezpdev/veta',
    images: [
      { src: '/images/projects/veta/website.webp', description: 'Veta website, laid out like a terminal UI, with saved videos and a transcript preview.' },
      { src: '/images/projects/veta/banner.webp', description: 'Veta banner: a video turned into a chaptered transcript with timestamps.' },
    ],
  },
  {
    name: 'Caffeinate',
    kind: 'Desktop app · CLI',
    stage: 'available',
    description: 'A menu bar app and command-line tool that keeps your computer awake while a build, a download, or any long task runs. Built with Rust and Tauri for macOS, Windows, and Linux.',
    stack: ['Rust', 'Tauri'],
    website: 'https://caffeinate.cmglezp.dev',
    source: 'https://github.com/cmglezpdev/caffeinate',
    images: [
      { src: '/images/projects/caffeinate/website.webp', description: 'Caffeinate website with the install command and the menu bar cup.' },
    ],
  },
];

export const additionalWork: AdditionalWork[] = [
  { name: 'Eta Harness', description: 'A local coding agent with a web UI, on the Vercel AI SDK. I build each part of an agent harness on its own, write an ADR for every decision, and document how the part works. It is a coding agent so it can practice on a real shell and filesystem, not on invented tools.', tag: 'AI agents · Learning project', url: 'https://github.com/cmglezpdev/eta-harness' },
  { name: 'AWS & Terraform lab', description: 'Hands-on AWS and Terraform exercises with deployment tests, architecture diagrams, and notes on service choices.', tag: 'Cloud · Learning projects', url: 'https://github.com/cmglezpdev/terraform-aws-lab' },
  { name: 'QR Generator', description: 'A free QR-code generator with configurable styles and no account required. Shared publicly, with feedback from people using it.', tag: 'Web tool · QR codes', url: 'https://qr-generator.linkseek.app/' },
  // { name: 'System design lab', description: 'A URL-shortener experiment exploring load testing, caching, and PostgreSQL replication.', tag: 'Backend · Learning project', url: 'https://github.com/cmglezpdev/link-shortener-scalability-lab' },
];

// Pull request states are a snapshot: update `state` when one is merged or closed.
export const openSource: OpenSourceContribution[] = [
  {
    project: 'Supabase',
    repo: 'supabase/supabase',
    about: 'Postgres development platform',
    logo: '/images/open-source/supabase.webp',
    pulls: [
      { number: 35600, summary: 'Sets security definer on the queue_embeddings function in the automatic embeddings guide, which fixes a permission error on insert.', state: 'merged' },
    ],
  },
  {
    project: 'Convex',
    repo: 'convex/convex-backend',
    about: 'Reactive database for app developers',
    logo: '/images/open-source/convex.webp',
    pulls: [
      { number: 667, summary: 'Keeps the unsaved environment variables in the dashboard when you paste another one. A maintainer merged it in an internal commit, so the pull request shows as closed.', state: 'merged' },
    ],
  },
  {
    project: 'OpenWhispr',
    repo: 'OpenWhispr/openwhispr',
    about: 'Voice-to-text dictation app',
    logo: '/images/open-source/openwhispr.webp',
    pulls: [
      { number: 3413, summary: 'Adds Vercel AI Gateway as a bring-your-own-key speech-to-text provider for dictation, history retries, and audio uploads.', state: 'open' },
      { number: 1357, summary: 'Added Vercel AI Gateway as a named reasoning provider. Closed because the custom OpenAI-compatible endpoint already covers it.', state: 'closed' },
    ],
  },
  {
    project: 'Gentleman.Dots',
    repo: 'Gentleman-Programming/Gentleman.Dots',
    about: 'Terminal and editor configuration',
    logo: '/images/open-source/gentleman-programming.webp',
    pulls: [
      { number: 79, summary: 'Replaces deprecated Nushell commands in bash-env.nu.', state: 'merged' },
      { number: 80, summary: 'Replaces deprecated Nushell options in the same file.', state: 'merged' },
    ],
  },
  {
    project: 'miduConf website',
    repo: 'midudev/miduconf-website',
    about: 'Website of a web development conference',
    logo: '/images/open-source/midudev.webp',
    pulls: [
      { number: 90, summary: 'Adds a NestJS flavour to the conference ticket designs.', state: 'merged' },
    ],
  },
  {
    project: 'Gentle AI',
    repo: 'Gentleman-Programming/gentle-ai',
    about: 'Configurator for AI coding agents',
    logo: '/images/open-source/gentleman-programming.webp',
    pulls: [
      { number: 2464, summary: 'Keeps the TUI cursor in place when you go back a screen. Closed by a bot when its linked issue went stale.', state: 'closed' },
    ],
  },
];
