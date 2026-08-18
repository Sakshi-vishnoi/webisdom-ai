export interface TechnologyFeature {
  title: string;
  description: string;
}

export interface TechnologyData {
  slug: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  shortDescription: string;
  tags: string[];
  features: TechnologyFeature[];
  benefits: string[];
  useCases: string[];
}

const technologyData: TechnologyData[] = [
  {
    slug: "ai",
    number: "01",
    category: "Artificial Intelligence",
    title: "Artificial Intelligence",
    tagline: "Build intelligent systems that understand, learn and act.",
    shortDescription:
      "Create intelligent applications that automate decisions, improve experiences and unlock new business possibilities.",
    description:
      "We use Artificial Intelligence to build intelligent digital systems that can understand information, identify patterns, automate decisions and support complex business processes. From intelligent assistants to enterprise automation, AI becomes a practical part of your technology ecosystem.",
    tags: ["AI", "Intelligent Systems", "AI Agents"],

    features: [
      {
        title: "Intelligent Automation",
        description:
          "Automate complex business processes using intelligent decision-making systems.",
      },
      {
        title: "AI Applications",
        description:
          "Build intelligent applications designed around real business requirements.",
      },
      {
        title: "AI Agents",
        description:
          "Create autonomous AI agents that can understand tasks and execute workflows.",
      },
      {
        title: "Decision Intelligence",
        description:
          "Use AI-powered insights to support faster and more informed business decisions.",
      },
    ],

    benefits: [
      "Automate repetitive business processes",
      "Improve operational efficiency",
      "Create intelligent customer experiences",
      "Support faster decision-making",
      "Reduce manual effort",
      "Build AI-powered digital products",
    ],

    useCases: [
      "Intelligent automation",
      "AI assistants",
      "Recommendation systems",
      "Customer intelligence",
      "Enterprise AI",
      "Decision support",
    ],
  },

  {
    slug: "machine-learning",
    number: "02",
    category: "Machine Learning",
    title: "Machine Learning",
    tagline: "Turn data into systems that learn and continuously improve.",
    shortDescription:
      "Develop predictive and intelligent models that identify patterns and support smarter decisions.",
    description:
      "Our Machine Learning capabilities help organizations transform historical and real-time data into predictive intelligence. We design, train and integrate machine learning models that continuously improve business processes and decision-making.",
    tags: ["ML", "Predictive Analytics", "Deep Learning"],

    features: [
      {
        title: "Predictive Modeling",
        description:
          "Build models that identify patterns and predict future outcomes.",
      },
      {
        title: "Classification",
        description:
          "Automatically classify customers, documents, transactions and business events.",
      },
      {
        title: "Recommendation Engines",
        description:
          "Deliver personalized recommendations based on user behavior and data.",
      },
      {
        title: "Model Optimization",
        description:
          "Improve model performance through continuous evaluation and optimization.",
      },
    ],

    benefits: [
      "Predict business outcomes",
      "Identify hidden patterns",
      "Improve decision-making",
      "Personalize customer experiences",
      "Automate data-driven processes",
      "Create scalable predictive systems",
    ],

    useCases: [
      "Customer prediction",
      "Fraud detection",
      "Demand forecasting",
      "Recommendation engines",
      "Risk analysis",
      "Predictive maintenance",
    ],
  },

  {
    slug: "generative-ai",
    number: "03",
    category: "Generative AI",
    title: "Generative AI",
    tagline: "Create intelligent experiences powered by modern foundation models.",
    shortDescription:
      "Build LLM-powered applications, AI assistants and content intelligence solutions.",
    description:
      "We design and develop Generative AI solutions using modern foundation models and large language models. From enterprise copilots to intelligent search and content generation, we help organizations turn generative AI into practical business capabilities.",
    tags: ["LLMs", "AI Agents", "RAG"],

    features: [
      {
        title: "LLM Applications",
        description:
          "Build applications powered by large language models for real business workflows.",
      },
      {
        title: "AI Assistants",
        description:
          "Create intelligent assistants that understand users and business context.",
      },
      {
        title: "Retrieval Augmented Generation",
        description:
          "Connect AI models with trusted organizational knowledge and information.",
      },
      {
        title: "AI Content Generation",
        description:
          "Automate the creation and transformation of business content.",
      },
    ],

    benefits: [
      "Accelerate knowledge work",
      "Automate content creation",
      "Build intelligent assistants",
      "Improve information discovery",
      "Reduce repetitive tasks",
      "Create new AI-powered experiences",
    ],

    useCases: [
      "Enterprise copilots",
      "AI chatbots",
      "Document intelligence",
      "Knowledge assistants",
      "Content generation",
      "AI search",
    ],
  },

  {
    slug: "cloud",
    number: "04",
    category: "Cloud Technology",
    title: "Cloud",
    tagline: "Build secure, scalable and cloud-native digital infrastructure.",
    shortDescription:
      "Design cloud environments that support modern applications, data platforms and AI workloads.",
    description:
      "Our cloud capabilities help organizations modernize infrastructure and build scalable digital systems. We work across cloud architecture, migration, cloud-native development and infrastructure optimization.",
    tags: ["AWS", "Azure", "Cloud Native"],

    features: [
      {
        title: "Cloud Architecture",
        description:
          "Design secure and scalable cloud architectures around your business requirements.",
      },
      {
        title: "Cloud Migration",
        description:
          "Modernize applications and infrastructure through structured cloud migration.",
      },
      {
        title: "Cloud-Native Development",
        description:
          "Build applications designed specifically for modern cloud environments.",
      },
      {
        title: "Infrastructure Optimization",
        description:
          "Improve cloud performance, scalability and operational efficiency.",
      },
    ],

    benefits: [
      "Improve scalability",
      "Modernize infrastructure",
      "Reduce infrastructure complexity",
      "Improve system availability",
      "Support AI and data workloads",
      "Build cloud-ready applications",
    ],

    useCases: [
      "Cloud migration",
      "Application modernization",
      "Cloud-native applications",
      "AI infrastructure",
      "Data platforms",
      "Enterprise cloud",
    ],
  },

  {
    slug: "data-engineering",
    number: "05",
    category: "Data Engineering",
    title: "Data Engineering",
    tagline: "Turn fragmented information into reliable, usable intelligence.",
    shortDescription:
      "Build scalable data pipelines and architectures that make information accessible and actionable.",
    description:
      "We create reliable data engineering foundations that collect, transform and organize information across enterprise environments. Our solutions enable analytics, AI and business intelligence through high-quality data pipelines.",
    tags: ["Data Lakes", "ETL", "Pipelines"],

    features: [
      {
        title: "Data Pipelines",
        description:
          "Build reliable pipelines that move and transform data across systems.",
      },
      {
        title: "Data Integration",
        description:
          "Connect data sources and create a unified information environment.",
      },
      {
        title: "Data Warehousing",
        description:
          "Design scalable data architectures for analytics and reporting.",
      },
      {
        title: "Data Quality",
        description:
          "Improve data reliability through validation, transformation and monitoring.",
      },
    ],

    benefits: [
      "Create reliable data foundations",
      "Improve data accessibility",
      "Reduce data silos",
      "Support AI initiatives",
      "Accelerate analytics",
      "Improve data quality",
    ],

    useCases: [
      "Data warehouses",
      "Data lakes",
      "ETL pipelines",
      "Analytics platforms",
      "AI data pipelines",
      "Enterprise data integration",
    ],
  },

  {
    slug: "blockchain",
    number: "06",
    category: "Blockchain Technology",
    title: "Blockchain",
    tagline: "Build trusted digital ecosystems with decentralized technology.",
    shortDescription:
      "Use blockchain for secure transactions, digital assets and trusted business ecosystems.",
    description:
      "We help organizations explore and implement blockchain technologies for applications where transparency, trust, traceability and decentralized transactions create meaningful business value.",
    tags: ["Smart Contracts", "Web3", "Digital Assets"],

    features: [
      {
        title: "Smart Contracts",
        description:
          "Develop programmable contracts that automate trusted digital transactions.",
      },
      {
        title: "Blockchain Applications",
        description:
          "Build decentralized applications designed around business requirements.",
      },
      {
        title: "Digital Assets",
        description:
          "Create systems for managing digital ownership and asset ecosystems.",
      },
      {
        title: "Blockchain Integration",
        description:
          "Connect blockchain capabilities with existing enterprise applications.",
      },
    ],

    benefits: [
      "Improve transaction transparency",
      "Create trusted ecosystems",
      "Automate digital agreements",
      "Improve traceability",
      "Support decentralized applications",
      "Create new digital business models",
    ],

    useCases: [
      "Smart contracts",
      "Digital assets",
      "Supply chain",
      "Identity",
      "Traceability",
      "Web3 applications",
    ],
  },

  {
    slug: "cybersecurity",
    number: "07",
    category: "Cybersecurity",
    title: "Cybersecurity",
    tagline: "Protect applications, infrastructure, data and digital identities.",
    shortDescription:
      "Build secure technology environments designed to protect your business from evolving threats.",
    description:
      "Security is integrated into the technology ecosystem from the beginning. Our cybersecurity capabilities help organizations protect applications, infrastructure, identities and sensitive information through modern security practices.",
    tags: ["Zero Trust", "Threat Detection", "IAM"],

    features: [
      {
        title: "Identity & Access Management",
        description:
          "Control access to applications, systems and sensitive business information.",
      },
      {
        title: "Threat Detection",
        description:
          "Identify suspicious activity and potential security threats.",
      },
      {
        title: "Application Security",
        description:
          "Integrate security practices throughout the software development lifecycle.",
      },
      {
        title: "Security Architecture",
        description:
          "Design secure technology environments aligned with organizational requirements.",
      },
    ],

    benefits: [
      "Protect sensitive information",
      "Reduce security risks",
      "Improve access control",
      "Strengthen application security",
      "Detect threats earlier",
      "Build security into digital transformation",
    ],

    useCases: [
      "Identity management",
      "Application security",
      "Threat monitoring",
      "Cloud security",
      "Data protection",
      "Enterprise security",
    ],
  },

  {
    slug: "devops",
    number: "08",
    category: "DevOps & Engineering",
    title: "DevOps",
    tagline: "Accelerate development, deployment and continuous delivery.",
    shortDescription:
      "Modernize engineering workflows with automation, CI/CD and scalable infrastructure.",
    description:
      "Our DevOps practices bring development and operations together through automation, continuous integration, continuous delivery and infrastructure modernization. This helps teams deliver software faster while improving reliability.",
    tags: ["CI/CD", "Containers", "Automation"],

    features: [
      {
        title: "CI/CD Automation",
        description:
          "Automate testing, integration and deployment across development workflows.",
      },
      {
        title: "Containerization",
        description:
          "Package and deploy applications consistently using modern container technologies.",
      },
      {
        title: "Infrastructure Automation",
        description:
          "Automate infrastructure provisioning and environment management.",
      },
      {
        title: "Monitoring & Observability",
        description:
          "Monitor applications and infrastructure to identify issues quickly.",
      },
    ],

    benefits: [
      "Accelerate software delivery",
      "Reduce deployment errors",
      "Improve engineering productivity",
      "Automate repetitive operations",
      "Improve application reliability",
      "Scale development environments",
    ],

    useCases: [
      "CI/CD pipelines",
      "Cloud deployments",
      "Container platforms",
      "Infrastructure automation",
      "Application monitoring",
      "Engineering modernization",
    ],
  },

  {
    slug: "api-integration",
    number: "09",
    category: "Integration Technology",
    title: "API Integration",
    tagline: "Connect applications, platforms and data into one ecosystem.",
    shortDescription:
      "Create seamless connections between systems, applications, APIs and enterprise platforms.",
    description:
      "Our API integration capabilities connect applications and systems so information can move seamlessly across your technology ecosystem. We design scalable integrations using APIs, microservices and modern integration patterns.",
    tags: ["REST", "GraphQL", "Microservices"],

    features: [
      {
        title: "REST API Integration",
        description:
          "Connect applications and services using scalable REST-based APIs.",
      },
      {
        title: "GraphQL Integration",
        description:
          "Build flexible data access layers using modern GraphQL architectures.",
      },
      {
        title: "Microservices",
        description:
          "Connect modular services to create flexible and scalable systems.",
      },
      {
        title: "Enterprise Integration",
        description:
          "Connect business applications, platforms and data sources across the organization.",
      },
    ],

    benefits: [
      "Connect disconnected systems",
      "Improve data flow",
      "Reduce manual data transfer",
      "Create scalable integrations",
      "Improve application interoperability",
      "Build connected digital ecosystems",
    ],

    useCases: [
      "Enterprise APIs",
      "Third-party integrations",
      "Microservices",
      "Payment integrations",
      "CRM integrations",
      "Business system integration",
    ],
  },
];

export default technologyData;