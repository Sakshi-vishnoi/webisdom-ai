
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
  slug: "ai-crm",

  h1: "AI CRM Software for Sales Teams That Can't Afford Slow Follow-Up",
  tagline: "Respond faster, follow up better and forecast with confidence.",
  intro:
    "AI CRM is Webisdom's AI-powered CRM for sales teams that need to reply to leads faster and see their pipeline clearly. It captures enquiries from every channel, scores them by buying intent, automates follow-ups and predicts which deals will close. It's built for sales heads, revenue teams and relationship managers who are tired of updating spreadsheets and chasing reps for updates.",
  badge: ["AI-Powered", "Enterprise-Ready", "Fully Customisable"],
  primaryCta: "Request a Demo",
  secondaryCta: "Talk to Sales",

  approach: {
    title: "An AI Sales CRM That Stops Leads Going Cold",
    text: "The first team to respond usually wins the deal. Yet most leads wait hours for a reply, because enquiries are scattered across forms, inboxes and chat apps. This AI CRM software brings every lead into one system, replies straight away and shows reps who is ready to buy. Managers see a pipeline built from real activity rather than whatever reps remember to log.",
  },

  services: {
    title: "AI CRM Features",
    intro:
      "Four capabilities run this AI sales CRM, from the first enquiry to the final forecast.",
    items: [
      {
        title: "Intent-Based Lead Scoring",
        text: "Ranks leads by buying intent and fit, so reps spend their time where deals are most likely.",
      },
      {
        title: "Instant Auto-Responses",
        text: "Replies to new enquiries on email and WhatsApp within seconds, even outside working hours.",
      },
      {
        title: "Unified Contact Timeline",
        text: "Shows every call, message and deal change in one history, so no rep goes into a conversation cold.",
      },
      {
        title: "Deal Risk and Forecasting",
        text: "Flags stalled deals early and forecasts revenue from live pipeline movement.",
      },
    ],
  },

  process: {
    title: "How AI CRM Works",
    steps: [
      {
        title: "1. Capture",
        text: "Leads come in from your website, ad campaigns, WhatsApp, email and phone system. Duplicate contacts are merged into one record automatically.",
      },
      {
        title: "2. Qualify and Assign",
        text: "The AI scores each lead and sends it to the right rep, using rules for region, product, deal size or language.",
      },
      {
        title: "3. Follow Up and Forecast",
        text: "Automated sequences and next-step prompts keep every lead moving. Dashboards show conversion by channel, rep and stage.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From an AI-Powered CRM",
    intro:
      "Compare the results with your current response time, conversion rate and forecast accuracy. Typical results include:",
    items: [
      "Faster first response to new leads",
      "Higher lead-to-opportunity conversion",
      "Fewer leads lost to forgotten follow-ups",
      "Hours of manual CRM updates removed",
      "More accurate forecasts for sales leadership",
      "A clear view of which campaigns produce real revenue",
    ],
  },

  industries: {
    title: "Where an Intelligent CRM Fits Best",
    items: [
      {
        title: "BFSI",
        text: "Banks, NBFCs and insurers use it to manage loan, policy and investment enquiries that take weeks and many touchpoints to close. Every interaction is logged for audit, and relationship managers see a client's full history before each call.",
        linkText: "Explore AI for BFSI",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "Hospitals and diagnostic chains use it for appointment enquiries, health-package leads and patient follow-ups across channels. Automated reminders cut no-shows, and enquiries reach the right department quickly.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Retail",
        text: "Retail and FMCG companies use it to manage dealer networks, bulk buyers and franchise enquiries. Order history and buying patterns help teams plan outreach and time repeat-purchase campaigns.",
        linkText: "Explore AI for Retail",
        href: "/industry/retail",
      },
    ],
  },

  faq: {
    title: "AI CRM FAQs",
    items: [
      {
        q: "What is AI CRM and what does it do?",
        a: "AI CRM is customer relationship management software that uses AI to score leads, automate follow-ups and forecast revenue. A traditional CRM depends on reps to enter data. An AI-powered CRM captures it automatically and recommends the next step on each deal.",
      },
      {
        q: "How does it integrate with our existing systems?",
        a: "It connects to email, WhatsApp, phone systems, ad platforms, ERPs and marketing tools through APIs, webhooks and ready-made connectors. We move your existing contacts and deal history across, so your team doesn't start from scratch.",
      },
      {
        q: "Who is it built for?",
        a: "Sales teams, revenue operations and relationship managers in organisations with high enquiry volumes or long, multi-step sales cycles. It's a good fit if you've outgrown spreadsheets or a basic CRM and need an intelligent CRM that shows what's driving revenue.",
      },
      {
        q: "How is it different from Custom AI Products?",
        a: "AI CRM is a ready-to-deploy product, configured to your pipeline stages, fields and workflows. Custom AI Products are built from scratch for needs that no packaged product covers. Many teams start with AI CRM and add custom modules later.",
      },
    ],
  },

  related: {
    title: "Related Products",
    items: [
      {
        name: "AI Chat Platform",
        text: "Qualifies website and WhatsApp visitors and sends warm leads straight into the CRM.",
        href: "/products/ai-chat-platform",
      },
      {
        name: "AI Voice Agent",
        text: "Calls new enquiries within minutes and logs each conversation against the contact.",
        href: "/products/ai-voice-agent",
      },
      {
        name: "AI Document Intelligence",
        text: "Reads application forms and contracts and fills in the right CRM fields automatically.",
        href: "/products/ai-document-intelligence",
      },
    ],
  },

  cta: {
    title: "See AI CRM in Action",
    text: "We'll show you how it fits into the way your sales team already works.",
    button: "Request a Demo",
  },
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

const aiChatPlatform: ServiceContent = {
  "slug": "ai-chat-platform",
  "h1": "AI Chatbot Platform That Answers Every Customer Instantly",
  "tagline": "Automate customer conversations on your website, WhatsApp and app.",
  "intro": "AI Chat Platform is Webisdom's AI chatbot platform for businesses that want to automate customer conversations on their website, WhatsApp and mobile app. It answers questions using your own content, qualifies leads and hands complex chats to your team with the full history. It's built for support, sales and HR teams that spend hours on repeat questions and lose enquiries outside working hours.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Multichannel"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "An AI Chat Bot for the Questions Your Team Answers All Day",
    "text": "Most support and sales teams spend their day on the same few questions about pricing, delivery, eligibility and opening hours. Visitors who don't get a quick answer leave. On top of that, a typical chat bot project can take months of engineering before a single customer benefits. This AI chat bot is set up on your content and goes live in weeks. Repeat questions get answered instantly, and your team handles the conversations that need a person."
  },
  "services": {
    "title": "AI Chatbot Platform Features",
    "intro": "Four capabilities turn a chat widget into a working part of your customer operations.",
    "items": [
      {
        "title": "Answers From Your Content",
        "text": "Answers questions using your documents, FAQs and product data, so replies stay accurate and on-brand."
      },
      {
        "title": "Every Channel",
        "text": "Runs on your website, WhatsApp and mobile app from a single setup, so customers can reach you wherever they are."
      },
      {
        "title": "Human Handoff",
        "text": "Passes complex or sensitive chats to your team with the full history, so customers never have to repeat themselves."
      },
      {
        "title": "Conversation Analytics",
        "text": "Shows the top questions, unanswered gaps and resolution rates, so you know what to improve next."
      }
    ]
  },
  "process": {
    "title": "How AI Chat Platform Works",
    "steps": [
      {
        "title": "1. Train",
        "text": "Upload your FAQs, policies, product pages and manuals. The bot learns from them, and you set its tone, its scope and the topics it should never answer."
      },
      {
        "title": "2. Deploy",
        "text": "Launch it as a website widget, a WhatsApp number or an AI bot app embedded in your mobile app, with the same logic across all three."
      },
      {
        "title": "3. Improve",
        "text": "Review real conversations, fill gaps in the knowledge base and adjust the handoff rules. Accuracy improves with every week of live use."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Your AI Chatbot",
    "intro": "Measure the results against your current response time, ticket volume and lead capture rate. Typical results include:",
    "items": [
      "Replies to customers in seconds, at any hour",
      "Fewer repeat questions in your support queue",
      "Leads captured that would otherwise have gone unanswered",
      "Lower cost per resolved conversation",
      "Consistent answers across every channel",
      "A clear view of what customers keep asking"
    ]
  },
  "industries": {
    "title": "Where AI Chat Platform Fits Best",
    "items": [
      {
        "title": "Retail",
        "text": "Retail and e-commerce teams use it for order tracking, returns, product questions and store information. Shoppers get answers while they browse, which makes them less likely to abandon their baskets.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      },
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it to answer questions about products, eligibility and application status, and to collect initial lead details. Scope controls keep the bot to approved information, and every chat is logged for review.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "HR Teams",
        "text": "HR teams use it as an internal helpdesk for questions about leave, payroll, benefits and onboarding. Employees get instant answers, and HR staff can spend their time on cases that need a person."
      }
    ]
  },
  "faq": {
    "title": "AI Chatbot Platform FAQs",
    "items": [
      {
        "q": "What is AI Chat Platform and what does it do?",
        "a": "AI Chat Platform is a conversational AI platform for building and running chatbots on your website, WhatsApp and apps. It answers customer questions from your own content, captures leads and passes conversations to your team when needed. Unlike rule-based bots, it understands free-form questions, so users aren't forced through menus."
      },
      {
        "q": "What is an AI chatbot platform?",
        "a": "An AI chatbot platform is software for building, launching and managing chatbots that understand natural language. Instead of following fixed scripts, the chatbot uses AI to work out what a person is asking and answers from the information you give it."
      },
      {
        "q": "What does a chatbot project with Webisdom involve?",
        "a": "There are three stages. We train the bot on your content and set its rules, deploy it on the channels you choose, then review live conversations to keep improving it. Because the platform is ready-made, the project takes weeks rather than the months a custom build usually needs."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to CRMs, helpdesks, ticketing tools and internal databases through APIs, webhooks and ready-made connectors. The bot can then look up order or account details, create tickets and pass on leads, without you replacing your current tools."
      },
      {
        "q": "Who is it built for?",
        "a": "Customer support, sales and HR teams that handle a high volume of repeat questions across channels. It suits organisations that want faster responses and wider coverage without hiring in line with enquiry volumes."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "AI Chat Platform is a ready-to-deploy product that we configure with your content, channels and rules, so you go live faster than with a from-scratch build. Custom AI Products are for needs that no packaged product covers. Many teams start here and extend later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Voice Agent",
        "text": "Brings the same conversation logic to phone calls, for customers who prefer to speak.",
        "href": "/products/ai-voice-agent"
      },
      {
        "name": "AI CRM",
        "text": "Stores every chat and captured lead against the contact and triggers follow-ups.",
        "href": "/products/ai-crm"
      },
      {
        "name": "Customer Support Platform",
        "text": "Receives escalated chats with full context, so agents pick up where the bot left off.",
        "href": "/products/customer-support-platform"
      }
    ]
  },
  "cta": {
    "title": "See AI Chat Platform in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Demo"
  }
};

const aiKnowledgeBase: ServiceContent = {
  "slug": "ai-knowledge-base",
  "h1": "AI Knowledge Base That Gives Every Employee and Customer Instant Answers",
  "tagline": "One searchable source of answers, with every source cited.",
  "intro": "AI Knowledge Base is Webisdom's AI-powered knowledge base that turns your documents, policies, FAQs and wikis into one searchable source of answers. Employees and customers ask questions in plain language and get a direct answer with a link to the source, instead of a list of files to open. It's built for support, HR, IT and operations teams whose knowledge is scattered across drives, inboxes and PDFs that nobody can find in time.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Source-Cited"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "Knowledge Base AI That Answers Instead of Searching",
    "text": "Most companies already have the answers. They sit in outdated wikis, shared drives and the heads of a few senior people, so the same questions reach the same experts every day. A traditional keyword search returns ten documents and leaves the reading to you. Our knowledge base AI reads your content, understands the question and returns one clear answer with its source. People can stop interrupting colleagues to find things out."
  },
  "services": {
    "title": "AI Knowledge Base Features",
    "intro": "Four capabilities turn scattered content into a knowledge base people trust.",
    "items": [
      {
        "title": "Natural-Language Answers",
        "text": "Understands questions asked in everyday words and replies directly, so nobody needs to guess the right keyword."
      },
      {
        "title": "Source Citations",
        "text": "Shows which document and section each answer came from, so people can check it before acting on it."
      },
      {
        "title": "Access Controls",
        "text": "Respects your existing permissions, so staff and customers only see content they're allowed to see."
      },
      {
        "title": "Content Health Alerts",
        "text": "Flags outdated, conflicting and missing articles, so your knowledge stays accurate over time."
      }
    ]
  },
  "process": {
    "title": "How Our AI Knowledge Base Works",
    "steps": [
      {
        "title": "1. Connect",
        "text": "Link your sources, such as SharePoint, Google Drive, Confluence, helpdesk articles, PDFs and internal databases. Permissions carry over from each source."
      },
      {
        "title": "2. Index",
        "text": "The platform reads and organises your content, then keeps it in sync as documents change. Duplicates and conflicting versions are flagged for your content owners."
      },
      {
        "title": "3. Answer",
        "text": "People ask questions through chat, search or the tools they already use. Each answer comes only from your approved content, with citations, and the system says plainly when it doesn't know."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Knowledge-Based AI",
    "intro": "Measure results against your current search time, ticket volume and onboarding speed. Typical results include:",
    "items": [
      "Less time spent searching for information",
      "Fewer repeat questions for senior staff",
      "Routine tickets kept away from support and IT",
      "Faster onboarding for new hires",
      "Consistent answers across teams and channels",
      "A clear view of which topics lack documentation"
    ]
  },
  "industries": {
    "title": "Where AI Knowledge Base Fits Best",
    "items": [
      {
        "title": "Customer Support Teams",
        "text": "Support teams use it to give agents instant, accurate answers during live chats and calls, and to power self-service for customers. New agents get up to speed faster, and the quality of a resolution no longer depends on who picks up.",
        "linkText": "Explore AI for Customer Support",
        "href": "/products/customer-support-platform"
      },
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it to find answers across product guides, policy documents and compliance circulars. Relationship managers and operations staff get answers tied to the approved source, which cuts the risk of advice based on outdated rules.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "HR and IT Teams",
        "text": "HR and IT teams use it as an internal helpdesk for leave policies, payroll, benefits, access requests and troubleshooting steps. Employees get an answer straight away, and the team saves its time for cases that need judgement."
      }
    ]
  },
  "faq": {
    "title": "AI Knowledge Base FAQs",
    "items": [
      {
        "q": "What is AI Knowledge Base and what does it do?",
        "a": "AI Knowledge Base is a knowledge-based AI platform that brings together your company's documents and answers questions from them in natural language. It draws only on content you approve and cites its sources. Unlike a standard search tool, it gives you an answer rather than a list of links."
      },
      {
        "q": "What is a knowledge-based system in artificial intelligence?",
        "a": "A knowledge-based system is an AI system that answers questions or solves problems by reasoning over a stored body of knowledge, rather than relying only on general patterns. Classic expert systems are an early example. AI Knowledge Base applies the same idea to your organisation's own documents, policies and FAQs."
      },
      {
        "q": "What are knowledge-based agents in AI?",
        "a": "A knowledge-based agent in AI keeps a store of facts about its world, reasons over them and uses the result to decide what to say or do. AI Knowledge Base can be that store for your AI agents and chatbots. It gives them approved facts to answer from, so they don't have to guess."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to document stores, wikis, helpdesks and databases through ready-made connectors and APIs, and it respects the access permissions already set there. You can show answers in chat, on your intranet or inside your support tools, without moving your content."
      },
      {
        "q": "Who is it built for?",
        "a": "Support, HR, IT, compliance and operations teams in organisations with large amounts of internal or customer-facing information. It also suits teams building AI agents that need a reliable source of approved facts."
      },
      {
        "q": "How is it different from AI Chat Platform and Custom AI Products?",
        "a": "AI Knowledge Base is the layer that organises and serves your content. AI Chat Platform is the conversation channel that customers talk to, and many teams use the two together. Custom AI Products are built from scratch for needs a packaged product can't cover."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Chat Platform",
        "text": "Puts your knowledge base in front of customers on your website and WhatsApp.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "AI Document Intelligence",
        "text": "Turns scanned and unstructured files into searchable content for the knowledge base.",
        "href": "/products/ai-document-intelligence"
      },
      {
        "name": "Customer Support Platform",
        "text": "Gives agents answers from the knowledge base inside every ticket.",
        "href": "/products/customer-support-platform"
      }
    ]
  },
  "cta": {
    "title": "See AI Knowledge Base in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const ocrPlatform: ServiceContent = {
  "slug": "ocr-platform",
  "h1": "OCR Software That Makes Every Scan, Photo and PDF Searchable",
  "tagline": "Turn paper and image files into text you can search, edit and use.",
  "intro": "OCR Platform is Webisdom's OCR software that converts scanned documents, photos and image-based PDFs into accurate, searchable, editable text. It's built for operations, records and digitisation teams that need to process large volumes of paper and image files in several languages without retyping them. You can get output as a searchable PDF, plain text or structured data, by batch upload or API.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Multilingual"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "OCR Technology That Turns Paper Into Searchable Text",
    "text": "Scanned files look like documents but behave like pictures. You can't search them, copy from them or feed them into another system. Teams end up retyping pages, or storing archives nobody can find anything in. Our OCR software reads the text in each image and returns it in a usable form, so a backlog of paper becomes an archive you can search in seconds."
  },
  "services": {
    "title": "OCR Software Features",
    "intro": "Four capabilities cover the path from a messy image to usable text.",
    "items": [
      {
        "title": "Multi-Format Input",
        "text": "Reads scans, phone photos, PDFs and images, so poor file quality stops holding up digitisation."
      },
      {
        "title": "Handwriting and Languages",
        "text": "Recognises printed and handwritten text in several languages, including regional scripts, in a single pass."
      },
      {
        "title": "Layout Preservation",
        "text": "Keeps tables, columns and formatting intact, so the output matches the original page instead of becoming a block of text."
      },
      {
        "title": "Batch and API Processing",
        "text": "Processes thousands of pages through bulk upload or API, with searchable PDF and text output."
      }
    ]
  },
  "process": {
    "title": "How Our OCR Software Works",
    "steps": [
      {
        "title": "1. Upload",
        "text": "Send files by drag-and-drop, bulk upload, watched folders or API. Skewed, low-contrast and noisy images are cleaned up automatically before reading."
      },
      {
        "title": "2. Recognise",
        "text": "The engine finds the text regions, reads each character and rebuilds the page structure, including tables and columns. Every word gets a confidence score."
      },
      {
        "title": "3. Export",
        "text": "Download results or send them on as searchable PDF, Word, plain text or JSON. Low-confidence words can be flagged for a quick manual check."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From OCR",
    "intro": "Compare results with your current retyping hours, retrieval time and digitisation backlog. Typical results include:",
    "items": [
      "Fewer hours spent retyping scanned pages",
      "Archives you can search by any word",
      "Digitisation backlogs cleared faster, without extra staff",
      "Documents in several languages handled in one workflow",
      "Fewer errors from manual copying",
      "Clean text sent straight into other systems"
    ]
  },
  "industries": {
    "title": "Where OCR Platform Fits Best",
    "items": [
      {
        "title": "Logistics",
        "text": "Logistics teams digitise bills of lading, delivery challans, customs forms and proof-of-delivery photos taken on the road. Shipment details become searchable text, so disputes and audits no longer depend on paper trails.",
        "linkText": "Explore AI for Logistics",
        "href": "/industry/logistics"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals and labs convert old patient files, prescriptions and lab reports into searchable records. Staff can find a past record by name or date instead of paging through folders, with access controls suited to sensitive data.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      },
      {
        "title": "Legal and Compliance Teams",
        "text": "Legal and compliance teams digitise contracts, court filings and regulatory records for full-text search. Finding a clause or reference across thousands of pages takes seconds instead of days.",
        "linkText": "Explore AI for Legal",
        "href": "/industries"
      }
    ]
  },
  "faq": {
    "title": "OCR Software FAQs",
    "items": [
      {
        "q": "What is OCR Platform and what does it do?",
        "a": "OCR Platform is OCR software that turns images and scanned PDFs into editable, searchable text. It reads any image file at scale, including handwriting and documents in several languages, and returns the result as a searchable PDF, text or structured data."
      },
      {
        "q": "What is optical character recognition (OCR)?",
        "a": "Optical character recognition is technology that finds text in an image, such as a scan, photo or image-based PDF, and converts it into machine-readable characters. Modern OCR technology uses AI to handle messy scans, handwriting and complex layouts that older systems struggled with."
      },
      {
        "q": "What is an optical character reader?",
        "a": "An optical character reader was originally a physical scanner built to read printed characters, often on forms or cheques. Today the same job is done by software. You can use any ordinary scanner or phone camera, and the OCR software does the reading."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to document stores, ERPs and archives through REST APIs, watched folders and connectors. Results come back as searchable PDFs or structured text, so your current storage and workflows stay as they are."
      },
      {
        "q": "Who is it built for?",
        "a": "Operations, records, IT and digitisation teams with large volumes of paper or image-based files. It suits you if your main problem is getting text out of files, such as archives, scans and field photos, rather than interpreting what that text means."
      },
      {
        "q": "How is it different from AI Document Intelligence?",
        "a": "OCR Platform reads the text on a page and returns it in a usable form. AI Document Intelligence goes further: it classifies documents, extracts specific fields such as invoice totals and checks them against your rules. Many teams start with OCR for digitisation and add Document Intelligence for automation."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Document Intelligence",
        "text": "Extracts and checks specific fields from the text OCR produces.",
        "href": "/products/ai-document-intelligence"
      },
      {
        "name": "AI Knowledge Base",
        "text": "Lets people ask questions about digitised archives in plain language, with sources.",
        "href": "/products/ai-knowledge-base"
      },
      {
        "name": "Custom AI Products",
        "text": "Covers unusual document types or scripts that need a purpose-built model.",
        "href": "/products/custom-ai-products"
      }
    ]
  },
  "cta": {
    "title": "See OCR Platform in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Demo"
  }
};

const workflowAutomation: ServiceContent = {
  "slug": "workflow-automation-platform",
  "h1": "Workflow Automation Platform for Approvals, Handoffs and Follow-Ups",
  "tagline": "Every process on one visible track, from request to sign-off.",
  "intro": "Workflow Automation Platform is Webisdom's AI workflow automation platform that turns multi-step business processes into automated, trackable flows. It routes requests, triggers actions across your apps and brings in AI for tasks like reading documents or drafting replies. It's built for operations, finance and IT teams whose processes run on email threads, spreadsheets and manual reminders.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "No-Code Builder"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "Workflow Management Software That Ends Status-Chasing",
    "text": "Most business processes still depend on someone remembering to forward an email, update a sheet or nudge a manager. Work stalls with no owner, and nobody can say where a request is stuck. This workflow management software puts each process on one visible track, with owners, deadlines and automatic reminders. Routine steps run on their own, so people only handle the decisions that need them."
  },
  "services": {
    "title": "AI Workflow Automation Features",
    "intro": "Four capabilities take you from designing a process to running and monitoring it live.",
    "items": [
      {
        "title": "Visual Flow Builder",
        "text": "Lets your team design workflows by drag-and-drop, so processes go live without waiting for developers."
      },
      {
        "title": "AI Workflow Steps",
        "text": "Adds AI to any step, such as reading a document, classifying a request or drafting a response."
      },
      {
        "title": "Approvals and Rules",
        "text": "Routes each request by amount, department or risk, and escalates it when someone misses a deadline."
      },
      {
        "title": "Live Monitoring",
        "text": "Shows every running workflow, where it's stuck and how long each step takes."
      }
    ]
  },
  "process": {
    "title": "How Workflow Automation Works",
    "steps": [
      {
        "title": "1. Map",
        "text": "We map your current process with you and design the automated version. Triggers, approval rules, exceptions and owners are all agreed before anything is built."
      },
      {
        "title": "2. Connect",
        "text": "The workflow links to the systems your team already uses, such as email, ERP, CRM, HRMS and databases. Data moves between them without anyone copying and pasting."
      },
      {
        "title": "3. Run and Refine",
        "text": "Workflows run live, and every step is logged. Bottleneck reports show where requests wait longest, so you can adjust the flow and cut delays."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Automated Workflows",
    "intro": "Compare results with your current turnaround time, rework rate and number of handoffs. Typical results include:",
    "items": [
      "Shorter end-to-end turnaround for each process",
      "No more manual handoffs and status-chasing emails",
      "Fewer errors from re-entering the same data",
      "A full audit trail for every request",
      "Bottlenecks spotted before they turn into backlogs",
      "Teams freed from repetitive coordination work"
    ]
  },
  "industries": {
    "title": "Where the Workflow Automation Platform Fits Best",
    "items": [
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it for customer onboarding, loan processing, claims routing and compliance approvals. Each step has a clear owner and timestamp, so audits rely on system records instead of email trails.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Logistics",
        "text": "Logistics teams use it to coordinate shipment exceptions, vendor onboarding, invoice matching and delivery disputes across partners. Delays trigger alerts automatically, so issues get handled before customers have to call.",
        "linkText": "Explore AI for Logistics",
        "href": "/industry/logistics"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals and clinics use it for referrals, insurance pre-authorisations, procurement approvals and discharge coordination. Admin steps move between departments without anyone chasing them, and each record is visible only to the staff who need it.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      }
    ]
  },
  "faq": {
    "title": "Workflow Automation FAQs",
    "items": [
      {
        "q": "What is Workflow Automation Platform and what does it do?",
        "a": "It's a workflow automation platform for building, running and monitoring multi-step business processes. It automates routing, approvals, data transfers and reminders between people and systems. With AI workflow steps, it can also read documents, classify requests and draft responses within the flow."
      },
      {
        "q": "How is it different from traditional workflow system software?",
        "a": "Older workflow system software moves tasks along fixed routes, and someone still has to read every document and make every routine call. Workflow Automation Platform adds AI to individual steps, so it can read a document, classify a request or draft a reply within the flow. People step in only for decisions that need judgement."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to email, ERPs, CRMs, HR systems, databases and messaging tools through APIs, webhooks and ready-made connectors. Your current systems stay in place, and the platform moves data and actions between them."
      },
      {
        "q": "Who is it built for?",
        "a": "Operations, finance, IT and process-owner teams in organisations where work passes through several people or tools. It suits you if requests stall, nobody's sure of their status, or staff spend hours coordinating instead of doing the work itself."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "Workflow Automation Platform is a ready-to-deploy product that we configure to your processes, rules and systems, so you go live faster than with a custom build. Custom AI Products are built from scratch for needs that no packaged product covers. Many teams start here and add custom AI modules later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Document Intelligence",
        "text": "Reads invoices, forms and contracts, and feeds the extracted data into your workflows.",
        "href": "/products/ai-document-intelligence"
      },
      {
        "name": "AI Chat Platform",
        "text": "Lets employees and customers start and track workflow requests through chat.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "HRMS",
        "text": "Uses workflows for leave approvals, onboarding and employee requests.",
        "href": "/products/hrms"
      }
    ]
  },
  "cta": {
    "title": "See Workflow Automation Platform in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const hrms: ServiceContent = {
  "slug": "hrms",
  "h1": "HRMS: One HR Management System for Hiring, Leave, Attendance and Payroll",
  "tagline": "One employee record, from the first interview to the final payslip.",
  "intro": "HRMS is Webisdom's human resource management software that brings recruitment, onboarding, attendance, leave, payroll and performance into one platform. It's built for HR and operations teams at growing and multi-location businesses that still run people processes on spreadsheets, email and separate tools. Employees get self-service access, managers get approvals in one place, and HR gets accurate data without having to chase it.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Employee Self-Service"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "HR Software That Runs on One Employee Record",
    "text": "Most HR teams lose days each month to the same tasks: reconciling attendance, approving leave over email and fixing payroll errors caused by bad inputs. When HR systems don't talk to each other, every report needs manual stitching and every audit turns into a scramble. This HR software keeps one employee record that feeds attendance, leave and payroll, so data is entered once and trusted everywhere."
  },
  "services": {
    "title": "HRMS Modules and Features",
    "intro": "Four modules cover everything from the first day of hiring to the final payslip.",
    "items": [
      {
        "title": "Leave Management and Attendance",
        "text": "HRMS leave management handles leave requests, approvals, shifts and clock-ins in one flow, and balances update instantly."
      },
      {
        "title": "Payroll and Compliance",
        "text": "Calculates salaries, deductions and statutory contributions from live attendance, so payslips are right the first time."
      },
      {
        "title": "Employee Self-Service",
        "text": "Lets staff view payslips, apply for leave and update their own details, which cuts routine HR requests."
      },
      {
        "title": "HR Analytics",
        "text": "Tracks headcount, attrition, absenteeism and payroll cost in live dashboards, so decisions don't have to wait for month-end."
      }
    ]
  },
  "process": {
    "title": "How Our HRMS Works",
    "steps": [
      {
        "title": "1. Set Up",
        "text": "We load your employee records, policies, leave types, shift patterns and pay structures. Approval chains follow your reporting lines, including multi-location and multi-entity setups."
      },
      {
        "title": "2. Run",
        "text": "Attendance and leave feed into payroll automatically. Managers approve requests from their phones, and employees get payslips and updates without raising a ticket."
      },
      {
        "title": "3. Review",
        "text": "HR gets live dashboards and audit-ready records. Reports on attrition, leave patterns and payroll cost are ready whenever leadership asks for them."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Better HR Systems",
    "intro": "Compare results with your current payroll cycle time, HR query volume and error rate. Typical results include:",
    "items": [
      "A shorter monthly payroll cycle",
      "Fewer payroll errors and less rework",
      "Fewer routine HR queries, thanks to self-service",
      "Faster leave and approval turnaround",
      "Audit-ready records for every employee",
      "Early warning of attrition and absenteeism trends"
    ]
  },
  "industries": {
    "title": "Where This Workforce Management Software Fits Best",
    "items": [
      {
        "title": "Retail",
        "text": "Retail and FMCG teams manage large, shift-based workforces across stores and warehouses. Rostering, attendance and overtime flow straight into payroll, and head office can see staffing and attrition by location.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals and clinics schedule doctors, nurses and support staff across rotating shifts and departments. Managers can see leave and shift swaps, and credential and certification renewals are tracked so nothing lapses.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      },
      {
        "title": "Hospitality",
        "text": "Hotels, restaurants and venues run on seasonal hiring, part-time staff and changing rosters. Fast onboarding and accurate hours-based payroll keep teams staffed through peak periods without extra admin.",
        "linkText": "Explore AI for Hospitality",
        "href": "/industry/hospitality"
      }
    ]
  },
  "faq": {
    "title": "HRMS FAQs",
    "items": [
      {
        "q": "What is HRMS and what does it do?",
        "a": "HRMS is an HR management system that manages the full employee lifecycle in one place, covering recruitment, onboarding, attendance, leave, payroll and performance. Unlike separate HRMS tools for each task, it uses a single employee record, so a change in one area updates everywhere else."
      },
      {
        "q": "What is the difference between HRMS, HRIS and HR software?",
        "a": "The terms are often used interchangeably. HR software is the broad category. An HRIS usually focuses on storing employee records, while an HRMS adds the processes built on those records, such as attendance, leave, payroll and performance. Webisdom's HRMS covers both."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to accounting software, ERPs, biometric and access devices, and email through APIs and connectors. You can bring your current employee data across, so your team doesn't have to rebuild records from scratch."
      },
      {
        "q": "Who is it built for?",
        "a": "HR, finance and operations teams at growing businesses and multi-location organisations that have outgrown spreadsheets or a basic payroll tool. It works well as an employee management system for teams with shift-based or distributed staff, and as HR management software for businesses that need consistent policies and records across entities."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "HRMS is a ready-to-deploy product that we configure to your policies, leave rules and approval chains, so most teams go live faster than with a custom build. Custom AI Products are built from scratch for needs that no packaged product covers. You can start here and add custom modules later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Chat Platform",
        "text": "Answers employee questions about leave, payslips and policies instantly, on chat or WhatsApp.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "AI Knowledge Base",
        "text": "Turns HR policies and handbooks into searchable answers with sources.",
        "href": "/products/ai-knowledge-base"
      },
      {
        "name": "AI Document Intelligence",
        "text": "Reads resumes, ID documents and certificates and fills in employee records automatically.",
        "href": "/products/ai-document-intelligence"
      }
    ]
  },
  "cta": {
    "title": "See HRMS in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const erp: ServiceContent = {
  "slug": "erp",
  "h1": "ERP Software That Runs Finance, Inventory, Production and Orders in One System",
  "tagline": "Every team working from the same live numbers.",
  "intro": "ERP is Webisdom's ERP software that connects finance, inventory, procurement, production, sales and reporting in one system. It's built for manufacturers, distributors and growing multi-location businesses that run on disconnected accounting tools, spreadsheets and manual reconciliations. Every team works from the same live data, and AI-powered forecasts and alerts point out problems before they turn into stock-outs or cash gaps.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Modular"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "One ERP System Instead of Disconnected Spreadsheets",
    "text": "When sales, stores and finance each keep their own numbers, the month-end close turns into days of matching spreadsheets. Stock counts disagree with the books, purchase orders get placed on outdated data, and nobody trusts the margin report. This ERP system keeps one record for every order, item and payment, so the figures agree across departments without anyone cross-checking them by hand."
  },
  "services": {
    "title": "ERP Modules and Features",
    "intro": "Four modules cover the path from purchase order to final invoice.",
    "items": [
      {
        "title": "Finance and Accounting",
        "text": "Posts invoices, payments and tax entries automatically from live transactions, which shortens the month-end close."
      },
      {
        "title": "Inventory and Procurement",
        "text": "Tracks stock by location and raises purchase orders at reorder levels, so shelves stay stocked without overbuying."
      },
      {
        "title": "Production Planning",
        "text": "Schedules work orders, materials and capacity together, so production plans reflect what's actually in stock."
      },
      {
        "title": "AI Forecasting and Reports",
        "text": "Predicts demand and flags cash-flow and stock risks, with dashboards that update as transactions happen."
      }
    ]
  },
  "process": {
    "title": "How Our ERP Implementation Works",
    "steps": [
      {
        "title": "1. Map",
        "text": "We review your current processes, reporting needs, and tax and compliance rules, then agree which modules you need first. A phased plan means you don't have to switch everything at once."
      },
      {
        "title": "2. Configure and Migrate",
        "text": "We set up workflows, approvals and user roles, and move across your items, customers, vendors and opening balances. All data is checked against your existing books before go-live."
      },
      {
        "title": "3. Go Live and Improve",
        "text": "Teams work from one live system, with training and support through the first cycles. We then use the reports to fine-tune reorder levels, approvals and costing."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Your ERP",
    "intro": "Compare results with your current close time, stock accuracy and order cycle. Typical results include:",
    "items": [
      "A shorter monthly financial close",
      "More accurate stock counts across locations",
      "Fewer stock-outs and less excess inventory",
      "Faster turnaround from order to invoice",
      "Live visibility of margins and costs",
      "No duplicate data entry between departments"
    ]
  },
  "industries": {
    "title": "Where Our ERP Solution Fits Best",
    "items": [
      {
        "title": "ERP for Manufacturing",
        "text": "Manufacturers use it to link bills of materials, production schedules and purchasing, so materials arrive when work orders need them. Production cost is tracked per batch or product, which shows which lines are actually profitable.",
        "linkText": "Explore AI for Manufacturing",
        "href": "/industries"
      },
      {
        "title": "Retail and Distribution",
        "text": "Retail, FMCG and distribution teams manage stock across warehouses, stores and channels from one view. Replenishment follows sales, and invoicing, returns and dealer accounts stay in step with inventory.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      },
      {
        "title": "Logistics",
        "text": "Logistics firms track vendor bills, fleet and fuel costs, and customer billing against each shipment or contract. Margins by route or client become visible as you go, instead of surfacing at month-end.",
        "linkText": "Explore AI for Logistics",
        "href": "/industry/logistics"
      }
    ]
  },
  "faq": {
    "title": "ERP Software FAQs",
    "items": [
      {
        "q": "What is ERP and what does it do?",
        "a": "ERP (enterprise resource planning) is software that runs a company's core operations in one system, including finance, inventory, procurement, production, sales and reporting. Webisdom's ERP solution adds AI-based forecasting and alerts, so teams can act on live data instead of month-old reports."
      },
      {
        "q": "How do I choose the best ERP software for my business?",
        "a": "Start with your own processes rather than a feature checklist. The best ERP software for one manufacturer can be a poor fit for a distributor, so look at how well a system handles your production, stock and compliance needs, and how it would be rolled out. That's why we begin with a scoped demo built around your own workflows."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to your CRM, HRMS, e-commerce platforms, banking and payment tools, and barcode or IoT devices through APIs and connectors. We move existing data across in phases, so you don't have to replace everything on day one."
      },
      {
        "q": "Who is it built for?",
        "a": "Finance, operations, supply chain and leadership teams at manufacturers, distributors and growing multi-site businesses that have outgrown spreadsheets or basic accounting software."
      },
      {
        "q": "How is it different from Custom AI Products?",
        "a": "ERP is a ready-to-deploy product that we configure to your processes, modules and compliance needs, so it goes live faster than a from-scratch build. Custom AI Products are built for needs that no packaged product covers. Many teams start with ERP and add custom AI modules later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI CRM",
        "text": "Passes won deals into ERP as orders, so sales and finance work from the same numbers.",
        "href": "/products/ai-crm"
      },
      {
        "name": "HRMS",
        "text": "Sends payroll and headcount costs into the ERP finance module.",
        "href": "/products/hrms"
      },
      {
        "name": "Workflow Automation Platform",
        "text": "Automates the approvals and handoffs around ERP, such as purchase and expense approvals.",
        "href": "/products/workflow-automation-platform"
      },
      {
        "name": "AI Document Intelligence",
        "text": "Reads supplier invoices and delivery notes and posts the data into ERP automatically.",
        "href": "/products/ai-document-intelligence"
      }
    ]
  },
  "cta": {
    "title": "See ERP in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const lms: ServiceContent = {
  "slug": "lms",
  "h1": "LMS: The Learning Management System for Training You Can Track and Prove",
  "tagline": "Courses, assessments and certificates in one place.",
  "intro": "LMS is Webisdom's learning management system for companies, training providers and institutions that need to deliver courses, track completion and certify skills online. It brings content, assessments, learner tracking and reporting into one platform, with AI that personalises learning paths and answers learner questions. It's built for HR, learning and development, and training teams that still run training through slide decks, shared drives and attendance sheets.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Mobile-First"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "LMS Software That Replaces Attendance Sheets",
    "text": "Most training still lives in scattered decks, videos and spreadsheets. Nobody can say who finished which course, who passed, or whether the training changed anything on the job. This LMS software keeps courses, learners and results in one place. Assignments go out automatically, reminders chase overdue learners and certificates are issued on completion, so L&D teams spend their time improving training instead of tracking it."
  },
  "services": {
    "title": "LMS Platform Features",
    "intro": "Four capabilities cover the path from creating a course to certifying a skill.",
    "items": [
      {
        "title": "Course Builder",
        "text": "Creates courses from videos, documents, quizzes and live sessions, with no developer needed."
      },
      {
        "title": "Assessments and Certificates",
        "text": "Tests learners with quizzes and assignments, then issues certificates and renewal reminders automatically."
      },
      {
        "title": "AI Learning Paths",
        "text": "Recommends the next course based on role, skill gaps and past results, so each learner follows a path that's relevant to them."
      },
      {
        "title": "Tracking and Reports",
        "text": "Shows completion, scores and time spent by learner, team and course, with exports for audits."
      }
    ]
  },
  "process": {
    "title": "How Our LMS Works",
    "steps": [
      {
        "title": "1. Build",
        "text": "Upload existing material or create new courses, then group them into learning paths by role, team or programme. Content can be self-paced, live or a mix of both."
      },
      {
        "title": "2. Assign",
        "text": "Enrol learners one by one, by group, or automatically when someone joins a team or changes role. Deadlines, reminders and retake rules are set once."
      },
      {
        "title": "3. Measure",
        "text": "Learners study on mobile or desktop, and results flow into dashboards. Managers see who's falling behind, and L&D sees which courses work and which need revising."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From a Training Management System",
    "intro": "Compare results with your current completion rates, training costs and onboarding time. Typical results include:",
    "items": [
      "Higher course completion, helped by automatic reminders",
      "Shorter onboarding for new hires",
      "Less time spent on training admin",
      "Audit-ready proof of mandatory training",
      "A clear view of which courses improve assessment scores",
      "Lower cost per trained learner"
    ]
  },
  "industries": {
    "title": "Where Our LMS Solution Fits Best",
    "items": [
      {
        "title": "HR and Corporate L&D",
        "text": "HR teams use it for onboarding, compliance training and role-based upskilling across locations. Managers see team progress without chasing anyone, and new joiners follow a clear learning path from day one."
      },
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers use it for mandatory compliance training, product knowledge and certification renewals. Completion records are kept for audits, and refresher courses are assigned automatically before certificates expire.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Training Providers and Institutes",
        "text": "Coaching centres, bootcamps and training companies use it to sell and deliver courses to external learners. They can manage batches, collect fees, issue certificates and report on learner progress, all in one platform.",
        "linkText": "Explore AI for Education",
        "href": "/industry/education"
      }
    ]
  },
  "faq": {
    "title": "LMS FAQs",
    "items": [
      {
        "q": "What is LMS and what does it do?",
        "a": "An LMS, or learning management system, is software for delivering, tracking and reporting on training. Webisdom's LMS platform hosts courses, runs assessments, issues certificates and shows completion data by learner and team. It also uses AI to suggest learning paths and answer learner questions."
      },
      {
        "q": "What is the difference between an LMS and a training management system?",
        "a": "A training management system usually focuses on running training operations, such as scheduling instructor-led sessions, managing trainers and handling registrations and budgets. An LMS focuses on delivering learning content and tracking results. Webisdom's LMS covers the core of both. It delivers online courses and assessments, and it also manages live sessions, batches, enrolments and fees."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to your HRMS, single sign-on, video-conferencing tools, payment gateways and content libraries through APIs and connectors. Existing courses and learner records can be moved across, so your current training material isn't wasted."
      },
      {
        "q": "Who is it built for?",
        "a": "HR, L&D, compliance and training teams in companies, and institutes that sell courses online. It suits you if training runs on spreadsheets and shared folders, or if you need to prove completion for audits or customers. If you're comparing LMS solutions, we start with a demo built around your own courses and learners."
      },
      {
        "q": "How is it different from AI Knowledge Base and Custom AI Products?",
        "a": "LMS is for structured training with assignments, assessments and certificates. AI Knowledge Base answers everyday questions from your documents, without a course. Custom AI Products are for needs that no packaged product covers. Many teams use LMS and AI Knowledge Base together."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "HRMS",
        "text": "Assigns training automatically when someone joins, changes role or needs a renewal.",
        "href": "/products/hrms"
      },
      {
        "name": "AI Knowledge Base",
        "text": "Gives learners quick answers from company documents between courses.",
        "href": "/products/ai-knowledge-base"
      },
      {
        "name": "AI Chat Platform",
        "text": "Lets learners ask course questions and get reminders on chat and WhatsApp.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "Workflow Automation Platform",
        "text": "Automates enrolment, approvals and certification handoffs across systems.",
        "href": "/products/workflow-automation-platform"
      }
    ]
  },
  "cta": {
    "title": "See LMS in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Demo"
  }
};

const customerSupport: ServiceContent = {
  "slug": "customer-support-platform",
  "h1": "Customer Service Software That Resolves More Tickets With the Team You Have",
  "tagline": "Every channel, every ticket, one shared inbox.",
  "intro": "Customer Support Platform is Webisdom's customer service software that brings email, chat, WhatsApp, calls and social messages into one shared inbox, then uses AI to sort, prioritise and help resolve every ticket. It's built for support and customer experience teams handling growing request volumes with scattered inboxes, no clear ownership and no view of response times. Customers get faster answers, and managers see exactly where tickets stall.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Omnichannel"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "A Customer Service Platform Where No Ticket Gets Lost",
    "text": "When support runs through shared mailboxes, WhatsApp groups and spreadsheets, requests get duplicated, dropped or answered twice. Agents search for context while customers wait, and managers only hear about missed deadlines after a complaint. This customer service platform turns every message into a ticket with an owner, a deadline and the full customer history in view, so nothing slips through."
  },
  "services": {
    "title": "Customer Service Software Features",
    "intro": "Four capabilities cover the path from the first message to a closed ticket.",
    "items": [
      {
        "title": "Unified Inbox",
        "text": "Collects email, chat, WhatsApp, calls and social messages in one queue, so no channel gets missed."
      },
      {
        "title": "AI Triage and Routing",
        "text": "Reads each request, tags its topic and urgency, and routes it to the right agent or team."
      },
      {
        "title": "Agent Assist",
        "text": "Suggests replies and relevant articles from your knowledge base, so agents answer faster and more consistently."
      },
      {
        "title": "SLA and Performance Tracking",
        "text": "Tracks response and resolution deadlines, and sends alerts before a ticket breaches its target."
      }
    ]
  },
  "process": {
    "title": "How Customer Support Automation Works",
    "steps": [
      {
        "title": "1. Capture",
        "text": "Every incoming message becomes a ticket linked to the customer's profile, past orders and previous conversations. Duplicates are merged automatically."
      },
      {
        "title": "2. Route and Resolve",
        "text": "AI sorts tickets by topic and urgency and assigns them by skill, language or workload. Routine requests, such as order status or password resets, are resolved automatically, and complex ones go to agents with suggested replies."
      },
      {
        "title": "3. Review",
        "text": "Dashboards show volumes, response times, resolution rates and customer satisfaction scores. Recurring issues are flagged, so you can fix the cause and not just the tickets."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From Better Customer Support Software",
    "intro": "Compare results with your current first-response time, resolution time and tickets per agent. Typical results include:",
    "items": [
      "Shorter first-response and resolution times",
      "Routine tickets resolved through automation",
      "Fewer tickets lost between channels",
      "More tickets handled per agent each day",
      "Fewer SLA breaches, thanks to early alerts",
      "A clear view of which issues drive the most tickets"
    ]
  },
  "industries": {
    "title": "Where Customer Support Platform Fits Best",
    "items": [
      {
        "title": "Retail and E-commerce",
        "text": "Retail and e-commerce teams handle order tracking, returns, refunds and delivery complaints across email, chat and marketplaces. Order data sits beside each ticket, and automation absorbs peak-season spikes instead of extra hires.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      },
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers manage service requests, complaints and disputes with strict response deadlines. Every ticket carries a timestamped history for audits, and sensitive cases go only to authorised agents.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Healthcare",
        "text": "Hospitals, clinics and diagnostics providers handle appointment changes, billing queries, report requests and feedback across channels. Requests reach the right department quickly, and access controls protect patient information.",
        "linkText": "Explore AI for Healthcare",
        "href": "/industry/healthcare"
      }
    ]
  },
  "faq": {
    "title": "Customer Service Software FAQs",
    "items": [
      {
        "q": "What is Customer Support Platform and what does it do?",
        "a": "Customer Support Platform is customer support software that turns messages from every channel into tracked tickets, routes them with AI and helps agents resolve them faster. It combines a shared inbox, customer history, SLA tracking and reporting, so teams can manage requests in one place."
      },
      {
        "q": "What is customer service management software?",
        "a": "Customer service management software helps a business receive, organise, track and resolve customer requests across channels. It usually includes a shared inbox or ticketing system, routing rules, service-level tracking and reporting. Customer Support Platform covers all four and adds AI for triage, agent assist and automation."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to your CRM, e-commerce platform, ERP, telephony, WhatsApp and email through APIs, webhooks and ready-made connectors. Ticket screens can show order, account or policy details from those systems, so agents don't have to switch tabs to find them."
      },
      {
        "q": "Who is it built for?",
        "a": "Support, customer experience and operations teams that handle high or growing request volumes across several channels. It suits you if tickets get lost, response times are hard to measure, or you want customer support automation that still leaves complex cases to people."
      },
      {
        "q": "How is it different from AI Chat Platform and AI Voice Agent?",
        "a": "AI Chat Platform and AI Voice Agent handle the conversation itself, on chat and on calls. Customer Support Platform is the system behind them: it tracks tickets, assigns owners, enforces deadlines and reports results. Most teams use them together, with bots resolving simple requests and passing the rest here."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "AI Chat Platform",
        "text": "Answers routine questions on your website and WhatsApp, and hands complex chats here with full context.",
        "href": "/products/ai-chat-platform"
      },
      {
        "name": "AI Voice Agent",
        "text": "Handles routine calls and creates tickets for anything that needs a person.",
        "href": "/products/ai-voice-agent"
      },
      {
        "name": "AI Knowledge Base",
        "text": "Gives agents and customers cited answers from your approved content.",
        "href": "/products/ai-knowledge-base"
      },
      {
        "name": "AI CRM",
        "text": "Shares customer history, so support and sales see the same record.",
        "href": "/products/ai-crm"
      }
    ]
  },
  "cta": {
    "title": "See Customer Support Platform in Action",
    "text": "We'll show you how our customer service software fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const biDashboard: ServiceContent = {
  "slug": "business-intelligence-dashboard",
  "h1": "Business Intelligence Dashboard That Turns Scattered Data Into Live Decisions",
  "tagline": "See every number that matters, live, in one place.",
  "intro": "Business Intelligence Dashboard is Webisdom's business intelligence software that pulls data from your ERP, CRM, spreadsheets and marketing tools into live dashboards your team can read without writing a query. It's built for business heads and finance, sales and operations teams that spend days each month building reports by hand and still argue over whose numbers are right. Everyone works from one set of figures, and AI flags changes and their likely causes without anyone having to ask.",
  "badge": [
    "AI-Powered",
    "Enterprise-Ready",
    "Real-Time"
  ],
  "primaryCta": "Request a Demo",
  "secondaryCta": "Talk to Sales",
  "approach": {
    "title": "A BI Dashboard That Replaces Manual Reporting",
    "text": "Most monthly reports are put together by exporting files from several systems and stitching them into a spreadsheet. By the time they reach leadership, the numbers are weeks old, and two departments often show two different totals for the same metric. This BI dashboard removes that manual step. Data flows in automatically, definitions are agreed once, and every chart updates as the business moves."
  },
  "services": {
    "title": "Business Intelligence Software Features",
    "intro": "Four capabilities turn scattered data into a data analytics dashboard people use every day.",
    "items": [
      {
        "title": "Unified Data Connections",
        "text": "Pulls data from your ERP, CRM, HRMS, databases and spreadsheets, so nobody has to export files by hand."
      },
      {
        "title": "Live Dashboards",
        "text": "Shows sales, stock, cash and campaign performance as they change, rather than as of last month's close."
      },
      {
        "title": "AI Insights and Alerts",
        "text": "Spots unusual movements, explains the likely drivers and alerts the right owner before a problem grows."
      },
      {
        "title": "Ask in Plain Language",
        "text": "Lets managers type a question, such as \"sales by region last quarter\", and get a chart without waiting for an analyst."
      }
    ]
  },
  "process": {
    "title": "How Our Business Intelligence Dashboard Works",
    "steps": [
      {
        "title": "1. Connect",
        "text": "We link your systems and set up automatic refresh. Data is cleaned and matched, so each customer or product appears once instead of under three different names."
      },
      {
        "title": "2. Model",
        "text": "Together we define your key metrics, such as revenue, margin, churn and cost per lead, so every team reads the same number. Access rules decide who sees which data."
      },
      {
        "title": "3. Monitor",
        "text": "Dashboards go live for each role, from board summaries to team-level detail. Scheduled reports reach inboxes automatically, and alerts fire when a metric crosses a threshold."
      }
    ]
  },
  "outcomes": {
    "title": "Measurable Results From a Data Analytics Dashboard",
    "intro": "Compare results with your current reporting time, report accuracy and how quickly decisions get made. Typical results include:",
    "items": [
      "Less time spent preparing monthly reports",
      "No more arguments over conflicting numbers",
      "Problems spotted days sooner, not weeks",
      "Answers for managers without waiting for analysts",
      "A clear view of which products, channels and regions earn the most",
      "One trusted source in place of scattered spreadsheets"
    ]
  },
  "industries": {
    "title": "Where Business Intelligence Dashboard Fits Best",
    "items": [
      {
        "title": "Retail and FMCG",
        "text": "Retail and FMCG leaders track sales, stock and promotions by store, region and channel on one screen. Fast-moving lines, slow stock and campaign returns become visible early enough to act on.",
        "linkText": "Explore AI for Retail",
        "href": "/industry/retail"
      },
      {
        "title": "BFSI",
        "text": "Banks, NBFCs and insurers monitor lead-to-disbursement funnels, collections, claims turnaround and branch performance. Role-based access keeps sensitive data restricted, and every figure traces back to its source for audits.",
        "linkText": "Explore AI for BFSI",
        "href": "/industry/bfsi"
      },
      {
        "title": "Sales and Marketing Leaders",
        "text": "Sales and marketing heads connect campaign spend to leads, pipeline and closed revenue. They can see which channels bring paying customers, not just clicks, and shift budget while a campaign is still running."
      }
    ]
  },
  "faq": {
    "title": "BI Dashboard FAQs",
    "items": [
      {
        "q": "What is Business Intelligence Dashboard and what does it do?",
        "a": "It's a BI dashboard that connects your business systems and turns their data into live charts, scorecards and alerts. Unlike a static report, it updates automatically and lets users filter and drill down. AI adds alerts and plain-language answers for people who aren't analysts."
      },
      {
        "q": "What are business intelligence tools?",
        "a": "Business intelligence tools collect data from different business systems, organise it and present it as reports, dashboards and analysis that people can act on. They range from standalone charting apps to full platforms that also handle data connections, metric definitions and access control. Business Intelligence Dashboard covers that full path and adds AI alerts and plain-language questions."
      },
      {
        "q": "How does it integrate with our existing systems?",
        "a": "It connects to ERPs, CRMs, HR systems, accounting tools, ad platforms and spreadsheets through APIs, database connectors and file uploads. Your source systems stay as they are. The dashboard reads from them and refreshes on a schedule you set."
      },
      {
        "q": "Who is it built for?",
        "a": "Leadership, finance, sales, marketing and operations teams that rely on reports from several systems. It suits you if reporting is slow or manual, or if different teams quote different figures. If you're comparing business intelligence tools, we recommend a demo using a sample of your own data, because the right fit depends on your sources and the questions you ask most."
      },
      {
        "q": "How is it different from ERP and Custom AI Products?",
        "a": "ERP records and runs your daily transactions. Business Intelligence Dashboard reads data from ERP and other systems and shows what it means, without changing the source. Custom AI Products are built from scratch for needs that no packaged product covers, such as specialised forecasting models. Many teams start with the dashboard and add custom models later."
      }
    ]
  },
  "related": {
    "title": "Related Products",
    "items": [
      {
        "name": "ERP",
        "text": "Provides the finance, inventory and order data that feeds your dashboards.",
        "href": "/products/erp"
      },
      {
        "name": "AI CRM",
        "text": "Adds pipeline, lead and customer data for sales and marketing views.",
        "href": "/products/ai-crm"
      },
      {
        "name": "HRMS",
        "text": "Supplies headcount, attrition and payroll costs for people dashboards.",
        "href": "/products/hrms"
      },
      {
        "name": "Workflow Automation Platform",
        "text": "Turns a dashboard alert into an action, such as an approval or a task.",
        "href": "/products/workflow-automation-platform"
      }
    ]
  },
  "cta": {
    "title": "See Business Intelligence Dashboard in Action",
    "text": "We'll show you how it fits into the way your team already works.",
    "button": "Request a Quote"
  }
};

const customAiProducts: ServiceContent = {
  slug: "custom-ai-products",

  h1: "Custom AI Solutions Built Around Your Process",
  tagline: "From a clear business problem to a working system in production.",
  intro:
    "Custom AI Products is Webisdom's custom AI development service for businesses whose needs a packaged tool can't meet. We design, build and deploy custom AI solutions such as prediction models, document and language systems, agents and automations, and connect them to your data and software. It's built for operations, technology and product leaders who have a clear business problem and want a working system in production, not a demo.",
  badge: ["AI-Powered", "Built to Spec", "Production-Ready"],
  primaryCta: "Request a Demo",
  secondaryCta: "Talk to Sales",

  approach: {
    title: "Custom AI Software for Work That Off-the-Shelf Tools Can't Handle",
    text: "Off-the-shelf software works until your workflow, data or rules are different from everyone else's. Then teams build workarounds, export to spreadsheets and pay for features they never use. Custom AI software starts from your process instead. We build what it needs, connect it to the systems you already run, and leave out what you don't need.",
  },

  services: {
    title: "Our Custom AI Development Capabilities",
    intro:
      "Four capabilities cover the path from business problem to running system.",
    items: [
      {
        title: "AI Use-Case Scoping",
        text: "Turns a vague AI idea into a clear, costed brief with success measures before any code is written.",
      },
      {
        title: "Model and Agent Development",
        text: "Builds prediction models, language systems and AI agents trained on your own data and rules.",
      },
      {
        title: "System Integration",
        text: "Connects the AI to your ERP, CRM, databases and apps, so results appear where your team already works.",
      },
      {
        title: "Monitoring and Support",
        text: "Tracks accuracy and cost in production, and retrains the system as your data and business change.",
      },
    ],
  },

  process: {
    title: "How We Build Custom AI Solutions",
    steps: [
      {
        title: "1. Scope",
        text: "We map the problem, the data you have, the systems involved and what success looks like. The result is a short plan with the scope, a timeline and a measurable target.",
      },
      {
        title: "2. Prototype",
        text: "We build a working proof of concept on a sample of your data. You see real results and decide whether to continue before committing to a full build.",
      },
      {
        title: "3. Deploy and Support",
        text: "We harden the solution for production, integrate it with your systems and train your team. After launch, we monitor performance and improve the system based on real usage.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Custom AI Software",
    intro:
      "We agree the target metric at the scoping stage and measure the system against it. Typical results include:",
    items: [
      "Repetitive, rules-heavy tasks automated from start to finish",
      "More accurate forecasts and decisions based on your own data",
      "Less manual effort in a defined workflow",
      "Software that fits your process",
      "Sensitive data kept inside your agreed environment",
      "A working prototype before full spend",
    ],
  },

  industries: {
    title: "Where Custom AI Products Fit Best",
    items: [
      {
        title: "BFSI",
        text: "Banks, NBFCs and insurers use custom models for credit and fraud scoring, claims triage, collections prioritisation and document review against internal policy. Each model is built on the institution's own data, with audit trails and access controls from the start.",
        linkText: "Explore AI for BFSI",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "Hospitals and health-service providers use custom AI to triage referrals, check coding and billing, forecast appointment demand and summarise long records for staff. Solutions are designed around data privacy rules and keep a clinician or administrator in charge of the final decision.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Manufacturing and Logistics",
        text: "Manufacturers and logistics firms use custom AI for demand and inventory forecasting, predictive maintenance, route and load planning, and quality inspection from images. Models learn from your plant, fleet or warehouse data rather than generic benchmarks.",
        linkText: "Explore AI for Manufacturing",
        href: "/industries",
      },
    ],
  },

  faq: {
    title: "Custom AI Solutions FAQs",
    items: [
      {
        q: "What is Custom AI Products and what does it do?",
        a: "Custom AI Products is Webisdom's custom AI development service. We build AI software to your specifications, such as a forecasting model, a document-reading system, a chatbot or agent, or an automated workflow, and integrate it into your operations. You get a working system, plus the support to keep it accurate.",
      },
      {
        q: "What should I look for in a custom AI development company?",
        a: "Look for a partner that scopes the problem and tests it on your own data before asking for a full budget, connects to the systems you already run, and stays on to monitor and retrain the model after launch. That's how we work. We start with a short scoping call to check whether a custom build is the right choice for your problem and budget.",
      },
      {
        q: "How does it integrate with our existing systems?",
        a: "We connect custom AI to your ERP, CRM, databases, document stores and internal apps through APIs and secure connectors. The AI works inside your current tools, so staff don't have to learn a separate system, and your existing software stays in place.",
      },
      {
        q: "Who is it built for?",
        a: "Operations, technology, data and product leaders who have a specific problem that a packaged product can't solve, or who want AI as part of their own product.",
      },
      {
        q: "How is it different from your ready-made AI products?",
        a: "Our packaged products, such as AI CRM, AI Chat Platform and AI Document Intelligence, are ready to deploy and configured to your setup, so they go live faster and cost less. Custom AI Products are built from scratch for needs that no packaged product covers. Many clients begin with a ready-made product and add custom modules where they need them.",
      },
    ],
  },

  related: {
    title: "Related Products",
    items: [
      {
        name: "AI Document Intelligence",
        text: "A ready-to-deploy option if you need to read and extract data from documents.",
        href: "/products/ai-document-intelligence",
      },
      {
        name: "AI Chat Platform",
        text: "A faster route if you want a customer-facing chatbot built on your own content.",
        href: "/products/ai-chat-platform",
      },
      {
        name: "Workflow Automation Platform",
        text: "A packaged option for approvals and process automation to consider before a custom build.",
        href: "/products/workflow-automation-platform",
      },
      {
        name: "Business Intelligence Dashboard",
        text: "Shows your data and the results of your custom models in one place.",
        href: "/products/business-intelligence-dashboard",
      },
    ],
  },

  cta: {
    title: "Ready to Scope Your Custom AI Solution?",
    text: "Tell us about the problem you want to solve. We'll show you how a custom build would fit into the way your team already works.",
    button: "Request a Quote",
  },
};

const productContent: Record<string, ServiceContent> = {
  "ai-document-intelligence": aiDocumentIntelligence,
  "ai-crm": aiCrm,
  "ai-voice-agent": aiVoiceAgent,
  "ai-chat-platform": aiChatPlatform,
  "ai-knowledge-base": aiKnowledgeBase,
  "ocr-platform": ocrPlatform,
  "workflow-automation-platform": workflowAutomation,
  "hrms": hrms,
  "erp": erp,
  "lms": lms,
  "customer-support-platform": customerSupport,
  "business-intelligence-dashboard": biDashboard,
  "custom-ai-products": customAiProducts,
};

export default productContent;
