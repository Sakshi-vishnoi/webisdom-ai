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

  // Optional: pages without these keep the default text and layout
  h1?: string;
  ctaText?: string;
  heroLabel?: string;
  overview?: { title: string; paragraphs: string[] };
  capabilities?: { title: string; intro: string };
  process?: { title: string; steps: { title: string; text: string }[] };
  outcomes?: { title: string; intro: string };
  industries?: {
    title: string;
    intro: string;
    items: { title: string; text: string; linkText: string; href: string }[];
  };
  faq?: { title: string; items: { q: string; a: string }[] };
  related?: { title: string; items: { name: string; text: string; href: string }[] };
}

const consultingData: ConsultingData[] = [
  {
    slug: "digital-transformation",
    number: "01",
    category: "Digital Transformation",
    title: "Digital Transformation",
    tagline: "Turn technology into a connected engine for business growth.",
    h1: "Digital Transformation Services for Businesses",
    heroLabel: "Ready to Modernise",
    description: "Webisdom's digital transformation services help businesses rethink how they work, using technology, data and AI to modernise processes, systems and customer experiences. Our consultants connect business goals to practical technology decisions, so change is planned, phased and measured from the start. The result is an organisation that runs faster, adapts more easily and gets more value from every technology investment.",
    overview: {
      title: "Digital Business Transformation Built on a Stronger Foundation",
      paragraphs: [
        "Digital transformation is rarely a single software rollout. Most of the work lies in changing how a business operates, serves customers and makes decisions, with technology making those changes possible. Our digital business transformation work keeps each change tied to outcomes your leadership already tracks.",
        "We combine business thinking, technology expertise and practical execution. Our digital transformation consultants map how work really gets done today, design the target state with your teams and deliver change in phases, so operations keep running while the business moves forward.",
      ],
    },
    capabilities: {
      title: "How Our Digital Transformation Consulting Can Help",
      intro: "Our digital transformation consulting covers four areas: strategy, operations, technology and experience.",
    },
    features: [
      {
        title: "Transformation Strategy",
        description: "A clear vision, business case and phased roadmap that connects every initiative to measurable goals.",
      },
      {
        title: "Process Modernisation",
        description: "Redesigned workflows that remove manual steps, handoffs and delays, with automation and AI where they add value.",
      },
      {
        title: "Technology Modernisation",
        description: "Practical plans to move legacy systems onto connected, cloud-based platforms without disrupting daily operations.",
      },
      {
        title: "Digital Experience",
        description: "Customer and employee journeys redesigned across web, mobile and service channels, so they're simpler and more consistent.",
      },
    ],
    process: {
      title: "How Our Digital Transformation Engagements Work",
      steps: [
        {
          title: "1. Assess",
          text: "We review your strategy, processes, systems and data, and talk to the teams who do the work. You get a clear view of where change will create the most value and what's holding it back.",
        },
        {
          title: "2. Design",
          text: "We define the target state with your leaders and set out a phased roadmap, with a business case, an owner and success measures for each initiative.",
        },
        {
          title: "3. Implement",
          text: "We deliver change in stages alongside your teams and track results at every step. Training and change management help new ways of working stick.",
        },
      ],
    },
    outcomes: {
      title: "Measurable Outcomes From Digital Transformation",
      intro: "Each initiative is measured against goals agreed at the start. Typical outcomes include:",
    },
    benefits: [
      "Fewer manual handoffs between teams",
      "Legacy systems replaced without business disruption",
      "Faster launch of new digital products and services",
      "One connected view of customers and operations",
      "Lower cost of running core technology",
      "Teams working confidently with new tools",
    ],
    useCases: [],
    industries: {
      title: "Where Digital Transformation Services Fit Best",
      intro: "We work where modernisation has to happen without stopping the business.",
      items: [
        {
          title: "Legacy Transformation in Fintech and BFSI",
          text: "Banks, lenders and insurers often run critical processes on ageing core systems. We help them modernise in phases, moving onboarding, servicing and reporting onto connected platforms while keeping regulators and customers on side.",
          linkText: "Explore AI for BFSI",
          href: "/industry/bfsi",
        },
        {
          title: "Healthcare Operations",
          text: "Healthcare providers juggle paper forms, disconnected systems and rising patient expectations. We help digitise scheduling, records and billing workflows, so staff spend less time on admin and patients get clearer communication.",
          linkText: "Explore AI for Healthcare",
          href: "/industry/healthcare",
        },
        {
          title: "Hospitality and Guest Experience",
          text: "Hotels and hospitality groups use transformation to connect their booking, property and guest systems. Guests get a smoother journey from booking to checkout, and teams get one accurate view of operations.",
          linkText: "Explore AI for Hospitality",
          href: "/industry/hospitality",
        },
      ],
    },
    faq: {
      title: "Digital Transformation Services FAQs",
      items: [
        {
          q: "What do digital transformation services involve?",
          a: "Digital transformation services help a business use technology, data and AI to change how it operates and serves customers. A typical engagement covers strategy and roadmapping, process redesign, technology modernisation, customer and employee experience, and change management. The aim is measurable business improvement rather than new technology for its own sake.",
        },
        {
          q: "What is digital transformation?",
          a: "Digital transformation is the process of using digital technology to change how an organisation works, across its business model, processes, products, employee experience and customer experience. It usually involves moving to cloud platforms, connecting systems, automating routine work and using data to guide decisions.",
        },
        {
          q: "How is digital transformation consulting different from Digital Engineering?",
          a: "Consulting decides what should change across the business, in what order and how success will be measured. Our Digital Engineering service builds and modernises the software that delivers those changes. Many clients use both, with consulting setting the direction and engineering delivering it.",
        },
        {
          q: "What do digital transformation consultants deliver?",
          a: "You get a clear picture of your current state, a target operating model and a phased roadmap with business cases and success measures. Depending on the scope, you'll also have early initiatives already delivered and a plan for training and change management.",
        },
        {
          q: "Why do transformation projects stall?",
          a: "Most stall for business reasons rather than technical ones: unclear goals, too many initiatives at once, or teams that weren't brought along. Phased delivery, clear ownership and steady change management keep a transformation moving.",
        },
      ],
    },
    related: {
      title: "Related Consulting & Services",
      items: [
        {
          name: "Digital Engineering",
          text: "Need software built or modernised? Visit Digital Engineering.",
          href: "/services/digital-engineering",
        },
        {
          name: "Cloud Consulting",
          text: "Plans the cloud foundation that most transformations depend on.",
          href: "/consulting/cloud",
        },
        {
          name: "Process Automation Consulting",
          text: "Redesigns and automates specific workflows in detail.",
          href: "/consulting/process-automation",
        },
        {
          name: "AI Consulting",
          text: "Shows where AI fits into your transformation roadmap.",
          href: "/consulting/ai",
        },
      ],
    },
  },

  {
    slug: "ai",
    number: "02",
    category: "AI Consulting",
    title: "AI",
    tagline: "Find where AI pays off, then put it to work safely.",
    ctaText: "Tell us about your challenge, your goals and where you want to go with AI. We'll help you find the right path forward.",
    h1: "AI Consulting for Businesses That Want Results, Not Experiments",
    description: "Webisdom's AI consulting services help businesses work out where artificial intelligence will make a measurable difference, which tools or models to use, and how to adopt them safely. Our consultants combine industry knowledge with hands-on technical experience, so every recommendation is grounded in what your data, systems and teams can support. The result is a clear set of AI priorities and the support to see them through.",
    overview: {
      title: "Artificial Intelligence Consulting Built on a Stronger Foundation",
      paragraphs: [
        "Most companies don't struggle to find AI ideas. They struggle to tell which ones are worth the money, and what has to be in place before any of them will work. Our artificial intelligence consulting starts with that question and answers it with evidence from your own operations.",
        "We combine business thinking, technical expertise and practical execution. Our consultants look at your processes, data and systems together, test the most promising ideas before you commit a full budget, and stay involved while your team puts them into practice.",
      ],
    },
    capabilities: {
      title: "How Our AI Consulting Can Help",
      intro: "Our AI consulting services cover the decisions that come before, during and after an AI project.",
    },
    features: [
      {
        title: "AI Readiness Assessment",
        description: "A review of your data, systems, skills and processes that shows what's ready for AI and what isn't.",
      },
      {
        title: "Use Case Discovery",
        description: "Workshops and analysis that surface AI opportunities, including generative AI and AI agents, and rank them by value, feasibility and risk.",
      },
      {
        title: "Tool and Vendor Selection",
        description: "Independent advice on whether to build, buy or extend, and which platforms or models fit your needs.",
      },
      {
        title: "Responsible AI and Adoption",
        description: "Policies, controls and training that help teams use AI responsibly and keep it working after launch.",
      },
    ],
    process: {
      title: "How Our AI Consulting Engagements Work",
      steps: [
        {
          title: "1. Assess",
          text: "We review your goals, current systems and data, and talk to the people who'll use the results. You get a clear picture of where AI can help and what needs fixing first.",
        },
        {
          title: "2. Design",
          text: "We shortlist the strongest opportunities, test the riskiest assumptions with your own data and agree success measures for each one.",
        },
        {
          title: "3. Implement and Support",
          text: "We help your team, or ours, put the chosen solutions into practice. Then we track results against the agreed measures and adjust where needed.",
        },
      ],
    },
    outcomes: {
      title: "Measurable Outcomes From AI Consulting",
      intro: "Every engagement is tied to targets your leadership already tracks. Typical outcomes include:",
    },
    benefits: [
      "AI budget focused on high-value use cases",
      "More AI pilots that make it into production",
      "Clear decisions on whether to build, buy or wait",
      "Data gaps found before development begins",
      "Governance rules in place before AI goes live",
      "Teams confident using AI in daily work",
    ],
    useCases: [],
    industries: {
      title: "Where AI Consulting Fits Best",
      intro: "We focus on industries where AI has to work within real rules and real constraints.",
      items: [
        {
          title: "Fintech and BFSI",
          text: "Banks, lenders and insurers often have plenty of AI ideas but strict regulators. We help them choose use cases, such as fraud detection, document checks and customer service automation, that can pass a compliance review.",
          linkText: "Explore AI for BFSI",
          href: "/industry/bfsi",
        },
        {
          title: "Healthcare",
          text: "Healthcare providers need AI that reduces admin work without putting patient data or clinical judgement at risk. We help them pick safe starting points, such as scheduling, claims checks and record summaries, and plan the controls around them.",
          linkText: "Explore AI for Healthcare",
          href: "/industry/healthcare",
        },
        {
          title: "Hospitality",
          text: "Hotels and hospitality groups usually have more AI pitches than budget. We help them narrow the list to the few projects most likely to improve guest experience, occupancy or staff workload.",
          linkText: "Explore AI for Hospitality",
          href: "/industry/hospitality",
        },
      ],
    },
    faq: {
      title: "AI Consulting FAQs",
      items: [
        {
          q: "What does AI consulting involve?",
          a: "AI consulting is expert advice on where and how to use artificial intelligence in your business. It usually covers a readiness assessment, use case discovery and prioritisation, tool or vendor selection, and planning for governance and adoption. The aim is to make AI decisions based on evidence rather than hype.",
        },
        {
          q: "How is AI consulting different from AI Strategy Consulting?",
          a: "It covers the full range of advisory work around AI, from readiness checks and vendor choices to governance and adoption support. AI Strategy Consulting is a focused service that produces a phased AI roadmap. Many clients start here to find their priorities, then use AI Strategy Consulting to plan the rollout.",
        },
        {
          q: "What should you look for in AI consulting firms?",
          a: "Look for firms that understand your industry, test ideas on your own data before asking for a large budget, and give independent advice on tools instead of pushing one platform. It also helps if the firm can build and support solutions, so the advice and the delivery stay connected.",
        },
        {
          q: "What do you get at the end of an AI consulting engagement?",
          a: "You get a prioritised list of AI opportunities with expected value, risks and success measures, plus clear recommendations on tools, data work and governance. Where it makes sense, you'll also have tested results from a small proof of concept to support the next decision.",
        },
        {
          q: "How do you move AI projects from pilot to production?",
          a: "Most pilots stall because the data, systems or ownership needed to run them at scale were never planned. We plan for production from the first assessment, test on your real data, and help with integration, monitoring and training after launch. Because Webisdom also builds AI systems, the team that proves an idea can carry it into production.",
        },
        {
          q: "Do you advise on generative AI and AI agents?",
          a: "Yes. We assess where generative AI and AI agents fit your business, for example drafting customer replies, summarising documents or handling routine requests. We also look at the data and guardrails they need, and point out when a simpler approach would do the job better.",
        },
      ],
    },
    related: {
      title: "Related Consulting & Services",
      items: [
        {
          name: "AI Strategy Consulting",
          text: "Looking for a phased AI roadmap? Visit AI Strategy Consulting.",
          href: "/services/ai-strategy-consulting",
        },
        {
          name: "Artificial Intelligence",
          text: "Ready to build? Our team designs, builds and deploys custom AI systems.",
          href: "/services/artificial-intelligence",
        },
        {
          name: "Data Consulting",
          text: "Makes sure your data can support AI before you invest in it.",
          href: "/consulting/data",
        },
        {
          name: "Automation Consulting",
          text: "Finds the processes that AI and automation can take over first.",
          href: "/consulting/process-automation",
        },
      ],
    },
  },

  {
    slug: "technology",
    number: "03",
    category: "Technology Consulting",
    title: "Technology",
    tagline: "Make every technology decision support the business plan.",
    h1: "Technology Consulting That Aligns Your IT With Where the Business Is Going",
    description: "Webisdom's technology consulting helps businesses decide which systems to keep, replace or add, and how to run them securely and cost-effectively. Our consultants review your current IT, connect it to your business goals and turn the findings into a practical roadmap. The result is a technology estate that supports growth instead of slowing it down.",
    overview: {
      title: "IT Consulting That Builds a Stronger Foundation for Growth",
      paragraphs: [
        "Most technology estates grow one purchase at a time. Over the years, that leaves overlapping tools, ageing systems nobody wants to touch and IT costs that are hard to explain. Our IT consulting services bring order to that estate, so every system has a clear purpose and a plan for what happens next.",
        "We combine business thinking, technology expertise and practical execution. Our consultants talk to the people who use your systems as well as the people who run them, weigh options without favouring any vendor, and stay involved while the roadmap is put into practice.",
      ],
    },
    capabilities: {
      title: "How Our Technology Consulting Can Help",
      intro: "Our IT consulting services cover the decisions that shape your technology for the next few years.",
    },
    features: [
      {
        title: "Technology Strategy and Roadmaps",
        description: "A clear plan that links technology investments to business goals, with priorities, budgets and timelines agreed up front.",
      },
      {
        title: "IT Assessment and Modernisation",
        description: "A review of your systems, infrastructure and costs that shows what to keep, upgrade, consolidate or retire.",
      },
      {
        title: "Platform and Vendor Selection",
        description: "Independent comparisons of software, cloud and service providers, from requirements and shortlists to contract terms.",
      },
      {
        title: "IT Risk, Security and Governance",
        description: "Policies, controls and assessments that reduce security and compliance risk without slowing your teams down.",
      },
    ],
    process: {
      title: "How Our Technology Consulting Engagements Work",
      steps: [
        {
          title: "1. Assess",
          text: "We map your current systems, infrastructure, costs and risks, and talk to the teams who rely on them. You get an honest view of what's working, what's costing too much and where the gaps are.",
        },
        {
          title: "2. Plan",
          text: "We agree priorities with your leadership and turn them into a phased roadmap, with a business case, a budget and an owner for each initiative.",
        },
        {
          title: "3. Deliver",
          text: "We help your team put the roadmap into practice, from vendor negotiations to migration planning, and track progress against the goals we agreed.",
        },
      ],
    },
    outcomes: {
      title: "Measurable Outcomes From Technology Consulting",
      intro: "Every recommendation is tied to a cost, risk or performance goal. Typical outcomes include:",
    },
    benefits: [
      "Fewer overlapping tools and software licences",
      "IT spending linked to clear business priorities",
      "Ageing systems replaced on a planned schedule",
      "Better vendor terms from informed negotiations",
      "Security and compliance gaps closed early",
      "Faster, more confident technology decisions",
    ],
    useCases: [],
    industries: {
      title: "Where Technology Consulting Fits Best",
      intro: "We help businesses whose technology decisions carry real cost and real risk.",
      items: [
        {
          title: "Fintech and BFSI",
          text: "Banks, lenders and insurers face hard choices about core systems, vendors and security controls, often under regulatory deadlines. We help them compare options, plan upgrades and keep IT risk within what regulators expect.",
          linkText: "Explore AI for BFSI",
          href: "/industry/bfsi",
        },
        {
          title: "Healthcare",
          text: "Healthcare providers often run clinical, billing and scheduling systems that don't talk to each other. We help them plan integrations and replacements that improve how information flows while protecting patient data.",
          linkText: "Explore AI for Healthcare",
          href: "/industry/healthcare",
        },
        {
          title: "Hospitality",
          text: "Hotels and hospitality groups tend to collect booking, property and guest tools over time, each from a different vendor. We help them rationalise that stack, choose platforms that work together and cut costs that add no value.",
          linkText: "Explore AI for Hospitality",
          href: "/industry/hospitality",
        },
      ],
    },
    faq: {
      title: "Technology Consulting FAQs",
      items: [
        {
          q: "What does technology consulting involve?",
          a: "Technology consulting is expert advice on how a business should plan, choose, run and secure its technology. It usually covers a review of current systems, a technology strategy and roadmap, platform and vendor selection, and IT risk and governance. The aim is technology that supports business goals at a sensible cost.",
        },
        {
          q: "What is the difference between technology consulting and IT consulting?",
          a: "The terms are often used interchangeably. IT consulting traditionally focuses on infrastructure, systems and support, while technology consulting takes a wider view that includes strategy, digital platforms, data and security. Our work covers both, starting from your business goals rather than from the technology itself.",
        },
        {
          q: "How is technology consulting different from Managed IT Services?",
          a: "Consulting decides what your IT should look like and how to get there. Managed IT Services runs and supports that technology day to day after the decisions are made. Some clients use consulting to set the plan and managed services to keep things running.",
        },
        {
          q: "What should you look for in tech consulting firms?",
          a: "Look for a firm that gives vendor-neutral advice, understands your industry's rules and talks to the people who use your systems, not just IT leaders. It also helps if the firm can support delivery, so recommendations don't stop at a slide deck.",
        },
        {
          q: "What do you get at the end of an engagement?",
          a: "You get a clear assessment of your current technology, a prioritised roadmap with business cases and budgets, and recommendations on platforms, vendors and risk controls. Where it makes sense, we also help start the first initiatives so momentum isn't lost.",
        },
      ],
    },
    related: {
      title: "Related Consulting & Services",
      items: [
        {
          name: "Digital Transformation Consulting",
          text: "For wider change across processes, customers and operations.",
          href: "/consulting/digital-transformation",
        },
        {
          name: "Enterprise Architecture Consulting",
          text: "Designs how your systems, data and applications fit together.",
          href: "/consulting/enterprise-architecture",
        },
        {
          name: "Managed IT Services",
          text: "Runs and supports your technology once the plan is in place.",
          href: "/consulting/managed-it-services",
        },
        {
          name: "Cloud Consulting",
          text: "Plans moving workloads to the cloud and keeping cloud costs under control.",
          href: "/consulting/cloud",
        },
      ],
    },
    ctaText: "Tell us about your challenge, your goals and where you want your technology to take you. We'll help you find the right path forward.",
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
