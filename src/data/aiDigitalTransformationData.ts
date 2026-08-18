import {
  BrainCircuit,
  Building2,
  Workflow,
  MonitorSmartphone,
  Factory,
  ShieldCheck,
  LockKeyhole,
  RefreshCw,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface AIDigitalTransformationFeature {
  title: string;
  description: string;
}

export interface AIDigitalTransformationData {
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: AIDigitalTransformationFeature[];
  benefits: string[];
  useCases: string[];
}

const aiDigitalTransformationData: AIDigitalTransformationData[] = [
  {
    slug: "ai-strategy",
    number: "01",
    title: "AI Strategy",
    category: "AI Transformation",
    tagline: "Turn AI ambition into a practical business strategy.",
    description:
      "Develop a clear AI strategy aligned with your business objectives, technology landscape, operational priorities, and long-term growth plans.",
    icon: BrainCircuit,

    features: [
      {
        title: "AI Opportunity Assessment",
        description:
          "Identify high-value opportunities where AI can improve efficiency, customer experiences, and business outcomes.",
      },
      {
        title: "AI Roadmap",
        description:
          "Create a practical roadmap that prioritizes AI initiatives based on business value, feasibility, and organizational readiness.",
      },
      {
        title: "AI Operating Model",
        description:
          "Define the people, processes, technologies, and governance required to scale AI across the organization.",
      },
      {
        title: "AI Readiness",
        description:
          "Assess your organization's data, technology, talent, processes, and infrastructure readiness for AI adoption.",
      },
    ],

    benefits: [
      "Create a clear AI roadmap",
      "Identify high-value AI opportunities",
      "Align AI with business objectives",
      "Reduce transformation risks",
      "Prioritize AI investments",
      "Build a scalable AI foundation",
    ],

    useCases: [
      "Enterprise AI planning",
      "AI readiness assessment",
      "AI roadmap development",
      "AI opportunity discovery",
      "AI operating models",
      "AI investment planning",
    ],
  },

  {
    slug: "enterprise-ai",
    number: "02",
    title: "Enterprise AI",
    category: "AI Transformation",
    tagline: "Bring AI into the core of your enterprise.",
    description:
      "Design and implement enterprise AI capabilities that connect data, applications, workflows, employees, and customers.",
    icon: Building2,

    features: [
      {
        title: "Enterprise AI Architecture",
        description:
          "Design AI architectures that integrate models, applications, data, and enterprise systems.",
      },
      {
        title: "AI Application Development",
        description:
          "Build intelligent applications that solve real business problems across departments.",
      },
      {
        title: "AI Integration",
        description:
          "Connect AI capabilities with existing enterprise applications and technology ecosystems.",
      },
      {
        title: "AI Scaling",
        description:
          "Create foundations that allow successful AI initiatives to scale across the organization.",
      },
    ],

    benefits: [
      "Integrate AI across business functions",
      "Improve enterprise productivity",
      "Create intelligent applications",
      "Connect AI with existing systems",
      "Accelerate AI adoption",
      "Scale AI capabilities",
    ],

    useCases: [
      "Enterprise AI platforms",
      "AI-powered applications",
      "Intelligent enterprise systems",
      "AI assistants",
      "Enterprise knowledge systems",
      "AI-enabled operations",
    ],
  },

  {
    slug: "intelligent-automation",
    number: "03",
    title: "Intelligent Automation",
    category: "Automation",
    tagline: "Combine AI and automation to transform how work gets done.",
    description:
      "Automate repetitive and complex business processes by combining artificial intelligence, workflow automation, and enterprise systems.",
    icon: Workflow,

    features: [
      {
        title: "AI-Powered Workflows",
        description:
          "Use AI to understand information, make decisions, and trigger automated business processes.",
      },
      {
        title: "Process Automation",
        description:
          "Automate repetitive and rule-based activities across business operations.",
      },
      {
        title: "Intelligent Decisioning",
        description:
          "Use AI-powered intelligence to support faster and more consistent operational decisions.",
      },
      {
        title: "Automation Monitoring",
        description:
          "Track automated workflows and identify opportunities for continuous improvement.",
      },
    ],

    benefits: [
      "Reduce repetitive work",
      "Improve operational efficiency",
      "Reduce manual errors",
      "Accelerate business processes",
      "Improve employee productivity",
      "Scale automation across teams",
    ],

    useCases: [
      "Document automation",
      "Finance automation",
      "Customer workflows",
      "Employee processes",
      "Approval workflows",
      "Business operations",
    ],
  },

  {
    slug: "digital-workplace",
    number: "04",
    title: "Digital Workplace",
    category: "Workplace Transformation",
    tagline: "Create a smarter and more connected workplace.",
    description:
      "Transform employee experiences with intelligent digital tools, collaboration platforms, AI assistants, and connected workplace technologies.",
    icon: MonitorSmartphone,

    features: [
      {
        title: "AI Employee Assistants",
        description:
          "Provide employees with intelligent assistants that help them find information and complete everyday tasks.",
      },
      {
        title: "Digital Collaboration",
        description:
          "Improve collaboration through connected digital platforms and intelligent workflows.",
      },
      {
        title: "Knowledge Access",
        description:
          "Make organizational knowledge easier to discover and use through intelligent search and AI.",
      },
      {
        title: "Employee Experience",
        description:
          "Create digital experiences that help employees work more efficiently and effectively.",
      },
    ],

    benefits: [
      "Improve employee productivity",
      "Make information easier to access",
      "Reduce repetitive tasks",
      "Improve workplace collaboration",
      "Create better employee experiences",
      "Enable smarter ways of working",
    ],

    useCases: [
      "Employee AI assistants",
      "Enterprise search",
      "Digital collaboration",
      "Knowledge management",
      "Employee portals",
      "Workplace automation",
    ],
  },

  {
    slug: "smart-operations",
    number: "05",
    title: "Smart Operations",
    category: "Operational Intelligence",
    tagline: "Make operations more intelligent, connected, and adaptive.",
    description:
      "Use AI, data, automation, and connected systems to improve operational visibility, decision-making, and business performance.",
    icon: Factory,

    features: [
      {
        title: "Operational Intelligence",
        description:
          "Transform operational data into actionable intelligence for faster business decisions.",
      },
      {
        title: "Predictive Insights",
        description:
          "Identify patterns and potential issues before they impact business operations.",
      },
      {
        title: "Process Optimization",
        description:
          "Use data and AI to identify bottlenecks and continuously improve operational processes.",
      },
      {
        title: "Connected Operations",
        description:
          "Connect systems, teams, and data to create a unified operational environment.",
      },
    ],

    benefits: [
      "Improve operational visibility",
      "Identify problems earlier",
      "Optimize business processes",
      "Improve decision-making",
      "Reduce operational costs",
      "Create connected operations",
    ],

    useCases: [
      "Supply chain operations",
      "Manufacturing",
      "Business operations",
      "Predictive maintenance",
      "Operational analytics",
      "Process optimization",
    ],
  },

  {
    slug: "ai-governance",
    number: "06",
    title: "AI Governance",
    category: "Responsible AI",
    tagline: "Build AI systems that are responsible, transparent, and controlled.",
    description:
      "Establish governance frameworks that help organizations manage AI responsibly while maintaining transparency, accountability, and control.",
    icon: ShieldCheck,

    features: [
      {
        title: "AI Governance Framework",
        description:
          "Create policies, processes, and controls for responsible enterprise AI adoption.",
      },
      {
        title: "AI Risk Management",
        description:
          "Identify and manage risks associated with AI models, applications, data, and decisions.",
      },
      {
        title: "Model Governance",
        description:
          "Establish processes for managing AI models throughout their lifecycle.",
      },
      {
        title: "Responsible AI",
        description:
          "Promote transparency, accountability, fairness, and responsible use of AI.",
      },
    ],

    benefits: [
      "Improve AI accountability",
      "Reduce AI-related risks",
      "Create responsible AI practices",
      "Improve transparency",
      "Establish consistent AI controls",
      "Build trust in AI systems",
    ],

    useCases: [
      "Enterprise AI governance",
      "AI risk management",
      "Model governance",
      "Responsible AI",
      "AI policies",
      "AI compliance frameworks",
    ],
  },

  {
    slug: "ai-security",
    number: "07",
    title: "AI Security",
    category: "AI Security",
    tagline: "Protect AI systems, data, models, and intelligent applications.",
    description:
      "Build security capabilities that protect AI applications, enterprise data, models, integrations, and intelligent workflows.",
    icon: LockKeyhole,

    features: [
      {
        title: "AI Application Security",
        description:
          "Protect AI-powered applications against security threats and unauthorized access.",
      },
      {
        title: "Data Protection",
        description:
          "Secure sensitive information used by AI models, applications, and enterprise workflows.",
      },
      {
        title: "Model Security",
        description:
          "Protect AI models and their surrounding infrastructure from potential threats.",
      },
      {
        title: "AI Security Monitoring",
        description:
          "Monitor AI environments and identify suspicious activity, risks, and vulnerabilities.",
      },
    ],

    benefits: [
      "Protect sensitive AI data",
      "Improve AI application security",
      "Reduce security risks",
      "Protect enterprise models",
      "Improve security visibility",
      "Build secure AI foundations",
    ],

    useCases: [
      "AI application security",
      "Enterprise AI security",
      "Data protection",
      "Model security",
      "AI risk monitoring",
      "Secure AI platforms",
    ],
  },

  {
    slug: "modernization",
    number: "08",
    title: "Modernization",
    category: "Technology Modernization",
    tagline: "Modernize legacy technology for an intelligent digital future.",
    description:
      "Modernize legacy applications, infrastructure, processes, and technology platforms to create scalable foundations for AI and digital transformation.",
    icon: RefreshCw,

    features: [
      {
        title: "Legacy Modernization",
        description:
          "Transform legacy applications and systems into modern, scalable technology platforms.",
      },
      {
        title: "Cloud Modernization",
        description:
          "Modernize infrastructure and applications to take advantage of scalable cloud environments.",
      },
      {
        title: "Application Transformation",
        description:
          "Improve application architecture, performance, maintainability, and integration capabilities.",
      },
      {
        title: "Technology Roadmap",
        description:
          "Create a phased modernization roadmap aligned with business priorities and future requirements.",
      },
    ],

    benefits: [
      "Reduce legacy technology complexity",
      "Improve system performance",
      "Create scalable technology foundations",
      "Improve application agility",
      "Prepare systems for AI",
      "Reduce long-term technology risk",
    ],

    useCases: [
      "Legacy application modernization",
      "Cloud migration",
      "Application transformation",
      "Infrastructure modernization",
      "Technology upgrades",
      "Enterprise modernization",
    ],
  },
];

export default aiDigitalTransformationData;