export interface ConsultingFeature {
  title: string;
  description: string;
}

export interface ConsultingData {
  slug: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  features: ConsultingFeature[];
  benefits: string[];
  useCases: string[];
}

const consultingData: ConsultingData[] = [
  {
    slug: "digital-transformation",
    number: "01",
    category: "Digital Transformation",
    title: "Digital Transformation",
    tagline:
      "Turn technology into a connected engine for business growth.",
    description:
      "Modernize your business through a practical digital transformation strategy that connects people, processes, data, and technology to measurable business outcomes.",

    features: [
      {
        title: "Transformation Strategy",
        description:
          "Define a practical transformation roadmap aligned with your organization's business goals and priorities.",
      },
      {
        title: "Process Modernization",
        description:
          "Identify outdated processes and redesign them to improve efficiency, agility, and customer experiences.",
      },
      {
        title: "Technology Modernization",
        description:
          "Modernize legacy technology environments and introduce scalable digital capabilities.",
      },
      {
        title: "Digital Experience",
        description:
          "Create connected and intuitive digital experiences for customers, employees, and partners.",
      },
    ],

    benefits: [
      "Create a clear digital transformation roadmap",
      "Modernize legacy business processes",
      "Improve operational efficiency",
      "Improve customer experiences",
      "Reduce technology complexity",
      "Build a scalable digital foundation",
    ],

    useCases: [
      "Business modernization",
      "Legacy transformation",
      "Digital customer experience",
      "Process modernization",
      "Technology modernization",
      "Enterprise transformation",
    ],
  },

  {
    slug: "ai",
    number: "02",
    category: "AI Consulting",
    title: "AI",
    tagline:
      "Turn artificial intelligence into practical business value.",
    description:
      "Identify the right AI opportunities for your organization and create a strategy for implementing intelligent solutions that deliver measurable business impact.",

    features: [
      {
        title: "AI Strategy",
        description:
          "Develop an AI roadmap based on business objectives, opportunities, technology readiness, and expected ROI.",
      },
      {
        title: "AI Opportunity Assessment",
        description:
          "Identify high-value business processes where AI can improve productivity, decision-making, and customer experiences.",
      },
      {
        title: "AI Solution Design",
        description:
          "Design practical AI solutions around your workflows, data, technology environment, and business requirements.",
      },
      {
        title: "AI Implementation",
        description:
          "Move from AI strategy to real-world implementation with scalable and responsible solutions.",
      },
    ],

    benefits: [
      "Identify valuable AI opportunities",
      "Create a practical AI roadmap",
      "Improve employee productivity",
      "Automate intelligent workflows",
      "Improve decision-making",
      "Build scalable AI capabilities",
    ],

    useCases: [
      "AI strategy",
      "Generative AI adoption",
      "Intelligent automation",
      "AI assistants",
      "Predictive analytics",
      "Enterprise AI",
    ],
  },

  {
    slug: "technology",
    number: "03",
    category: "Technology Consulting",
    title: "Technology",
    tagline:
      "Build a technology foundation designed for what's next.",
    description:
      "Create technology strategies and engineering foundations that align your systems, applications, infrastructure, and business objectives.",

    features: [
      {
        title: "Technology Strategy",
        description:
          "Develop technology strategies that support current business needs while preparing for future growth.",
      },
      {
        title: "Technology Assessment",
        description:
          "Evaluate your existing technology landscape to identify risks, inefficiencies, and opportunities.",
      },
      {
        title: "Architecture Design",
        description:
          "Design scalable technology architectures that connect applications, systems, data, and infrastructure.",
      },
      {
        title: "Technology Roadmaps",
        description:
          "Create prioritized technology roadmaps that guide modernization and investment decisions.",
      },
    ],

    benefits: [
      "Align technology with business goals",
      "Reduce technology complexity",
      "Improve system scalability",
      "Modernize technology environments",
      "Improve technology investment decisions",
      "Build future-ready architecture",
    ],

    useCases: [
      "Technology strategy",
      "Architecture assessment",
      "Application modernization",
      "Technology roadmap",
      "Legacy modernization",
      "Digital platforms",
    ],
  },

  {
    slug: "data",
    number: "04",
    category: "Data Consulting",
    title: "Data",
    tagline:
      "Transform business data into intelligence you can act on.",
    description:
      "Build a trusted data foundation that helps organizations manage, understand, and use their data to make faster and smarter business decisions.",

    features: [
      {
        title: "Data Strategy",
        description:
          "Create a data strategy aligned with business priorities, analytics requirements, and organizational goals.",
      },
      {
        title: "Data Architecture",
        description:
          "Design scalable data architectures that bring together information from multiple business systems.",
      },
      {
        title: "Data Engineering",
        description:
          "Build reliable pipelines and data infrastructure for collecting, transforming, and delivering business data.",
      },
      {
        title: "Business Intelligence",
        description:
          "Transform business data into dashboards, reports, KPIs, and actionable insights.",
      },
    ],

    benefits: [
      "Create a trusted data foundation",
      "Improve data accessibility",
      "Make faster data-driven decisions",
      "Reduce data silos",
      "Improve reporting and analytics",
      "Create scalable data capabilities",
    ],

    useCases: [
      "Data strategy",
      "Data engineering",
      "Business intelligence",
      "Data analytics",
      "Data platforms",
      "Enterprise reporting",
    ],
  },

  {
    slug: "cloud",
    number: "05",
    category: "Cloud Consulting",
    title: "Cloud",
    tagline:
      "Build secure, scalable, and efficient cloud environments.",
    description:
      "Design and modernize cloud environments that improve scalability, agility, reliability, and operational efficiency.",

    features: [
      {
        title: "Cloud Strategy",
        description:
          "Develop a cloud adoption strategy based on business requirements, workloads, security, and cost considerations.",
      },
      {
        title: "Cloud Migration",
        description:
          "Plan and execute migration of applications, infrastructure, and workloads to modern cloud environments.",
      },
      {
        title: "Cloud Architecture",
        description:
          "Design secure and scalable cloud architectures built around your business and technology requirements.",
      },
      {
        title: "Cloud Optimization",
        description:
          "Improve cloud performance, reliability, security, and cost efficiency through continuous optimization.",
      },
    ],

    benefits: [
      "Improve scalability",
      "Reduce infrastructure complexity",
      "Improve cloud performance",
      "Optimize technology costs",
      "Improve reliability",
      "Build cloud-ready applications",
    ],

    useCases: [
      "Cloud migration",
      "Cloud modernization",
      "Cloud architecture",
      "Cloud optimization",
      "Hybrid cloud",
      "Cloud-native applications",
    ],
  },

  {
    slug: "process-automation",
    number: "06",
    category: "Process Automation",
    title: "Process Automation",
    tagline:
      "Replace repetitive work with intelligent, connected processes.",
    description:
      "Streamline business operations by identifying repetitive tasks and automating workflows across people, systems, and applications.",

    features: [
      {
        title: "Process Discovery",
        description:
          "Identify repetitive, manual, and inefficient processes that can benefit from automation.",
      },
      {
        title: "Workflow Automation",
        description:
          "Design automated workflows that connect business processes, teams, and applications.",
      },
      {
        title: "System Integration",
        description:
          "Connect business applications and systems to create seamless automated processes.",
      },
      {
        title: "Intelligent Automation",
        description:
          "Combine automation with AI to handle complex decisions, documents, and business workflows.",
      },
    ],

    benefits: [
      "Reduce repetitive manual work",
      "Improve operational efficiency",
      "Reduce process errors",
      "Accelerate business workflows",
      "Connect disconnected systems",
      "Scale business operations",
    ],

    useCases: [
      "Business process automation",
      "Document workflows",
      "Approval workflows",
      "Employee onboarding",
      "Finance automation",
      "Customer workflows",
    ],
  },

  {
    slug: "enterprise-architecture",
    number: "07",
    category: "Enterprise Architecture",
    title: "Enterprise Architecture",
    tagline:
      "Connect business strategy with technology architecture.",
    description:
      "Create a connected enterprise architecture that aligns business capabilities, applications, data, infrastructure, and technology strategy.",

    features: [
      {
        title: "Architecture Strategy",
        description:
          "Create an enterprise architecture strategy aligned with organizational goals and technology priorities.",
      },
      {
        title: "Application Architecture",
        description:
          "Assess and design application landscapes that are scalable, integrated, and easier to manage.",
      },
      {
        title: "Data Architecture",
        description:
          "Design connected data architectures that improve information flow and organizational visibility.",
      },
      {
        title: "Technology Architecture",
        description:
          "Build technology foundations that support scalability, security, integration, and future innovation.",
      },
    ],

    benefits: [
      "Create a connected technology landscape",
      "Reduce architectural complexity",
      "Improve system integration",
      "Align technology with business strategy",
      "Improve scalability",
      "Create future-ready architecture",
    ],

    useCases: [
      "Enterprise architecture",
      "Application architecture",
      "Data architecture",
      "Technology architecture",
      "System integration",
      "Architecture modernization",
    ],
  },

  {
    slug: "managed-it-services",
    number: "08",
    category: "Managed IT Services",
    title: "Managed IT Services",
    tagline:
      "Keep your technology reliable, secure, and continuously optimized.",
    description:
      "Support and manage your technology environment through proactive monitoring, optimization, maintenance, and ongoing IT expertise.",

    features: [
      {
        title: "IT Monitoring",
        description:
          "Continuously monitor systems and technology environments to identify issues before they impact operations.",
      },
      {
        title: "Infrastructure Management",
        description:
          "Manage and optimize infrastructure, applications, systems, and technology environments.",
      },
      {
        title: "Security & Reliability",
        description:
          "Improve technology security, reliability, availability, and operational resilience.",
      },
      {
        title: "Continuous Optimization",
        description:
          "Continuously improve technology performance, efficiency, and operational processes.",
      },
    ],

    benefits: [
      "Improve IT reliability",
      "Reduce technology downtime",
      "Improve security",
      "Access ongoing technical expertise",
      "Reduce operational IT workload",
      "Keep technology continuously optimized",
    ],

    useCases: [
      "IT infrastructure management",
      "Application management",
      "Cloud management",
      "IT monitoring",
      "Technology support",
      "Managed operations",
    ],
  },
];

export default consultingData;