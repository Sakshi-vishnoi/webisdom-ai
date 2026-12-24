import type { ServiceContent } from "./serviceContent";

const aiDocumentIntelligence: ServiceContent = {
  slug: "ai-document-intelligence",

  h1: "AI Document Intelligence: Intelligent Document Processing for High-Volume Teams",
  tagline: "Turn document backlogs into structured data without manual entry.",
  intro:
    "AI Document Intelligence is intelligent document processing software that reads, classifies and extracts data from invoices, KYC forms, claims, contracts and scanned records. It's built for operations, finance and compliance teams that handle large document volumes and need verified data in their systems rather than buried in inboxes. It works on top of your existing workflows, with validation rules and human review wherever accuracy matters.",
  badge: ["AI-Powered", "Enterprise-Ready", "Human-in-the-Loop"],
  primaryCta: "Request a Demo",
  secondaryCta: "Talk to Sales",

  approach: {
    title: "Automated Document Processing You Can Trust",
    text: "Most document processing still relies on people copying values from PDFs, scans and emails into core systems. That's where keying errors, rework and slow turnaround times come from. AI Document Intelligence removes the copy-and-paste step. Documents are read as they arrive, fields are checked against your rules, and only real exceptions reach a person.",
  },

  services: {
    title: "Document Intelligence Capabilities",
    intro:
      "Four capabilities cover the path from a raw file to a verified record.",
    items: [
      {
        title: "AI Document Scanning",
        text: "Reads scanned PDFs, photos, handwriting and emails, so poor scan quality no longer holds up your queue.",
      },
      {
        title: "Document Classification",
        text: "Identifies each document type on arrival and sends it to the right workflow, with no manual sorting.",
      },
      {
        title: "Smart Data Extraction",
        text: "Pulls out key fields and checks them against your business rules, flagging mismatches before they reach your systems.",
      },
      {
        title: "Exception Review",
        text: "Sends low-confidence fields to a reviewer, so accuracy stays high without anyone rechecking every document.",
      },
    ],
  },

  process: {
    title: "How Intelligent Document Processing Works",
    steps: [
      {
        title: "1. Connect",
        text: "Link your sources, such as email inboxes, shared drives, scanners or an API. Documents are taken in and classified automatically as they arrive.",
      },
      {
        title: "2. Extract",
        text: "The model reads each document, pulls out the fields you define and gives every value a confidence score.",
      },
      {
        title: "3. Verify and Export",
        text: "Values that pass your rules go straight to your ERP, CRM or database as structured data. Low-confidence values go to a reviewer first, and every correction is logged for audit.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Faster Document Processing",
    intro:
      "Measure the results against the metrics your operations team already reports on. Typical results include:",
    items: [
      "Less manual data entry for every document",
      "Faster document turnaround",
      "Fewer keying errors and less rework later on",
      "A field-level audit trail for every document",
      "Staff time spent on exceptions instead of typing",
      "Volume spikes handled without extra hiring",
    ],
  },

  industries: {
    title: "Where AI Document Intelligence Fits",
    items: [
      {
        title: "BFSI",
        text: "Banks and insurers use it for KYC packs, loan applications, claims forms and policy documents. Extracted fields are checked against your rules before they enter core systems, so onboarding and claims keep moving without skipping compliance checks.",
        linkText: "Explore AI for BFSI",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "Hospitals and claims administrators process discharge summaries, lab reports, insurance claims and patient forms. AI Document Intelligence turns them into structured records for billing and claims review, with access controls suited to sensitive patient data.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Retail",
        text: "Retail and FMCG operations handle supplier invoices, purchase orders, goods receipt notes and delivery challans in large volumes. Extracted values can be matched against orders and receipts, which speeds up invoice processing and brings discrepancies to light early.",
        linkText: "Explore AI for Retail",
        href: "/industry/retail",
      },
    ],
  },

  faq: {
    title: "Intelligent Document Processing FAQs",
    items: [
      {
        q: "What is AI Document Intelligence and what does it do?",
        a: "It's Webisdom's platform for intelligent document processing (IDP). Basic OCR only converts images into text. AI Document Intelligence goes further. It uses AI document scanning to read even poor-quality files, then classifies documents, extracts the fields you define and validates them before passing them on. Low-confidence values go to a human reviewer.",
      },
      {
        q: "What is the difference between OCR and intelligent document processing?",
        a: "OCR (optical character recognition) turns an image of text into machine-readable text, and stops there. Intelligent document processing works out what kind of document it's reading, finds the specific fields you need, checks them against your rules and sends the results to your systems.",
      },
      {
        q: "How does it integrate with our existing systems?",
        a: "It connects to ERPs, CRMs and document stores through REST APIs, webhooks and connectors, and it can take in documents from email and shared folders. The output is structured data mapped to your existing fields, so your current systems stay in place.",
      },
      {
        q: "Who is it built for?",
        a: "Operations, finance, compliance and back-office teams that handle large document volumes, especially in BFSI, healthcare and retail. It suits organisations that already know which documents slow them down and want to cut manual work.",
      },
      {
        q: "How is it different from Custom AI Products?",
        a: "AI Document Intelligence is a ready-to-deploy product configured for your document types and rules, so teams go live faster. Custom AI Products are built from scratch for needs that no packaged product covers. You can start here and add custom development later.",
      },
    ],
  },

  related: {
    title: "Related Products",
    items: [
      {
        name: "Custom AI Products",
        text: "For document workflows that need bespoke models or business logic.",
        href: "/products/custom-ai-products",
      },
      {
        name: "AI Chat Platform",
        text: "Lets teams ask questions about extracted records and documents in plain language.",
        href: "/products/ai-chat-platform",
      },
      {
        name: "Customer Support Platform",
        text: "Attaches data extracted from customer-submitted documents directly to tickets.",
        href: "/products/customer-support-platform",
      },
    ],
  },

  cta: {
    title: "See AI Document Intelligence in Action",
    text: "We'll show you how our intelligent document processing software fits into the way your team already works.",
    button: "Request a Demo",
  },
};

const aiCrm: ServiceContent = {
  "slug": "ai-crm",
  "h1": "AI CRM Software for Sales Teams That Can't Afford Slow Follow-Up",
  "tagline": "Respond faster, follow up better and forecast with confidence.",
  "intro": "AI CRM is Webisdom's AI-powered CRM for sales teams that need to reply to leads faster and see their pipeline clearly. It captures enquiries from every channel, scores them by buying intent, automates follow-ups and predicts which deals will close. It's built for sales heads, revenue teams and relationship managers who are tired of updating spreadsheets and chasing reps for updates.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Fully Customisable"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "An AI Sales CRM That Stops Leads Going Cold",
    "text": "The first team to respond usually wins the deal. Yet most leads wait hours for a reply, because enquiries are scattered across forms, inboxes and chat apps. This AI CRM software brings every lead into one system, replies straight away and shows reps who is ready to buy. Managers see a pipeline built from real activity rather than whatever reps remember to log."
  },
  "services": {
    "title": "AI CRM Features",
    "intro": "Four capabilities run this AI sales CRM, from the first enquiry to the final forecast.",
    "items": [
      {
        "title": "Intent-Based Lead Scoring",
        "text": "Ranks leads by buying intent and fit, so reps spend their time where deals are most likely."
      },
      {
        "title": "Instant Auto-Responses",
        "text": "Replies to new enquiries on email and WhatsApp within seconds, even outside working hours."
      },
      {
        "title": "Unified Contact Timeline",
        "text": "Shows every call, message and deal change in one history, so no rep goes into a conversation cold."
      },
      {
        "title": "Deal Risk and Forecasting",
        "text": "Flags stalled deals early and forecasts revenue from live pipeline movement."
      }
    ]
  },
  "process": {
    "title": "How AI CRM Works",
    "steps": [
      {
        "title": "1. Capture",
        "text": "Leads come in from your website, ad campaigns, WhatsApp, email and phone system. Duplicate contacts are merged into one record automatically."
      },
      {
        "title": "2. Qualify and Assign",
        "text": "The AI scores each lead and sends it to the right rep, using rules for region, product, deal size or language."
      },
      {
        "title": "3. Follow Up and Forecast",
        "text": "Automated sequences and next-step prompts keep every lead moving. Dashboards show conversion by channel, rep and stage."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From an AI-Powered CRM",
    "intro": "Compare the results with your current response time, conversion rate and forecast accuracy. Typical results include:",
    "items": [
      "Faster first response to new leads",
      "Higher lead-to-opportunity conversion",
      "Fewer leads lost to forgotten follow-ups",
      "Hours of manual CRM updates removed",
      "More accurate forecasts for sales leadership",
      "A clear view of which campaigns produce real revenue"
    ]
  },
  "industries": {
    "title": "Where an Intelligent CRM Fits Best",
    "items": [
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it to manage loan, policy and investment enquiries that take weeks and many touchpoints to close. Every interaction is logged for audit, and relationship managers see a client's full history before each call.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals and diagnostic chains use it for appointment enquiries, health-package leads and patient follow-ups across channels. Automated reminders cut no-shows, and enquiries reach the right department quickly.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      },
      {
        "title": "Retail",
        "text": "Retail and FMCG companies use it to manage dealer networks, bulk buyers and franchise enquiries. Order history and buying patterns help teams plan outreach and time repeat-purchase campaigns.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      }
    ]
  },
  "faq": {
    "title": "AI CRM FAQs",
    "items": [
      {
        "q": "What is AI CRM and what does it do?",
        "a": "AI CRM is customer relationship management software that uses AI to score leads, automate follow-ups and forecast revenue. A traditional CRM depends on reps to enter data. An AI-powered CRM captures it automatically and recommends the next step on each deal."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to email, WhatsApp, phone systems, ad platforms, ERPs and marketing tools through APIs, webhooks and ready-made connectors. We move your existing contacts and deal history across, so your team doesn't start from scratch."
      },
      {
        "q": "Who is it built for?",
        "a": "Sales teams, revenue operations and relationship managers in organisations with high enquiry volumes or long, multi-step sales cycles. It's a good fit if you've outgrown spreadsheets or a basic CRM and need an intelligent CRM that shows what's driving revenue."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "AI CRM is a ready-to-deploy product, configured to your pipeline stages, fields and workflows. Custom AI Products are built from scratch for needs that no packaged product covers. Many teams start with AI CRM and add custom modules later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Chat Platform",
        "text": "Qualifies website and WhatsApp visitors and sends warm leads straight into the CRM.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "AI Voice Agent",
        "text": "Calls new enquiries within minutes and logs each conversation against the contact.",
        "href": "/products/ai-voice-agent"
      },
      {
        "name": "AI Document Intelligence",
        "text": "Reads application forms and contracts and fills in the right CRM fields automatically.",
        "href": "/products/ai-document-intelligence"
      }
    ]
  },
  "cta": {
    "title": "See AI CRM in Action",
    "text": "We'll show you how it fits into the way your sales team already works.",
    "button": "Request a Demo"
  }
};

const aiVoiceAgent: ServiceContent = {
  "slug": "ai-voice-agent",
  "h1": "AI Voice Agents That Answer Every Call, Day or Night",
  "tagline": "Natural phone conversations for sales, support and operations teams.",
  "intro": "AI Voice Agent is Webisdom's conversational AI platform for businesses that need to handle high call volumes without growing their call centre. Our AI voice agents answer inbound calls, make outbound calls and complete tasks such as booking appointments, qualifying leads and sending payment reminders, all in natural spoken conversation. It's built for sales, support and operations teams that miss calls, keep customers waiting for callbacks or spend agent time on repetitive questions.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Multilingual"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "Conversational AI That Ends Missed Calls and Repeat Questions",
    "text": "Every missed call is a lost lead or a frustrated customer. Every repeated question, like \"Where is my order?\", takes up an agent who could be handling harder issues. Menu-based phone systems push callers away, and hiring for peak hours leaves you overstaffed for the rest of the day. This AI voice assistant picks up straight away, understands what the caller wants and resolves routine requests. Complex calls go to a person, along with the full context."
  },
  "services": {
    "title": "AI Voice Agent Features",
    "intro": "Four capabilities cover the call from the first hello to the finished task.",
    "items": [
      {
        "title": "Natural Conversation",
        "text": "Understands free-flowing speech, interruptions and accents, so callers can talk normally instead of pressing menu options."
      },
      {
        "title": "Multilingual Support",
        "text": "Speaks and understands regional and global languages, so customers are served in the language they prefer."
      },
      {
        "title": "Action Completion",
        "text": "Books appointments, checks order status and updates records during the call rather than after it."
      },
      {
        "title": "Smart Human Handoff",
        "text": "Transfers sensitive or complex calls to an agent with a summary, so customers never have to repeat themselves."
      }
    ]
  },
  "process": {
    "title": "How Our AI Voice Agents Work",
    "steps": [
      {
        "title": "1. Design",
        "text": "We map your call types and build the conversation flows, tone and escalation rules with you. The agent is trained on your scripts, FAQs and business logic."
      },
      {
        "title": "2. Connect",
        "text": "The agent links to your phone system, CRM and booking or order systems, so it can look up records and take action during the call."
      },
      {
        "title": "3. Run and Improve",
        "text": "Calls are handled live, and transcripts, outcomes and sentiment are logged for review. We keep refining the agent using real call data."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From an AI Voice Assistant",
    "intro": "Compare these with your current answer rate, handling time and cost per call. Typical results include:",
    "items": [
      "Calls answered without queues, even at peak times",
      "After-hours calls covered without night shifts",
      "Lower cost per routine call",
      "New leads contacted within minutes of an enquiry",
      "Fewer no-shows thanks to automated reminder calls",
      "Full transcripts for quality and compliance review"
    ]
  },
  "industries": {
    "title": "Where AI Voice Agents Fit Best",
    "items": [
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it for payment reminders, loan enquiry follow-ups, policy renewal calls and basic account questions. Calls are recorded and transcribed, and scripts stay consistent for compliance.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals and clinics use it to book and reschedule appointments, send pre-visit instructions and follow up after discharge. It takes the routine calls so front-desk staff can focus on the patients in front of them.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      },
      {
        "title": "Hospitality",
        "text": "Hotels and restaurants use it to take reservations, answer questions about rooms, menus and opening times, and confirm bookings by phone. Guests get a quick answer at any hour, and staff stay free for the guests on site.",
        "linkText": "Explore AI for Hospitality",
        "href": "/industry/hospitality"
      }
    ]
  },
  "faq": {
    "title": "AI Voice Agent FAQs",
    "items": [
      {
        "q": "What is AI Voice Agent and what does it do?",
        "a": "AI Voice Agent is a conversational AI platform that holds spoken conversations with customers over the phone. It answers inbound calls and makes outbound calls to complete tasks such as booking, qualifying leads and sending reminders. Unlike a traditional IVR, it understands natural speech, so callers don't have to work through menus."
      },
      {
        "q": "What is conversational AI?",
        "a": "Conversational AI is technology that lets software understand people and reply to them in natural language, by voice or text. On a phone call, it listens to what the caller says, works out what they need and answers in a natural voice instead of reading out a fixed menu."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to your phone or contact centre setup through SIP and APIs, and to CRMs, calendars and order or ticketing systems. The agent can then look up and update records during the call, without you replacing your current systems."
      },
      {
        "q": "Who is it built for?",
        "a": "Sales, support and operations teams with high call volumes, or with calls that are routine, time-sensitive or often missed. It suits organisations that want wider coverage and faster responses without a matching rise in headcount."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "AI Voice Agent is a ready-to-deploy product that we configure to your call flows, languages and systems, so you go live faster. Custom AI Products are built from scratch for needs that no packaged product covers. Many teams start with the voice agent and extend it later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI CRM",
        "text": "Stores every call transcript and outcome against the contact and triggers the next follow-up.",
        "href": "/products/ai-crm"
      },
      {
        "name": "AI Chat Platform",
        "text": "Brings the same conversation logic to your website and WhatsApp for customers who prefer text.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "Customer Support Platform",
        "text": "Receives escalated calls with full context, so human agents carry on without repeating questions.",
        "href": "/products/customer-support-platform"
      }
    ]
  },
  "cta": {
    "title": "Hear Our AI Voice Agents in Action",
    "text": "We'll show you how they fit into the way your team already handles calls.",
    "button": "Request a Demo"
  }
};

const productContent: Record<string, ServiceContent> = {
  "ai-document-intelligence": aiDocumentIntelligence,
  "ai-crm": aiCrm,
  "ai-voice-agent": aiVoiceAgent,
};

export default productContent;
