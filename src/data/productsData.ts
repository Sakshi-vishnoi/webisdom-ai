export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductData {
  slug: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  features: ProductFeature[];
  benefits: string[];
  useCases: string[];
}

const productsData: ProductData[] = [
  {
    slug: "ai-document-intelligence",
    number: "01",
    category: "AI & Document Intelligence",
    title: "AI Document Intelligence",
    tagline: "Turn documents into intelligent, actionable data.",
    description:
      "Extract, understand, classify and process information from complex business documents using intelligent AI-powered document processing.",
    features: [
      {
        title: "Intelligent Document Processing",
        description:
          "Process large volumes of structured and unstructured documents automatically.",
      },
      {
        title: "Data Extraction",
        description:
          "Extract relevant information from invoices, forms, contracts and business documents.",
      },
      {
        title: "Document Classification",
        description:
          "Automatically identify and categorize documents based on their content.",
      },
      {
        title: "AI Validation",
        description:
          "Validate extracted information and identify inconsistencies or missing data.",
      },
    ],
    benefits: [
      "Reduce manual document processing",
      "Improve data accuracy",
      "Accelerate document workflows",
      "Reduce operational costs",
      "Process documents at scale",
      "Turn unstructured data into usable information",
    ],
    useCases: [
      "Invoice processing",
      "Contract processing",
      "KYC document processing",
      "Insurance documents",
      "Financial documents",
      "Business forms",
    ],
  },

  {
    slug: "ai-crm",
    number: "02",
    category: "Customer Intelligence",
    title: "AI CRM",
    tagline: "Make every customer interaction more intelligent.",
    description:
      "An AI-powered CRM experience that helps teams understand customers, automate sales activities and make better relationship-driven decisions.",
    features: [
      {
        title: "AI Lead Intelligence",
        description:
          "Identify and prioritize leads using intelligent signals and customer data.",
      },
      {
        title: "Customer Insights",
        description:
          "Get a complete view of customer behavior, interactions and opportunities.",
      },
      {
        title: "Sales Automation",
        description:
          "Automate repetitive sales activities and improve team productivity.",
      },
      {
        title: "Smart Recommendations",
        description:
          "Help sales teams identify the next best action for every customer.",
      },
    ],
    benefits: [
      "Improve sales productivity",
      "Understand customers better",
      "Automate repetitive CRM tasks",
      "Improve lead conversion",
      "Create personalized customer experiences",
      "Give teams actionable intelligence",
    ],
    useCases: [
      "Lead management",
      "Sales automation",
      "Customer relationship management",
      "Account intelligence",
      "Pipeline management",
      "Customer retention",
    ],
  },

  {
    slug: "ai-voice-agent",
    number: "03",
    category: "Conversational AI",
    title: "AI Voice Agent",
    tagline: "Intelligent conversations, available around the clock.",
    description:
      "AI-powered voice agents that understand natural conversations, respond intelligently and automate customer interactions across voice channels.",
    features: [
      {
        title: "Natural Conversations",
        description:
          "Enable customers to communicate naturally through AI-powered voice interactions.",
      },
      {
        title: "Real-Time Responses",
        description:
          "Process customer requests and respond instantly during conversations.",
      },
      {
        title: "Call Automation",
        description:
          "Automate inbound and outbound calls for common customer and business workflows.",
      },
      {
        title: "Conversation Intelligence",
        description:
          "Analyze conversations to uncover insights, trends and opportunities.",
      },
    ],
    benefits: [
      "Provide 24/7 customer assistance",
      "Reduce call center workload",
      "Improve response times",
      "Automate repetitive calls",
      "Scale customer conversations",
      "Improve customer satisfaction",
    ],
    useCases: [
      "Customer support",
      "Appointment scheduling",
      "Lead qualification",
      "Outbound campaigns",
      "Order status",
      "Voice-based assistance",
    ],
  },

  {
    slug: "ai-chat-platform",
    number: "04",
    category: "Conversational AI",
    title: "AI Chat Platform",
    tagline: "Build intelligent conversations across every digital channel.",
    description:
      "A flexible AI chat platform for creating intelligent assistants that understand customer questions, business information and workflows.",
    features: [
      {
        title: "AI Assistants",
        description:
          "Create intelligent assistants designed around your business requirements.",
      },
      {
        title: "Multi-Channel Conversations",
        description:
          "Deliver conversational experiences across websites and digital channels.",
      },
      {
        title: "Knowledge Integration",
        description:
          "Connect assistants to business information and knowledge sources.",
      },
      {
        title: "Conversation Analytics",
        description:
          "Understand customer questions and conversation patterns.",
      },
    ],
    benefits: [
      "Improve customer engagement",
      "Provide instant responses",
      "Reduce support workload",
      "Deliver consistent information",
      "Scale customer conversations",
      "Create personalized interactions",
    ],
    useCases: [
      "Website assistants",
      "Customer support",
      "Lead generation",
      "Product discovery",
      "Internal assistants",
      "FAQ automation",
    ],
  },

  {
    slug: "ai-knowledge-base",
    number: "05",
    category: "Knowledge Intelligence",
    title: "AI Knowledge Base",
    tagline: "Make your organization's knowledge instantly accessible.",
    description:
      "Transform scattered business information into an intelligent knowledge layer that helps employees and customers find answers faster.",
    features: [
      {
        title: "Knowledge Discovery",
        description:
          "Find relevant information across large collections of business content.",
      },
      {
        title: "AI Search",
        description:
          "Use natural language to find answers instead of navigating complex folders.",
      },
      {
        title: "Knowledge Organization",
        description:
          "Structure organizational information into an intelligent searchable system.",
      },
      {
        title: "AI Answers",
        description:
          "Generate contextual answers from approved business knowledge.",
      },
    ],
    benefits: [
      "Reduce time spent searching for information",
      "Improve employee productivity",
      "Centralize organizational knowledge",
      "Improve information accessibility",
      "Reduce repetitive questions",
      "Enable faster decision-making",
    ],
    useCases: [
      "Employee knowledge",
      "Internal documentation",
      "Customer knowledge",
      "Product information",
      "Policy management",
      "Enterprise search",
    ],
  },

  {
    slug: "ocr-platform",
    number: "06",
    category: "Document AI",
    title: "OCR Platform",
    tagline: "Convert documents and images into usable digital information.",
    description:
      "An intelligent OCR platform designed to extract text and structured information from documents, images and scanned content.",
    features: [
      {
        title: "Text Recognition",
        description:
          "Extract text from scanned documents and images.",
      },
      {
        title: "Structured Extraction",
        description:
          "Identify fields, tables and important document information.",
      },
      {
        title: "Batch Processing",
        description:
          "Process large volumes of documents efficiently.",
      },
      {
        title: "AI-Powered Accuracy",
        description:
          "Use intelligent processing to improve extraction quality.",
      },
    ],
    benefits: [
      "Digitize paper-based information",
      "Reduce manual data entry",
      "Improve extraction speed",
      "Process documents at scale",
      "Create searchable information",
      "Improve operational efficiency",
    ],
    useCases: [
      "Scanned documents",
      "Invoices",
      "Forms",
      "Identity documents",
      "Receipts",
      "Business records",
    ],
  },

  {
    slug: "workflow-automation-platform",
    number: "07",
    category: "Automation",
    title: "Workflow Automation Platform",
    tagline: "Connect processes, systems and teams through intelligent automation.",
    description:
      "Design and automate business workflows to eliminate repetitive work, improve process visibility and accelerate operations.",
    features: [
      {
        title: "Workflow Builder",
        description:
          "Design workflows around your organization's business processes.",
      },
      {
        title: "Process Automation",
        description:
          "Automate repetitive tasks and multi-step business processes.",
      },
      {
        title: "System Integration",
        description:
          "Connect applications and services across your technology environment.",
      },
      {
        title: "Workflow Monitoring",
        description:
          "Monitor processes and identify bottlenecks or failures.",
      },
    ],
    benefits: [
      "Reduce repetitive work",
      "Improve operational efficiency",
      "Reduce process errors",
      "Connect business systems",
      "Improve process visibility",
      "Scale operations",
    ],
    useCases: [
      "Approval workflows",
      "Employee onboarding",
      "Finance operations",
      "Customer workflows",
      "Document workflows",
      "Business process automation",
    ],
  },

  {
    slug: "hrms",
    number: "08",
    category: "Enterprise Platforms",
    title: "HRMS",
    tagline: "A smarter digital foundation for modern HR teams.",
    description:
      "A centralized human resource management platform designed to simplify employee management, HR operations and workforce processes.",
    features: [
      {
        title: "Employee Management",
        description:
          "Manage employee profiles, information and organizational structures.",
      },
      {
        title: "Attendance & Leave",
        description:
          "Simplify attendance tracking and leave management.",
      },
      {
        title: "Performance Management",
        description:
          "Manage goals, reviews and employee performance processes.",
      },
      {
        title: "HR Analytics",
        description:
          "Understand workforce trends through centralized analytics.",
      },
    ],
    benefits: [
      "Centralize HR operations",
      "Reduce administrative work",
      "Improve employee visibility",
      "Simplify HR workflows",
      "Improve workforce management",
      "Make HR decisions using data",
    ],
    useCases: [
      "Employee management",
      "Attendance",
      "Leave management",
      "Performance reviews",
      "HR analytics",
      "Workforce operations",
    ],
  },

  {
    slug: "erp",
    number: "09",
    category: "Enterprise Platforms",
    title: "ERP",
    tagline: "Connect your business operations through one intelligent platform.",
    description:
      "A centralized enterprise platform designed to bring business functions, operational data and workflows together.",
    features: [
      {
        title: "Business Operations",
        description:
          "Centralize core business processes across departments.",
      },
      {
        title: "Financial Management",
        description:
          "Manage financial workflows and business information.",
      },
      {
        title: "Inventory Management",
        description:
          "Track products, inventory and operational movement.",
      },
      {
        title: "Business Reporting",
        description:
          "Create centralized reports for better organizational visibility.",
      },
    ],
    benefits: [
      "Centralize business operations",
      "Improve cross-team visibility",
      "Reduce data silos",
      "Improve operational efficiency",
      "Make faster decisions",
      "Create a unified business platform",
    ],
    useCases: [
      "Finance",
      "Inventory",
      "Procurement",
      "Operations",
      "Business reporting",
      "Enterprise management",
    ],
  },

  {
    slug: "lms",
    number: "10",
    category: "Learning Platforms",
    title: "LMS",
    tagline: "Create engaging digital learning experiences at scale.",
    description:
      "A modern learning management platform for delivering courses, managing learners and tracking learning outcomes.",
    features: [
      {
        title: "Course Management",
        description:
          "Create, organize and manage digital learning content.",
      },
      {
        title: "Learner Management",
        description:
          "Manage learners, groups and learning journeys.",
      },
      {
        title: "Assessments",
        description:
          "Create assessments and evaluate learner progress.",
      },
      {
        title: "Learning Analytics",
        description:
          "Track participation, performance and learning outcomes.",
      },
    ],
    benefits: [
      "Centralize learning content",
      "Improve learner engagement",
      "Track learning performance",
      "Scale digital education",
      "Simplify course management",
      "Create measurable learning outcomes",
    ],
    useCases: [
      "Corporate training",
      "Educational institutions",
      "Employee learning",
      "Online courses",
      "Certifications",
      "Skill development",
    ],
  },

  {
    slug: "customer-support-platform",
    number: "11",
    category: "Customer Experience",
    title: "Customer Support Platform",
    tagline: "Deliver faster, smarter and more connected customer support.",
    description:
      "A centralized customer support platform that helps teams manage conversations, tickets and customer requests efficiently.",
    features: [
      {
        title: "Ticket Management",
        description:
          "Organize and manage customer support requests from one platform.",
      },
      {
        title: "Omnichannel Support",
        description:
          "Bring customer interactions together across multiple channels.",
      },
      {
        title: "AI Assistance",
        description:
          "Help support teams respond faster with intelligent assistance.",
      },
      {
        title: "Support Analytics",
        description:
          "Measure support performance and identify improvement opportunities.",
      },
    ],
    benefits: [
      "Improve support response times",
      "Centralize customer conversations",
      "Increase agent productivity",
      "Improve customer satisfaction",
      "Reduce support workload",
      "Gain visibility into support operations",
    ],
    useCases: [
      "Customer service",
      "Technical support",
      "Ticket management",
      "Helpdesk operations",
      "Customer communication",
      "Support analytics",
    ],
  },

  {
    slug: "business-intelligence-dashboard",
    number: "12",
    category: "Data & Analytics",
    title: "Business Intelligence Dashboard",
    tagline: "See what your business data is telling you.",
    description:
      "Interactive business intelligence dashboards that transform complex business data into clear, actionable insights.",
    features: [
      {
        title: "Real-Time Dashboards",
        description:
          "Monitor important business metrics through centralized dashboards.",
      },
      {
        title: "Interactive Analytics",
        description:
          "Explore data and identify trends through interactive visualizations.",
      },
      {
        title: "KPI Monitoring",
        description:
          "Track the metrics that matter most to your business.",
      },
      {
        title: "Automated Reporting",
        description:
          "Reduce manual reporting through automated business intelligence.",
      },
    ],
    benefits: [
      "Improve business visibility",
      "Make data-driven decisions",
      "Monitor KPIs effectively",
      "Identify trends faster",
      "Reduce manual reporting",
      "Create a data-driven culture",
    ],
    useCases: [
      "Executive dashboards",
      "Sales analytics",
      "Marketing analytics",
      "Financial reporting",
      "Operations analytics",
      "Performance monitoring",
    ],
  },

  {
    slug: "custom-ai-products",
    number: "13",
    category: "Custom AI",
    title: "Custom AI Products",
    tagline: "Turn your unique AI idea into a scalable digital product.",
    description:
      "Build custom AI-powered products around your unique business requirements, workflows, customers and growth opportunities.",
    features: [
      {
        title: "AI Product Strategy",
        description:
          "Translate your business idea into a practical AI product roadmap.",
      },
      {
        title: "Custom AI Development",
        description:
          "Design and develop AI-powered products around your requirements.",
      },
      {
        title: "AI Integration",
        description:
          "Connect AI capabilities with your existing applications and systems.",
      },
      {
        title: "Product Scaling",
        description:
          "Build scalable foundations that support future product growth.",
      },
    ],
    benefits: [
      "Build solutions around your exact requirements",
      "Create differentiated digital products",
      "Integrate AI into existing systems",
      "Accelerate product development",
      "Create new business opportunities",
      "Build scalable AI capabilities",
    ],
    useCases: [
      "AI SaaS products",
      "Enterprise AI applications",
      "AI assistants",
      "Intelligent workflows",
      "Industry-specific AI",
      "Custom business platforms",
    ],
  },
];

export default productsData;