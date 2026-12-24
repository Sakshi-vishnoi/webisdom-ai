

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

const productContent: Record<string, ServiceContent> = {
  "ai-document-intelligence": aiDocumentIntelligence,
};

export default productContent;
