/* Portfolio inventory — single source for web, CV and LinkedIn.
   class: A confirmed & backed · B identified, pending technical check · C prototype/experiment · D private/pending authorisation
   public:false entries are never rendered. Fields mirror the master inventory. */
window.CATS = [
  ["voice", "AI Agents & Voice"],
  ["auto", "Business Automation"],
  ["saas", "Software & SaaS"],
  ["dx", "Digital Transformation & AI Marketing"],
  ["product", "Connected Products"],
  ["lab", "Experimental Lab"],
  ["research", "AI Research"]
];
window.PROJECTS = [
 {
  "id": "voice-ai",
  "name": "Voice AI implementation",
  "cat": "voice",
  "cls": "B",
  "featured": true,
  "layout": "voice",
  "public": true,
  "when": "2026",
  "role": "External partner, fonio.ai",
  "tagline": "An AI phone agent built on a structured knowledge base of a whole business.",
  "context": "Client sourced through my external partnership with fonio.ai (not an employee position). Client identity and data are private.",
  "problem": "A local service business needed every call answered — product questions, guide prices, appointments and after-sales — without tying up the team.",
  "solution": "A fonio.ai phone agent driven by a knowledge base: call flow, pricing rules that give ranges without closing quotes, privacy rules, FAQs, specialist guides and the catalogue.",
  "impl": [
   "Sourced the client and gathered their documentation",
   "Wrote the knowledge base with AI assistance",
   "Configured the agent and reviewed the configuration with fonio",
   "Hands-on training of the client on the platform"
  ],
  "contribution": "Sales, specification, knowledge-base writing, configuration and testing.",
  "tech": [
   "fonio.ai",
   "Prompt engineering",
   "Knowledge-base design",
   "Call-flow design"
  ],
  "status": "Agent configured (2026)",
  "results": "No call or sales metrics are claimed.",
  "evidence": "Conceptual diagram and an interactive simulation with fictional data."
 },
 {
  "id": "npl",
  "name": "NPL Studio",
  "cat": "saas",
  "cls": "D",
  "featured": true,
  "layout": "arch",
  "public": true,
  "when": "2026",
  "role": "Project Leader · own venture with a business partner",
  "tagline": "Analytics platform for non-performing loan portfolios: import, enrich, score, report.",
  "context": "Own venture developed with a business partner. Screens and data are private.",
  "problem": "Evaluating NPL portfolios means cleaning heterogeneous Excel, CSV and PDF data, locating each asset and ranking where to invest.",
  "solution": "An analytics app that imports Excel portfolios, enriches each asset with cadastral data, values it by price per m², ranks lots, maps them on Leaflet, reads registry extracts to assess recoverability, and exports PDF and Excel dossiers.",
  "impl": [
   "More than a dozen iterative releases between June and July 2026",
   "Local Python server with a web interface; market data, cadastral data and valuation modules",
   "Specifications written by me; coding agents directed and each result validated"
  ],
  "contribution": "Product concept, requirements, functional architecture, planning and AI-assisted development.",
  "tech": [
   "Python",
   "pandas",
   "openpyxl",
   "ReportLab",
   "pypdf",
   "Leaflet",
   "OpenStreetMap",
   "AI-assisted development"
  ],
  "status": "Working private versions",
  "results": "Working versions exist; a private demo is available on request.",
  "evidence": "Architecture diagram (conceptual). No project data shown."
 },
 {
  "id": "vytal",
  "name": "Vytal Yachts",
  "cat": "saas",
  "cls": "A",
  "featured": true,
  "layout": "gallery",
  "public": true,
  "when": "2026",
  "role": "Concept, functional architecture, AI-assisted development",
  "tagline": "A five-language booking site with a trip configurator and an AI concierge.",
  "context": "Private yacht experiences in Ibiza and Formentera.",
  "problem": "Selling a high-ticket experience to international guests without a salesperson available around the clock.",
  "solution": "Seven-page site in five languages, a “Design your day” configurator with seasonal pricing and extras, an AI concierge that recommends a package, estimates the price and hands off to WhatsApp, and a five-step booking flow with no payment until availability is confirmed.",
  "impl": [
   "React front end generated and refined with Lovable",
   "Supabase Edge Function calls a language model with the catalogue, prices, routes and recommendation logic",
   "Conversations, messages and leads stored in Supabase Postgres with row-level security enabled"
  ],
  "contribution": "Concept, functional architecture, content and AI-assisted development.",
  "tech": [
   "React",
   "TypeScript",
   "Vite",
   "Tailwind CSS",
   "Supabase",
   "Edge Functions",
   "Lovable",
   "LLM"
  ],
  "status": "Built (May 2026 version)",
  "results": "A working build, shown in authentic screenshots. No traffic or sales figures are claimed.",
  "evidence": "Screenshots from a local build of the project repository. The live site is not linked.",
  "shots": [
   [
    "img/vytal-home.jpg",
    "Home — desktop"
   ],
   [
    "img/vytal-configurator.jpg",
    "Configurator — experience and season"
   ],
   [
    "img/vytal-configurator2.jpg",
    "Configurator — inclusions and summary"
   ],
   [
    "img/vytal-experiences.jpg",
    "Experiences"
   ],
   [
    "img/vytal-routes.jpg",
    "Routes"
   ]
  ]
 },
 {
  "id": "nura",
  "name": "NURA Bottle",
  "cat": "product",
  "cls": "A",
  "featured": true,
  "layout": "product",
  "public": true,
  "when": "2025–2026",
  "role": "Project Leader",
  "tagline": "A smart hydration bottle and companion app, taken to a completed project stage.",
  "context": "Completed project. Not a commercial launch.",
  "problem": "Turning hydration tracking into a simple daily habit through a connected bottle and an app.",
  "solution": "Product concept and functional architecture, sensor and component selection, 3D modelling, and a companion app with tracking, history, reminders, profiles, pairing and diagnostics.",
  "impl": [
   "App in TypeScript and React, packaged for iOS and Android with Capacitor",
   "Separate Python component for BLE diagnostics",
   "Internal audit of every screen and function, separating real, simulated and pending features"
  ],
  "contribution": "Concept, architecture, technology integration and project direction.",
  "tech": [
   "TypeScript",
   "React",
   "Vite",
   "Capacitor",
   "BLE",
   "Python",
   "CAD / 3D"
  ],
  "status": "Completed project",
  "results": "App audit: 51 screens inventoried (34 implemented locally, 13 simulated or partial, 4 prepared for integration or not implemented); 450 functions inventoried, 170 covered by tests. Bottle data comes from a demo adapter.",
  "evidence": "Figures from the original audit inventories (screen and function CSVs). Not commercial metrics.",
  "stats": [
   [
    "51",
    "screens inventoried · 34 implemented locally"
   ],
   [
    "450",
    "functions inventoried"
   ],
   [
    "170",
    "functions covered by tests"
   ]
  ]
 },
 {
  "id": "nexus",
  "name": "NEXUS",
  "cat": "lab",
  "cls": "C",
  "featured": true,
  "layout": "lab",
  "public": true,
  "when": "2026",
  "role": "Direction, UI concept and QA",
  "tagline": "An interface experiment: a ‘control-room’ visual layer for working with AI chat.",
  "context": "Experimental UI project. NEXUS is a visual layer on top of a third-party chat service — it is not an AI model of its own.",
  "problem": "Long AI working sessions are hard to navigate in a plain chat window.",
  "solution": "A dark ‘intelligence console’ interface with panels, status and navigation, built in three forms: a Chrome extension, an HTML core and a desktop app.",
  "impl": [
   "Chrome extension (Manifest V3, storage permission only)",
   "HTML core with 72 automated Playwright checks",
   "Electron desktop build with a QA report (cold start above target, still to be optimised)",
   "About 20 iterations from 0.1 to 2.0",
   "Two Lovable explorations: Command Core (demo mode, deterministic) and Visual System (illustrative interface lab)"
  ],
  "contribution": "Direction, interface specification and QA; development assisted by AI coding agents.",
  "tech": [
   "JavaScript",
   "TanStack Start",
   "Chrome Extensions (MV3)",
   "Electron",
   "Playwright",
   "Lovable"
  ],
  "status": "Experiment / prototype",
  "results": "Working prototypes with automated QA. Not validated with real users.",
  "evidence": "Real screenshots of the interface rendering sample content marked as a demo view.",
  "shots": [
   [
    "img/nexus-ui-1.jpg",
    "NEXUS interface — demo view"
   ],
   [
    "img/nexus-command-core.jpg",
    "Command Core — demo mode, no AI connected"
   ],
   [
    "img/nexus-visual-system.jpg",
    "Visual System — illustrative mock-up"
   ],
   [
    "img/nexus-ui-3.jpg",
    "Core panels and 3D grid"
   ]
  ]
 },
 {
  "id": "petmind",
  "name": "PetMind",
  "cat": "product",
  "cls": "B",
  "featured": false,
  "layout": "product",
  "public": true,
  "when": "2025–2026",
  "role": "Project Leader",
  "tagline": "Connected product for pets, taken to a completed project stage.",
  "context": "Completed project. Not a commercial launch.",
  "problem": "Giving pet owners useful data from a connected device and an app.",
  "solution": "Concept, requirements and functional architecture; sensor selection and programming; 3D design; hardware–software integration; app development, connectivity and internal automation.",
  "impl": [
   "Prototype-led development across hardware and software"
  ],
  "contribution": "Project Leader.",
  "tech": [
   "Sensors",
   "Embedded programming",
   "CAD / 3D",
   "App development"
  ],
  "status": "Completed project",
  "results": "No results claimed; visual evidence pending.",
  "evidence": "Description only."
 },
 {
  "id": "research",
  "name": "AI-assisted research",
  "cat": "research",
  "cls": "A",
  "featured": false,
  "layout": "flow",
  "public": true,
  "when": "2026",
  "role": "Collaboration with researchers, Universitat de Lleida (EPS)",
  "tagline": "Agentic AI applied to open problems in mathematics, under human scientific validation.",
  "context": "A collaboration with researchers. Not an academic post or employment.",
  "problem": "Open problems in dynamical systems and limit cycles need long, careful exploration where errors are costly.",
  "solution": "AI-assisted research workflows: structured proof review, clear separation of proven results from conjectures, and reporting.",
  "impl": [
   "Agentic AI tools organised around the researchers' questions",
   "Every result validated by the researchers"
  ],
  "contribution": "Designing and running the AI-assisted workflows.",
  "tech": [
   "Agentic AI",
   "Large language models"
  ],
  "status": "Ongoing",
  "results": "Research is ongoing; no results are claimed.",
  "evidence": "Workflow diagram (conceptual)."
 }
];
