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
    tagline: "Clean, governed data your teams and AI can rely on.",
    h1: "Data Consulting That Turns Scattered Data Into a Trusted Business Asset",
    description: "Webisdom's data consulting helps businesses decide what data they need, who owns it, how it should be managed and how it will be used for reporting, analytics and AI. Our consultants connect data decisions to the business decisions they support, so investment goes where it makes a measurable difference. The result is data that people trust, that meets privacy rules and that is ready for whatever you build on it next.",
    overview: {
      title: "Data Strategy Consulting That Builds a Stronger Foundation",
      paragraphs: [
        "Most businesses have plenty of data and still struggle to use it. Reports disagree, nobody is sure which system holds the right figure, and AI projects stall because the data underneath them isn't ready. Our data strategy consulting tackles those problems at the source, starting with the decisions your business needs to make.",
        "We combine business thinking, technology expertise and practical execution. Our consultants work with the teams who create and use your data, set clear ownership and rules, and design an architecture that fits your systems and budget, so improvements last after the engagement ends.",
      ],
    },
    capabilities: {
      title: "How Our Data Consulting Services Can Help",
      intro: "Our data consulting services cover the full path from planning your data to putting it in front of decision-makers.",
    },
    features: [
      {
        title: "Data Strategy",
        description: "Create a data strategy aligned with business priorities, analytics requirements and organisational goals.",
      },
      {
        title: "Data Architecture",
        description: "Design scalable data architectures that bring together information from multiple business systems.",
      },
      {
        title: "Data Engineering",
        description: "Build reliable pipelines and data infrastructure for collecting, transforming and delivering business data.",
      },
      {
        title: "Business Intelligence",
        description: "Turn business data into dashboards, reports, KPIs and actionable insights.",
      },
    ],
    process: {
      title: "How Our Data Consulting Engagements Work",
      steps: [
        {
          title: "1. Assess",
          text: "We review your data sources, systems, quality and current reporting, and talk to the people who rely on the numbers. You get a clear picture of what's working, what isn't and why.",
        },
        {
          title: "2. Design",
          text: "We agree priorities with your leaders and design the target state, including governance, architecture and a phased roadmap with owners and success measures.",
        },
        {
          title: "3. Implement",
          text: "We build the pipelines, platforms and dashboards in the plan, working alongside your team, and track progress against the goals we agreed.",
        },
      ],
    },
    outcomes: {
      title: "Measurable Outcomes From Data Consulting",
      intro: "Each engagement is measured against goals agreed at the start. Typical outcomes include:",
    },
    benefits: [
      "One agreed figure for every key metric",
      "Data from separate systems brought together",
      "Fewer manual exports and spreadsheet reports",
      "Dashboards that track the KPIs leaders use",
      "Faster, more reliable management reporting",
      "AI projects that start on trusted data",
    ],
    useCases: [],
    industries: {
      title: "Where Data Consulting Fits Best",
      intro: "We work with businesses where data quality and data rules have real consequences.",
      items: [
        {
          title: "Fintech and BFSI",
          text: "Banks, lenders and insurers hold large volumes of sensitive customer data across many systems. We help them set ownership and controls, meet regulatory reporting and privacy rules, and prepare data for risk models and automation.",
          linkText: "Explore AI for BFSI",
          href: "/industry/bfsi",
        },
        {
          title: "Healthcare",
          text: "Healthcare providers keep patient, clinical and billing data in separate systems that rarely agree. We help them define how records should be matched, shared and protected, so reporting improves without putting privacy at risk.",
          linkText: "Explore AI for Healthcare",
          href: "/industry/healthcare",
        },
        {
          title: "Hospitality",
          text: "Hotels and hospitality groups collect guest data through booking engines, property systems and loyalty programmes. We help them connect that data into one reliable guest view that supports pricing, marketing and service decisions.",
          linkText: "Explore AI for Hospitality",
          href: "/industry/hospitality",
        },
      ],
    },
    faq: {
      title: "Data Consulting FAQs",
      items: [
        {
          q: "What does data consulting involve?",
          a: "Data consulting is expert help with how a business should collect, organise and use its data. It usually covers data strategy, data architecture, data engineering and business intelligence. The goal is data that supports better decisions and is ready for analytics and AI.",
        },
        {
          q: "How is data consulting different from data analytics services?",
          a: "Data consulting starts with strategy and architecture, so every pipeline and dashboard is built for a clear business reason. Our Data & Analytics service focuses on running analytics day to day, including predictive models, reporting and ongoing data quality. Many clients start with consulting to set the direction, then rely on Data & Analytics as their needs grow.",
        },
        {
          q: "When should a company bring in data consultants?",
          a: "Common signs include reports that don't agree, unclear ownership of key data, new privacy obligations, or AI projects that stall because the data isn't ready. Outside help is also useful before a major platform change, so the new system doesn't inherit old problems.",
        },
        {
          q: "What should you look for in data advisory services?",
          a: "Look for advisers who start with your business decisions rather than tools, understand the privacy rules in your industry and can work with your existing systems. It also helps if they can support implementation, so the strategy turns into real change.",
        },
        {
          q: "What do you get at the end of a data consulting engagement?",
          a: "You get an assessment of your current data, a data strategy tied to business goals and a target architecture with a phased roadmap. Depending on the scope, you'll also have working pipelines and dashboards for your highest-priority reports.",
        },
      ],
    },
    related: {
      title: "Related Consulting & Services",
      items: [
        {
          name: "Data & Analytics",
          text: "For ongoing analytics, predictive models and reporting support. Visit Data & Analytics.",
          href: "/services/data-analytics",
        },
        {
          name: "AI Consulting",
          text: "Shows where AI can use your data once it's ready.",
          href: "/consulting/ai",
        },
        {
          name: "Cloud Consulting",
          text: "Plans the cloud platforms your data will run on.",
          href: "/consulting/cloud",
        },
        {
          name: "Enterprise Architecture Consulting",
          text: "Designs how data, applications and systems fit together across the business.",
          href: "/consulting/enterprise-architecture",
        },
      ],
    },
    ctaText: "Tell us about your challenge, your goals and where you want your data to take you. We'll help you find the right path forward.",
  },

  {
    slug: "cloud",
    number: "05",
    category: "Cloud Consulting",
    title: "Cloud",
    tagline: "Know what to move, where to run it and what it will cost.",
    h1: "Cloud Consulting That Gets Your Cloud Strategy Right Before You Spend",
    description: "Webisdom's cloud consulting helps businesses decide which workloads belong in the cloud, which provider and setup fit best, and how to move without disrupting operations or overspending. Our consultants weigh cost, security, compliance and performance together, then turn the findings into a phased plan your team can follow. The result is a cloud environment that supports growth and AI, with costs you can predict.",
    overview: {
      title: "Cloud Strategy Consulting That Builds a Stronger Foundation",
      paragraphs: [
        "Many cloud moves start with a migration and only later ask what the cloud was meant to achieve. That's how businesses end up with higher bills, scattered accounts and security gaps nobody planned for. Our cloud strategy consulting starts with your business goals and works back to the right mix of platforms, so every move has a clear purpose.",
        "We combine business thinking, technology expertise and practical execution. Our cloud consultants assess your applications and data, compare providers without favouring any of them, and stay involved while your team or ours carries out the plan.",
      ],
    },
    capabilities: {
      title: "How Our Cloud Consulting Services Can Help",
      intro: "Our cloud consulting services cover the decisions that shape your cloud for years to come.",
    },
    features: [
      {
        title: "Cloud Strategy and Readiness",
        description: "An assessment of your applications, data and skills, with a clear view of what is ready for the cloud and why.",
      },
      {
        title: "Cloud Migration Planning",
        description: "A phased plan for each workload, whether it should be moved as it is, rebuilt, replaced or kept where it is.",
      },
      {
        title: "Cloud Cost Optimisation",
        description: "Reviews of usage, pricing and architecture that cut waste and make monthly cloud bills easier to predict.",
      },
      {
        title: "Cloud Security and Governance",
        description: "Access rules, data residency controls and policies that keep your cloud secure and compliant as it grows.",
      },
    ],
    process: {
      title: "How Our Cloud Consulting Engagements Work",
      steps: [
        {
          title: "1. Assess",
          text: "We review your current infrastructure, applications, costs and compliance needs, and talk to the teams who run them. You get a clear picture of what to move, what to keep and what it will cost.",
        },
        {
          title: "2. Plan",
          text: "We recommend the right provider and setup, whether public, private, hybrid or multi-cloud, and set out a phased migration plan with a business case and owners.",
        },
        {
          title: "3. Guide Delivery",
          text: "We support your team, or our Cloud & Infrastructure team, through each migration wave, then review costs and security once workloads are live.",
        },
      ],
    },
    outcomes: {
      title: "Measurable Outcomes From Cloud Consulting",
      intro: "Every recommendation is tied to a cost, risk or performance target. Typical outcomes include:",
    },
    benefits: [
      "A clear business case for every workload",
      "Lower, more predictable monthly cloud bills",
      "Migrations planned to avoid business downtime",
      "Fewer unused or oversized cloud resources",
      "Security and data residency rules in place",
      "A cloud foundation ready for AI workloads",
    ],
    useCases: [],
    industries: {
      title: "Where Cloud Consulting Fits Best",
      intro: "We help businesses where cloud decisions carry real cost, compliance or uptime risk.",
      items: [
        {
          title: "Fintech and BFSI",
          text: "Banks, lenders and insurers need cloud setups that meet regulatory, data residency and uptime requirements. We help them decide which systems can move, how to keep sensitive data in approved locations and how to stay audit-ready.",
          linkText: "Explore AI for BFSI",
          href: "/industry/bfsi",
        },
        {
          title: "Healthcare",
          text: "Healthcare providers want the flexibility of the cloud without risking patient data. We help them choose compliant platforms, plan migrations around clinical systems and put access controls in place from the start.",
          linkText: "Explore AI for Healthcare",
          href: "/industry/healthcare",
        },
        {
          title: "Growing SaaS and Digital Businesses",
          text: "Fast-growing digital businesses often see cloud costs rise faster than revenue. We help them review their architecture, cut waste and plan for the next stage of growth without a costly rebuild.",
          linkText: "Explore our Digital Engineering service",
          href: "/services/digital-engineering",
        },
      ],
    },
    faq: {
      title: "Cloud Consulting FAQs",
      items: [
        {
          q: "What does cloud consulting involve?",
          a: "Cloud consulting is expert advice on how a business should use cloud computing. It usually covers a readiness assessment, cloud strategy, provider and architecture choices, migration planning, cost optimisation and security. The aim is a cloud setup that supports business goals at a predictable cost.",
        },
        {
          q: "How is cloud consulting different from your Cloud & Infrastructure service?",
          a: "Cloud consulting decides what to move, where to run it and how to govern it. Our Cloud & Infrastructure service carries out the migration and runs the environment afterwards. Many clients use consulting to make the plan and the infrastructure team to deliver it.",
        },
        {
          q: "What is cloud migration consulting?",
          a: "Cloud migration consulting helps you plan a move to the cloud before any workloads are moved. It covers which applications to migrate, the best approach for each one, the order of migration, the expected costs and how to avoid downtime along the way.",
        },
        {
          q: "What should you look for in cloud consultants?",
          a: "Look for consultants who give provider-neutral advice, understand the compliance rules in your industry and plan for costs after migration as well as before it. It also helps if they can support delivery, so the plan doesn't stall once it's approved.",
        },
        {
          q: "What do you get at the end of a cloud consulting engagement?",
          a: "You get an assessment of your current environment, a recommended cloud strategy and architecture, a phased migration plan with costs, and security and governance guidelines. Where it makes sense, the first migration wave is already planned in detail.",
        },
      ],
    },
    related: {
      title: "Related Consulting & Services",
      items: [
        {
          name: "Cloud & Infrastructure",
          text: "Ready to migrate or modernise? Our team carries out and runs the work.",
          href: "/services/cloud-infrastructure",
        },
        {
          name: "Technology Consulting",
          text: "Aligns your wider IT estate and vendor choices with business goals.",
          href: "/consulting/technology",
        },
        {
          name: "Data Consulting",
          text: "Plans how your data will be structured and managed in the cloud.",
          href: "/consulting/data",
        },
        {
          name: "Managed IT Services",
          text: "Keeps your cloud environment running and supported day to day.",
          href: "/consulting/managed-it-services",
        },
      ],
    },
    ctaText: "Tell us about your challenge, your goals and where you want your cloud to take you. We'll help you find the right path forward.",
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
