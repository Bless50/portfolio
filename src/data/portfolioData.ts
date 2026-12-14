// ============ PORTFOLIO DATA (NJOH BLESS NDE) ============
import {
  Project,
  ExperienceItem,
  Education,
  PillarItem,
  WorkflowStep,
  ServiceItem,
  ProcessStep,
} from "@/types/portfolio";

export const PERSONAL_INFO = {
  name: "Njoh Bless Nde",
  fullName: "Njoh Bless Nde",
  title: "Full-Stack Developer & GoHighLevel Certified Admin",
  eyebrow: "GoHighLevel Certified Admin · Full-Stack & AI Automation Specialist",
  location: "Yaoundé, Cameroon",
  availability: "Open to full-time roles, freelance builds & ongoing CRM support",
  timezoneNote: "Available remotely · US, UK, Europe, Africa & worldwide",
  phone: "+237 677 653 097",
  whatsappUrl: "https://wa.me/237677653097",
  ghlDirectoryUrl:
    "https://directory.gohighlevel.com/cameroon/yaound/certified-admins/bless-njoh",
  introVideoUrl: "",
  email: "blessnde184@gmail.com",
  cvUrl: "/Njoh_Bless_CV.pdf",
  linkedin: "https://linkedin.com/in/njoh-bless-a7b31021a",
  github: "https://github.com/njoh-bless",
  heroSummary:
    "I’m Njoh Bless Nde. I build CRM automations that capture leads, nurture them, and turn them into paying clients — alongside production Next.js & Supabase web platforms and AI voice/WhatsApp agents.",
  aboutParagraphs: [
    "I’m Njoh Bless Nde, a GoHighLevel Certified Admin with a BTech in Software Engineering and 9 months of hands-on agency implementation at GHL Plugins. I bridge software engineering foundations with marketing automation execution.",
    "At GHL Plugins and across client sub-accounts, I’ve built GoHighLevel websites, funnels, CRM pipelines, Smart Lists, multi-step conditional workflows, Conversation AI booking bots, and Zapier/Make webhook integrations.",
    "On the custom software side, I build Next.js, TypeScript, Node.js, and Supabase PostgreSQL systems — from mobile-money API middleware to self-hosted WhatsApp AI sales agents.",
  ],
};

// ============ TOOL STACK MARQUEE ============
export const TOOL_STACK: string[] = [
  "GoHighLevel",
  "Next.js",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "Node.js",
  "Twilio",
  "WhatsApp",
  "Zapier",
  "Make.com",
  "DeepSeek AI",
  "Stripe",
  "DocuSign",
  "Shopify",
  "Typeform",
  "PDF.co",
  "Zoom AI",
  "Wistia",
];

// ============ HERO 3-PILLAR STRIP ============
export const HERO_PILLARS: PillarItem[] = [
  {
    number: "01",
    title: "GoHighLevel Architecture",
    description:
      "Configure pipelines, Custom Objects, calendars, lead scoring, and multi-stage follow-up workflows.",
    iconName: "workflow",
  },
  {
    number: "02",
    title: "Full-Stack Web Platforms",
    description:
      "Build production Next.js, TypeScript, and Supabase apps with secure auth and clean APIs.",
    iconName: "code",
  },
  {
    number: "03",
    title: "AI Agents & Integrations",
    description:
      "Connect Voice AI, WhatsApp bots, Shopify webhooks, Stripe billing, and DocuSign into one system.",
    iconName: "bot",
  },
];

// ============ 5-STEP LEAD WORKFLOW EXAMPLE ============
export const WORKFLOW_EXAMPLE_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Capture the inquiry",
    description: "Save details from a web form, assessment, WhatsApp chat, or inbound call.",
  },
  {
    number: "02",
    title: "Qualify & score",
    description: "Run automated readiness scoring, AI triage, and engagement point tagging.",
  },
  {
    number: "03",
    title: "Nurture & route",
    description: "Trigger behavior-based email/SMS sequences and update GoHighLevel pipelines.",
  },
  {
    number: "04",
    title: "Book & enroll",
    description: "Schedule discovery calls, process Stripe checkout, and send DocuSign agreements.",
  },
  {
    number: "05",
    title: "Onboard & retain",
    description: "Deliver client portals, AI pre-call briefings, and automated renewal triggers.",
  },
];

// ============ SERVICES ("WHAT I CAN HELP WITH") ============
export const SERVICES_LIST: ServiceItem[] = [
  {
    title: "GoHighLevel CRM setup",
    description:
      "Organize contacts, Custom Objects, custom calculation metrics, pipelines, and calendars so your team always knows the next step.",
    iconName: "layers",
  },
  {
    title: "Behavior-triggered nurture",
    description:
      "Design welcome flows, bi-weekly newsletter cadences, lead scoring points, and behavior-based email/SMS sequences that convert.",
    iconName: "repeat",
  },
  {
    title: "AI voice & WhatsApp agents",
    description:
      "Deploy 24/7 Voice AI receptionists and bilingual WhatsApp sales/booking bots that qualify leads and book straight to your calendar.",
    iconName: "phone",
  },
  {
    title: "Connect your tools",
    description:
      "Wire Shopify, Typeform, PDF.co, Stripe, DocuSign, Zoom AI, and Twilio into GoHighLevel via Make.com, Zapier, or custom webhooks.",
    iconName: "link",
  },
  {
    title: "Full-stack web & APIs",
    description:
      "Build Next.js and TypeScript web applications, REST middleware, and Supabase PostgreSQL backends with Row Level Security.",
    iconName: "globe",
  },
  {
    title: "Ongoing technical support",
    description:
      "Handle day-to-day GoHighLevel administration, workflow debugging, reporting SOPs, and custom software extensions.",
    iconName: "shield",
  },
];

// ============ HOW I WORK ============
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand the bottleneck",
    description:
      "We map your current stack, manual steps, and where leads, orders, or client details are slipping through the cracks.",
  },
  {
    number: "02",
    title: "Architect & build",
    description:
      "I design and implement the GoHighLevel workflows, data mappings, webhooks, AI agents, or web platform cleanly end-to-end.",
  },
  {
    number: "03",
    title: "Test, document & hand over",
    description:
      "Every trigger, test order, webhook retry, and failover alert is verified live, with clear walkthroughs and SOPs for your team.",
  },
];

// ============ PROJECTS ============
export const PROJECTS: Project[] = [
  {
    id: "ghl-executive-coaching-hub",
    track: "va",
    title: "Coach Client Journey Platform",
    tagline:
      "From first click to six-month renewal, a fully automated premium coaching experience",
    category: "CRM & AI Intelligence",
    year: "2026",
    thumbnail: "/projects/ghl-coaching-wf.png",
    videoUrl:
      "https://kommodo.ai/recordings/V3PbyPftXr3FDdcb3DDQ?onlyRecording=1",
    tags: [
      "GoHighLevel",
      "Typeform",
      "Zapier",
      "PDF.co",
      "Stripe",
      "DocuSign",
      "Zoom",
      "Wistia",
      "AI Insights",
    ],
    toolsUsed: [
      "GoHighLevel Workflows & Pipelines",
      "Typeform",
      "Zapier + PDF.co",
      "Stripe Billing",
      "DocuSign",
      "Zoom & Wistia",
      "AI Pre-Call Briefings",
      "SMS & Email Automation",
    ],
    problemSummary:
      "A high-end executive coach struggled with manual multi-source follow-up, capping capacity at 5–10 clients before details slipped.",
    howItWorks: [
      "Prospect completes a 15-question assessment scoring qualification, readiness, and engagement intent",
      "Zapier + PDF.co auto-generates and emails a personalized Executive Readiness Score PDF",
      "A 7-email, 7-day nurture sequence backed by SMS moves prospects to a discovery call with prep questionnaire",
      "Stripe payment link automatically triggers the DocuSign coaching agreement and welcome onboarding",
      "Coach dashboard unifies session transcripts, journals, AI pre-call briefings, and month-5 renewal triggers",
    ],
    projectBrief:
      "A high-end executive coach needed to turn podcast and speaking audiences into paying clients without losing the personal touch. Leads came from several sources, follow-up was manual, and the coach could only keep track of 5–10 clients before details started slipping.",
    workflowHighlights: [
      "Lead capture & instant personalized report: Connected a 15-question Typeform Executive Readiness Assessment via Zapier and PDF.co to score prospects on qualification, readiness, and intent and automatically email a custom branded PDF report.",
      "Nurture, booking & enrollment: Built a 7-email, 7-day SMS-backed nurture flow, discovery scheduler with confirmations, reminders, and prep questionnaire, plus live Stripe payment links that auto-dispatch DocuSign coaching agreements.",
      "Onboarding, coach dashboard & renewal: Automated welcome onboarding, month-5 renewal triggers, and a Client Intelligence Hub uniting pipeline views, automation monitoring, Wistia/Zoom transcripts, journals, and AI-generated pre-call briefings.",
    ],
    outcome:
      "The coach can maintain a high-touch boutique experience at far greater client volume — the system remembers every commitment, theme, and breakthrough across six-month engagements.",
  },
  {
    id: "ghl-shopify-pipeline",
    track: "va",
    title: "Shopify to CRM Purchase Automation",
    tagline:
      "Every Shopify purchase becomes a tagged customer and a triggered follow-up, automatically",
    category: "E-Commerce Automation",
    year: "2026",
    thumbnail: "/projects/ghl-shopify-wf.png",
    videoUrl:
      "https://kommodo.ai/recordings/EpYY3AgCt3Tx3uTJh6ZD?onlyRecording=1",
    tags: [
      "GoHighLevel",
      "Shopify Integration",
      "Contact Custom Fields",
      "Tags & Segmentation",
      "Email/SMS Automation",
    ],
    toolsUsed: [
      "GoHighLevel CRM",
      "Shopify Integration",
      "Contact Custom Fields",
      "Tags & Segmentation",
      "Email/SMS Automation",
      "End-to-End QA Testing",
    ],
    problemSummary:
      "Shopify purchases weren't syncing to GoHighLevel, leaving the team blind to order history, customer segments, and timely follow-ups.",
    howItWorks: [
      "Shopify Store Order Placed webhook connects directly into GoHighLevel",
      "Customer details, product purchased, order value, and order number map into custom fields",
      "Conditional branches tag each customer by product SKU and cart value",
      "Post-purchase workflows fire order confirmations, follow-ups, and review requests",
      "Verified end-to-end using live test orders across all conditional branches",
    ],
    projectBrief:
      "An online store ran on Shopify but managed its customers and marketing in GoHighLevel. Purchases weren't reflected in the CRM, so the team couldn't tell who bought what, segment buyers, or trigger timely post-purchase follow-ups.",
    workflowHighlights: [
      "Integration & data mapping: Connected the Shopify store directly to GoHighLevel and mapped customer details alongside purchase data (product purchased, order value, and order number) into dedicated contact custom fields.",
      "Segmentation & branching: Built conditional product and cart-value branches that automatically tag customers by what they bought so the team can target repeat buyers cleanly.",
      "Post-purchase automation & QA: Triggered thank-you confirmations, post-purchase follow-ups, and review requests on new orders, verified end-to-end with test orders across every branch.",
    ],
    outcome:
      "Every Shopify buyer now appears automatically in GoHighLevel with complete purchase details, allowing the team to segment customers and run automated follow-ups with zero manual data entry.",
  },
  {
    id: "ghl-newsletter-nurture",
    track: "va",
    title: "Newsletter Subscriber Nurture System",
    tagline:
      "Turning new newsletter sign-ups into booked calls with welcome, nurture and lead scoring automations",
    category: "CRM & Email Automation",
    year: "2026",
    thumbnail: "/projects/ghl-newsletter-wf.png",
    videoUrl:
      "https://kommodo.ai/recordings/NODYrpys6ll5DMiSPdin?onlyRecording=1",
    tags: [
      "GoHighLevel",
      "Email Template Design",
      "Forms & Landing Pages",
      "Lead Scoring",
      "Triggers & Wait Steps",
    ],
    toolsUsed: [
      "GoHighLevel Workflows",
      "Branded Email Templates",
      "Forms & Landing Pages",
      "Triggers & Wait Steps",
      "Lead Scoring (5-pt Rules)",
      "Internal Team Alerts",
    ],
    problemSummary:
      "Messy, half-finished workflows left subscribers without a structured welcome, regular newsletter cadence, or path to booking a call.",
    howItWorks: [
      "Form submission triggers an instant welcome email with 3 clear next actions",
      "30-minute wait delivers a matching branded lead magnet email",
      "Bi-weekly Thursday 7 AM Pacific newsletter shares 3 color-coded offerings (DFY / DWY / DIY)",
      "Link-clickers who don't book within 24 hours enter a 5-email every-other-day nurture sequence",
      "5-point lead scoring rules and internal team email alerts surface high-intent subscribers",
    ],
    projectBrief:
      "A business owner had messy, incomplete multi-stage workflows left behind by a previous helper. They needed a clean, organized system inside GoHighLevel to welcome new subscribers, publish a regular newsletter, and move engaged readers toward booking a discovery call.",
    workflowHighlights: [
      "Welcome & lead-magnet delivery: Rebuilt the flow from a detailed journey map — triggering an instant welcome email with three clear actions followed 30 minutes later by a branded lead-magnet email.",
      "Bi-weekly newsletter & behavior-triggered nurture: Scheduled a centered bi-weekly Thursday (7 AM Pacific) newsletter with color-coded Done For You, Done With You, and Do It Yourself footer links; clickers who don't book within 24 hours automatically enter a 5-email nurture sequence every other day.",
      "Lead scoring & internal alerts: Implemented a 5-point engagement scoring system on key actions and wired internal email alerts so the team knows the moment a subscriber shows buying intent.",
    ],
    outcome:
      "Replaced fragmented drafts with a reliable subscriber-to-booked-call engine that nurtures readers automatically while surfacing the highest-intent leads to the team.",
  },
  {
    id: "misscall-recovery",
    track: "developer",
    title: "MissedCall Recovery",
    tagline:
      "Bilingual SaaS & Android SIM automation that turns missed business calls into instant SMS & WhatsApp conversations",
    category: "Full-Stack SaaS",
    year: "2026",
    thumbnail: "/projects/misscallrecovery.png",
    tags: [
      "Next.js",
      "TypeScript",
      "Android SMS Automation",
      "Bilingual (EN/FR)",
      "Vercel",
    ],
    problemSummary:
      "Local businesses lose ready-to-buy callers when hands are busy and unanswered calls go without an immediate follow-up.",
    howItWorks: [
      "Customer dials the business phone while staff are occupied with another client",
      "Android phone detects the unanswered incoming call on the business's existing SIM",
      "MissedCall Recovery automatically dispatches a personalized SMS reply",
      "SMS includes a direct WhatsApp or booking link customized by the business owner",
      "Caller taps the link and starts chatting or booking immediately instead of calling a competitor",
    ],
    liveUrl: "https://misscallrecovery.vercel.app/",
    caseStudy: {
      problem:
        "Service businesses — salons, restaurants, clinics, auto garages, and retail shops — regularly miss incoming calls while serving walk-in customers, causing impatient callers to immediately dial competitors.",
      solution:
        "Built MissedCall Recovery, a bilingual (English & French) web platform and Android SIM automation system with interactive call-flow demos, business onboarding, and configurable auto-SMS templates linking directly to WhatsApp.",
      impact:
        "Enables local businesses across MTN Cameroon, Orange, and standard Android SIMs to acknowledge every missed call automatically without expensive telecom hardware.",
      rationale:
        "Designed around a business's existing Android phone and local SIM rather than costly VoIP/Twilio infrastructure, keeping per-SMS costs predictable while delivering an instant Next.js web experience on Vercel.",
    },
  },
  {
    id: "starterpay",
    track: "developer",
    title: "StarterPay",
    tagline: "Mobile-money payment API middleware for student and indie developers",
    category: "FinTech",
    year: "2026",
    thumbnail: "/projects/starterpay-real.png",
    tags: ["Next.js", "TypeScript", "REST APIs", "Mobile Money", "CamPay"],
    problemSummary:
      "Developers in Cameroon struggled with inconsistent mobile-money API errors and unreliable payment callbacks.",
    howItWorks: [
      "Client app calls a single unified StarterPay endpoint",
      "Next.js edge handler normalizes payloads for CamPay / mobile-money providers",
      "Private API credentials remain secured on the server",
      "Built-in retry queue processes delayed webhook callbacks",
      "Standardized transaction status returns to the developer app",
    ],
    liveUrl: "https://starterpay.online",
    githubUrl: "https://github.com/njoh-bless",
    caseStudy: {
      problem:
        "Student developers and indie builders in Cameroon faced steep friction integrating disparate mobile-money APIs, dealing with inconsistent error formatting and delayed callbacks.",
      solution:
        "Engineered an elegant middleware layer in Next.js that normalizes payment collection into a single predictable SDK with built-in webhook retry queues.",
      impact:
        "Submitted a formal partnership proposal to CamPay and accepted into the Mountain Hop PawaPay Builders Sprint to validate developer adoption.",
      rationale:
        "Built on Next.js Route Handlers for low-latency serverless edge execution, reducing API cold starts to near-zero while securing private API keys.",
    },
  },
  {
    id: "wacrm-nova",
    track: "developer",
    title: "WACRM / Nova",
    tagline: "Self-hosted bilingual AI sales agent for retail merchants on WhatsApp",
    category: "AI Systems",
    year: "2026",
    thumbnail: "/projects/wacrm.jpg",
    tags: ["Node.js", "DeepSeek API", "Baileys", "WebSockets", "AI Prompting"],
    problemSummary:
      "Merchants lost sales from delayed replies across French and English WhatsApp customer inquiries.",
    howItWorks: [
      "Merchant connects WhatsApp via self-hosted Baileys WebSocket session",
      "Incoming messages pass through a routing layer separating personal vs business chats",
      "DeepSeek AI detects French or English and answers catalog/pricing queries",
      "Order details and customer intent are captured automatically",
      "Transactions are logged for merchant fulfillment without per-message API fees",
    ],
    liveUrl: "https://github.com/njoh-bless",
    githubUrl: "https://github.com/njoh-bless",
    caseStudy: {
      problem:
        "Wholesale and retail merchants in Cameroon lose significant revenue due to delayed responses to WhatsApp inquiries across French and English buyer segments.",
      solution:
        "Built an autonomous self-hosted WhatsApp agent using Node.js, Baileys socket integration, and DeepSeek API with a routing layer that strictly separates personal chats from business transactions.",
      impact:
        "Delivered 24/7 instant bilingual product catalog inquiries, order intake, and customer support with automated transaction logging.",
      rationale:
        "Selected Baileys socket connection over third-party hosted API providers to eliminate expensive per-message fees for local small merchants.",
    },
  },
  {
    id: "ghl-voice-ai-receptionist",
    track: "va",
    title: "Voice AI Receptionist",
    tagline: "Sub-second natural voice agent for 24/7 lead qualification and booking",
    category: "Voice AI",
    year: "2026",
    thumbnail: "/projects/voice-ai.jpg",
    tags: ["GoHighLevel", "Voice AI", "Twilio", "Natural Voice Agents", "Calendar Scheduling"],
    toolsUsed: [
      "GHL Voice AI",
      "Twilio Telecom",
      "Conversation Engine",
      "GHL Calendar Engine",
      "SMS Triggers",
    ],
    problemSummary:
      "Off-hours and peak-time callers dropped off before a human could call back to qualify and book them.",
    howItWorks: [
      "Inbound call connects via Twilio to the GHL Voice AI receptionist",
      "Voice agent handles FAQs, objections, and qualification using prompt guardrails",
      "Live GHL calendar availability is checked mid-conversation",
      "Confirmed appointment is booked directly during the call",
      "SMS confirmation, recording, and AI transcript sync to the CRM contact card",
    ],
    projectBrief:
      "Businesses and high-volume practices frequently miss high-intent phone inquiries during off-hours and peak call spikes, suffering from low lead-to-booking conversion rates due to delayed human callback times.",
    workflowHighlights: [
      "Trained and deployed a natural-sounding Voice AI agent configured with dynamic prompt guardrails, objection handling, and real-time knowledge base lookups.",
      "Connected real-time GHL calendar availability to qualify callers over the phone, resolve scheduling conflicts, and book confirmed appointments directly during the call.",
      "Configured automated failover protocols that trigger instant SMS confirmations to the caller, sync call recordings and AI transcripts to CRM contact cards, and alert staff to high-priority escalations.",
    ],
  },
  {
    id: "ghl-workforce-dashboard",
    track: "va",
    title: "Workforce Reporting System",
    tagline: "Multi-cohort student tracking with Custom Objects and automated metrics",
    category: "CRM Architecture",
    year: "2026",
    thumbnail: "/projects/ghl-workforce.jpg",
    tags: ["GoHighLevel", "Custom Objects", "Custom Metrics", "Zapier", "Reporting SOPs"],
    toolsUsed: [
      "GoHighLevel CRM",
      "Custom Objects",
      "Custom Metrics",
      "Zapier",
      "Google Sheets",
    ],
    problemSummary:
      "A workforce institute tracked student cohorts across fragmented spreadsheets, losing milestones and weekly reporting hours.",
    howItWorks: [
      "Designed Custom Objects in GoHighLevel for Programs, Cohorts, and Milestones",
      "Linked student contacts to active cohorts with automated status updates",
      "Built Custom Metrics and KPI dashboards for attendance and graduation rates",
      "Synced external intake updates via Zapier and Google Sheets",
      "Documented full functional specs and SOPs for program instructors",
    ],
    projectBrief:
      "A fast-growing workforce development institute was managing multiple student cohorts via fragmented spreadsheets, resulting in missing progress milestones and hours of manual reporting each week.",
    workflowHighlights: [
      "Engineered multi-entity data schema in GoHighLevel utilizing Custom Objects to model Programs, Cohorts, and Student Milestones.",
      "Built custom calculation metrics and KPI dashboards giving program directors real-time attendance and graduation progress.",
      "Authored end-to-end functional specifications and standard operating procedures (SOPs) formally praised by program instructors.",
    ],
  },
  {
    id: "ghl-conversation-ai",
    track: "va",
    title: "Conversation AI Lead-Capture",
    tagline: "Autonomous chatbot for lead qualification, booking, and CRM routing",
    category: "AI Chatbots",
    year: "2026",
    thumbnail: "/projects/conversation-ai.jpg",
    tags: ["GoHighLevel", "Conversation AI", "Calendar Booking", "Custom Objects", "SMS Automation"],
    toolsUsed: [
      "GHL Conversation AI",
      "Appointment Scheduling",
      "SMS Triggers",
      "Custom Objects",
    ],
    problemSummary:
      "High-intent leads messaging after hours went cold before morning follow-ups could book them.",
    howItWorks: [
      "Inbound chat/SMS messages trigger the GHL Conversation AI bot",
      "Bot answers FAQs within trained guardrails and qualifies prospect fit",
      "Qualified leads receive live calendar slots directly inside the chat",
      "Confirmed bookings update Custom Objects and trigger SMS reminders",
    ],
    projectBrief:
      "A coaching business struggled with losing high-intent leads that reached out during off-hours, resulting in sluggish booking rates and delayed follow-ups.",
    workflowHighlights: [
      "Trained GHL Conversation AI with custom qualification prompts and FAQ objection-handling guardrails.",
      "Connected real-time calendar availability to automate appointment scheduling directly within the chat interface.",
      "Selected into the program's paid phase after delivering a standout Custom Objects build evaluated across a 23-person cohort.",
    ],
  },
];

// ============ EXPERIENCE ============
export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2026 (9 Months)",
    role: "GoHighLevel & AI Automation Specialist",
    company: "GHL Plugins",
    location: "Remote",
    summary:
      "Executed client implementations across multiple GHL sub-accounts — configuring custom fields, tags, Smart Lists, pipelines, multi-step conditional workflows, Conversation AI booking bots, GHL websites/funnels, and Zapier/Make webhook integrations with Loom walkthroughs.",
  },
  {
    period: "2024 — Present",
    role: "Full-Stack Developer & CRM Automation Specialist",
    company: "Independent & Client Projects",
    location: "Yaoundé / Remote",
    summary:
      "Building custom Next.js, TypeScript, Node.js, and Supabase applications alongside end-to-end GoHighLevel CRM systems, Voice AI receptionists, and e-commerce webhook automations.",
  },
];

// ============ CERTIFICATIONS ============
export const CERTIFICATIONS_LIST: string[] = [
  "GoHighLevel (GHL) Certified Admin (2026)",
  "GoHighLevel Conversation AI",
  "Agency Attestation: GHL Plugins (on request)",
];

// ============ EDUCATION ============
export const EDUCATION_LIST: Education[] = [
  {
    degree: "BTech in Software Engineering",
    institution: "INIESAT",
    status: "Completed 2025",
  },
  {
    degree: "HND in Software Engineering",
    institution: "Higher National Diploma",
    status: "Completed 2024",
  },
];
