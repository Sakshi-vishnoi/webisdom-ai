

export type ServiceContent = {
  slug: string;
  h1: string;
  tagline: string;
  intro: string;
  badge: string[];
  primaryCta?: string;
  secondaryCta?: string;
  approach: { title: string; text: string };
  services: { title: string; intro: string; items: { title: string; text: string }[] };
  process: { title: string; steps: { title: string; text: string }[] };
  outcomes: { title: string; intro: string; items: string[] };
  industries: {
    title: string;
    items: { title: string; text: string; linkText?: string; href?: string }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  related: { title: string; items: { name: string; text: string; href: string }[] };
  cta: { title: string; text: string; button: string; footerText?: string };
};

const artificialIntelligence: ServiceContent = {
  slug: "artificial-intelligence",

  h1: "Artificial Intelligence Services Built Around Your Business",
  tagline: "Built to solve real problems, not to show off what AI can do.",
  intro:
    "Most businesses don't need more AI. They need the right part of it, built for the problem they're dealing with now. Webisdom's artificial intelligence services cover custom models, automated workflows and decision-support systems, each shaped around your data and your industry's rules. If a project won't move a number you already track, we won't build it.",
  badge: ["AI Development", "Intelligent Automation", "Built to Scale"],

  approach: {
    title: "Our Approach to AI Development",
    text: "Some AI development starts with a model and then goes looking for a use case. We start with the use case and work back to whatever technology fits. Sometimes that's a custom build. Sometimes it's automation added to tools you already use, and occasionally it's advice that you aren't ready yet. As an AI development company, this is the only way we work. It takes longer to pitch, but the result is far more likely to still be running in your business a year from now.",
  },

  services: {
    title: "Our AI Development Services",
    intro:
      "Most projects fall into one of these four areas, although the final design always depends on a problem specific to your business.",
    items: [
      {
        title: "Custom AI Models",
        text: "Trained on your data, your edge cases and your idea of a good result, instead of a benchmark dataset built for someone else.",
      },
      {
        title: "Intelligent Process Automation",
        text: "Our AI automation services take over the repetitive parts of your operation, so your team can spend its time on decisions that need a person.",
      },
      {
        title: "Conversational and Language AI",
        text: "Assistants that follow context and tone rather than matching keywords. We build them for customer support, internal tools and anywhere the wording matters.",
      },
      {
        title: "Predictive and Decision Intelligence",
        text: "Models that read your historical data and flag risks and opportunities early, while there's still time to act on them.",
      },
    ],
  },

  process: {
    title: "How Our Artificial Intelligence Services Work",
    steps: [
      {
        title: "1. Discover",
        text: "Before we build anything, we spend time in your systems and data. We map what's possible against what only sounds good in a proposal.",
      },
      {
        title: "2. Build",
        text: "We design, train and test the system against scenarios taken from your real operations. Compliance and security are part of the build from the start.",
      },
      {
        title: "3. Deploy and Support",
        text: "We launch it, then stay involved. We retrain and adjust the system and watch for drift as your business changes around it.",
      },
    ],
  },

  outcomes: {
    title: "Built for Measurable Outcomes",
    intro:
      "A good demo is easy to build. What we care about is whether a number you track moves in the right direction. Typical results include:",
    items: [
      "Fewer manual hours spent on repetitive workflows",
      "Errors caught before they reach a customer",
      "Risks flagged while there's still time to act",
      "Faster responses in customer-facing moments",
      "Senior staff freed from work below their skill level",
      "More output without a matching rise in headcount",
    ],
  },

  industries: {
    title: "Where Our AI Services Make the Biggest Impact",
    items: [
      {
        title: "Hospitality",
        text: "Hotels don't need another chatbot. They need guest communication that runs around the clock and occupancy forecasts that spot a slow week before it arrives.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
      {
        title: "Fintech",
        text: "Fraud rarely announces itself, and underwriting shouldn't take a week. We build the pattern detection and compliance layers that let fintech teams move faster without taking on extra risk.",
        linkText: "Explore AI for Fintech",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "There's almost no room for error in healthcare, so our work here focuses on reducing admin load and supporting clinical decisions. Judgement that needs to stay human stays human.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About Artificial Intelligence Services",
    items: [
      {
        q: "What are artificial intelligence services?",
        a: "In plain terms, it means designing, building and running AI systems aimed at one specific business problem. That could be a custom model, an automated workflow or a decision-support tool. At Webisdom, our AI services cover everything from the first strategy conversation to keeping the system accurate months after launch.",
      },
      {
        q: "What's included when you hire an AI development company?",
        a: "With Webisdom, you get discovery and a close look at your data readiness, model design and training, integration with the systems you already run, and monitoring after launch. We scope every project around the problem in front of us, so there are no fixed packages.",
      },
      {
        q: "Can you automate one workflow without building a custom model?",
        a: "Yes. Some projects are AI automation services for a single process, added to tools your team already uses. We'll recommend the smallest build that solves the problem.",
      },
      {
        q: "How is this different from AI Strategy Consulting?",
        a: "Strategy consulting decides what to build and in what order. Our AI development services are where that plan becomes a working system that has been built, tested and launched.",
      },
      {
        q: "Who should book this service?",
        a: "Teams with a specific, well-understood problem that AI could reasonably fix, such as a manual process that eats hours, a slow decision step or a customer workflow that has outgrown its tools. If you're still deciding whether AI is the right move at all, start with our audit. It's a quicker and cheaper way to find out.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "AI Strategy Consulting",
        text: "The roadmap conversation that usually comes first.",
        href: "/services/ai-strategy-consulting",
      },
      {
        name: "Data & Analytics",
        text: "The foundation every AI model depends on.",
        href: "/services/data-analytics",
      },
      {
        name: "AI Auditing Services",
        text: "An honest view of where AI would help before you commit to a build.",
        href: "/services?section=ai-audit",
      },
    ],
  },

  cta: {
    title: "Ready to Put AI to Work on Your Biggest Problem?",
    text: "Tell us what's slowing your team down. We'll show you where our artificial intelligence services can help, and we'll tell you if they can't.",
    button: "Start a Conversation",
    footerText: "Build what's next with AI.",
  },
};

const intelligentAutomation: ServiceContent = {
  slug: "intelligent-automation",

  h1: "Intelligent AI Automation That Takes Repetitive Work Off Your Team",
  tagline: "Automate the repetitive work so your people can do the rest.",
  intro:
    "Intelligent automation combines AI with workflow automation, so software can read, decide and act on work that used to need a person at every step. Webisdom's AI automation services take over the invoice checks, data entry, approvals and follow-ups that eat up your team's week. They hand that work to systems that get faster and more accurate the more they're used. The result is business automation that copes with messy real-world inputs as well as the clean examples a demo is built on.",
  badge: ["AI Automation", "Workflow Intelligence", "Ready to Scale"],

  approach: {
    title: "AI-Powered Automation Built Around Your Bottlenecks",
    text: "Traditional automation follows fixed rules, and it breaks as soon as reality doesn't. An invoice arrives in a new format, a customer words a request oddly, or an exception turns up that nobody planned for. We build AI-powered automation that handles those exceptions as well. We also start where your team is losing the most hours, which isn't always where automation is easiest to show off.",
  },

  services: {
    title: "Automation Solutions We Build",
    intro:
      "We combine four building blocks, depending on where your operation is losing time.",
    items: [
      {
        title: "Document Intelligence",
        text: "Systems that read invoices, contracts and forms, pull out the details that matter and send them on, so nobody has to retype a field.",
      },
      {
        title: "Workflow Orchestration",
        text: "Approvals, handoffs and follow-ups that move between people and systems on their own. A person is brought in only when there's a real exception.",
      },
      {
        title: "AI Agents and Assistants",
        text: "Agents built for specific tasks. They answer requests, update records and trigger actions in the tools your team already uses every day.",
      },
      {
        title: "Monitoring and Alerting",
        text: "Checks that run around the clock, watch your operations for anything unusual and raise a flag as soon as something drifts off course.",
      },
    ],
  },

  process: {
    title: "How Our AI Automation Process Works",
    steps: [
      {
        title: "1. Map the Work",
        text: "We trace how a process runs today, including the workarounds nobody wrote down. Then we pick the steps where automation saves the most time for the least risk.",
      },
      {
        title: "2. Automate and Train",
        text: "We build the automation, train it on your own documents and edge cases, and run it alongside your team until its decisions match theirs.",
      },
      {
        title: "3. Scale and Tune",
        text: "Once your team trusts it, we extend it to related processes and keep improving accuracy as volumes, formats and rules change.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Intelligent Automation",
    intro:
      "We judge automation on three things: hours saved, errors avoided and time gained. Typical results include:",
    items: [
      "Hundreds of staff hours returned every month",
      "Documents processed in seconds instead of days",
      "Fewer keying and reconciliation errors",
      "Operations that keep running through peaks and after hours",
      "Faster approvals and customer turnaround",
      "Lower cost per transaction as volume grows",
    ],
  },

  industries: {
    title: "Where Business Automation Services Make the Biggest Impact",
    items: [
      {
        title: "Fintech",
        text: "Onboarding paperwork, KYC document checks and reconciliation are high-volume, rule-heavy and closely audited. That makes them a strong fit for automation that keeps a full record of every decision.",
        linkText: "Explore AI for Fintech",
        href: "/industry/bfsi",
      },
      {
        title: "Hospitality",
        text: "Reservations, guest requests and back-of-house coordination create a steady stream of small tasks. Automating them gives front-desk and operations staff more time for the guests in front of them.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
      {
        title: "Customer Support Operations",
        text: "Ticket triage, routing and first-response drafts are some of the quickest wins in any industry, because the volume is steady and the patterns are easy to learn.",
        linkText: "Explore our AI development services",
        href: "/services/artificial-intelligence",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About AI Automation",
    items: [
      {
        q: "What is intelligent automation?",
        a: "Intelligent automation combines AI with process automation, so software can handle tasks that involve reading, judgement and variation, not only fixed rules. It covers document processing, decision routing and AI agents that work across your existing systems.",
      },
      {
        q: "What do AI automation services include?",
        a: "A typical engagement covers process discovery, building and training the automation on your real data, connecting it to your current tools and monitoring it after launch. We scope each process separately, so you pay for the workflows that matter to you and not for a bundle you won't use.",
      },
      {
        q: "How is AI-powered automation different from RPA?",
        a: "Robotic process automation (RPA) repeats fixed clicks and keystrokes, and it stops when a format changes. AI-powered automation can read unstructured documents, understand what a request means and adjust when inputs vary.",
      },
      {
        q: "Who are business automation services best suited for?",
        a: "Teams that run high-volume, repetitive processes such as finance operations, onboarding, support and back-office coordination, where delays and manual errors cost money. If a task is rare or highly custom, it usually isn't the best place to start.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Artificial Intelligence",
        text: "Custom models and decision systems for processes that need more than automation.",
        href: "/services/artificial-intelligence",
      },
      {
        name: "AI Strategy Consulting",
        text: "Helps you decide which processes to automate first, and in what order.",
        href: "/services/ai-strategy-consulting",
      },
      {
        name: "AI Auditing Services",
        text: "A quick, honest check of where automation would pay off before you commit budget.",
        href: "/services?section=ai-audit",
      },
    ],
  },

  cta: {
    title: "Ready to Hand Your Repetitive Work to AI Automation?",
    text: "Tell us which process takes up most of your team's time. We'll show you how our automation solutions could handle it and what it would take to get started.",
    button: "Start a Conversation",
  },
};

const dataAnalytics: ServiceContent = {
  slug: "data-analytics",

  h1: "Data Analytics Services Your Team Can Trust",
  tagline: "Turn scattered data into decisions your team can act on.",
  intro:
    "Data analytics means collecting, cleaning and analysing your business data so decisions rest on evidence rather than instinct. Webisdom's data analytics services connect the spreadsheets, systems and databases that never quite agree, then turn them into dashboards, forecasts and insights your team can use the same day. Good analytics is also the foundation every reliable AI model is built on, so we treat it as a discipline of its own.",
  badge: ["Analytics", "Data Engineering", "Decision Intelligence"],

  approach: {
    title: "Data Analytics Built Around Your Decisions",
    text: "Most businesses already have more data than they can use. The real problem is usually that nobody agrees on which number is right. As a data analytics company, we start with the decisions your leaders make each week and work back to the data those decisions need. You end up with fewer, better metrics that people open and trust, instead of a pile of dashboards nobody checks.",
  },

  services: {
    title: "Our Data Analytics Solutions",
    intro:
      "Four layers turn raw records into something your leadership team can act on.",
    items: [
      {
        title: "Data Pipelines and Warehousing",
        text: "Automated flows that bring data from every source into one clean, governed place your whole team can query.",
      },
      {
        title: "Dashboards and Reporting",
        text: "Live views of the numbers that matter, designed for the people reading them rather than the people who built them.",
      },
      {
        title: "Predictive Analytics",
        text: "Models that use your history to forecast demand, churn and risk early enough for you to change the outcome.",
      },
      {
        title: "Data Quality and Governance",
        text: "Rules, ownership and checks that keep your numbers consistent, secure and ready for audit long after launch.",
      },
    ],
  },

  process: {
    title: "How Our Data Analysis Services Work",
    steps: [
      {
        title: "1. Connect",
        text: "We list your data sources, fix gaps and duplicates, and link everything into a single reliable foundation. Every team then works from the same figures.",
      },
      {
        title: "2. Analyse",
        text: "Our analysts work through the data with the questions you care about in mind. What they find becomes dashboards, forecasts and clear recommendations.",
      },
      {
        title: "3. Embed",
        text: "We build the insights into the tools and meetings your team already uses. Then we train your people to read the numbers and question them on their own.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Better Analytics",
    intro:
      "Good analytics shows up in better decisions, so that's where we measure it. Typical results include:",
    items: [
      "One trusted source in place of conflicting spreadsheets",
      "Reporting cycles cut from weeks to hours",
      "Shifts in demand and revenue spotted before competitors see them",
      "Less time spent hunting for and cleaning data",
      "Early warning of churn and risk, while there's still time to act",
      "A shared, evidence-based view for leadership",
    ],
  },

  industries: {
    title: "Where Better Data Makes the Biggest Difference",
    items: [
      {
        title: "Healthcare",
        text: "Patient flow, missed appointments and resource use all leave a data trail. Analytics turns that trail into staffing and scheduling decisions that cut waiting times without lowering standards of care or privacy.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Hospitality",
        text: "Occupancy, pricing and guest feedback rarely sit in the same system. Bringing them together lets properties adjust rates, staffing and service before a quiet week turns into a lost one.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
      {
        title: "Executive Reporting and Performance Tracking",
        text: "In every industry, leadership teams lose hours each month reconciling reports. Our data analysis services replace that work with a single governed dashboard and numbers everyone already agrees on.",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About Data Analytics",
    items: [
      {
        q: "What is data analytics?",
        a: "Data analytics is the process of collecting, cleaning and analysing business data to find patterns, explain what happened and predict what comes next. It ranges from basic reports and dashboards to forecasting models that feed into planning.",
      },
      {
        q: "What do data analytics services include?",
        a: "A typical engagement covers an audit of your data sources, building pipelines and a central warehouse, designing dashboards and adding predictive models where they pay off. We scope our data analytics solutions to each business, so you only pay for the layers you need.",
      },
      {
        q: "What should I look for in a data analytics company?",
        a: "Look for a team that starts with your business questions rather than the tools, cleans and governs your data before building dashboards, and trains your people to use the results. That's how we run every project at Webisdom.",
      },
      {
        q: "How is Data & Analytics different from Artificial Intelligence services?",
        a: "Data & Analytics prepares and interprets your data so you understand your business. Our Artificial Intelligence service builds on that foundation to create systems that make or automate decisions. Most AI projects run more smoothly when the analytics work comes first.",
      },
      {
        q: "Who is this service best suited for?",
        a: "Any business that makes regular decisions using several data sources, especially teams stuck reconciling spreadsheets or waiting days for reports. If your data is already clean and centralised, you may be ready to move straight to AI development.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Artificial Intelligence",
        text: "Builds models and decision systems on a strong data foundation.",
        href: "/services/artificial-intelligence",
      },
      {
        name: "AI Strategy Consulting",
        text: "Sets the roadmap that shows which data to invest in first.",
        href: "/services/ai-strategy-consulting",
      },
      {
        name: "Intelligent Automation",
        text: "Puts your clean, connected data to work in automated workflows.",
        href: "/services/intelligent-automation",
      },
    ],
  },

  cta: {
    title: "Ready to Make Decisions From Data Your Team Trusts?",
    text: "Tell us which numbers your team argues about most. We'll show you how to bring them into one source everyone can rely on.",
    button: "Start a Conversation",
  },
};

const customerExperience: ServiceContent = {
  slug: "customer-experience",

  h1: "Customer Experience Services That Keep Customers Coming Back",
  tagline: "Make every interaction easier for your customers and your team.",
  intro:
    "Customer experience is the sum of every interaction someone has with your business, from their first search to their fifth support ticket. Webisdom's customer experience services use AI, analytics and careful design to make those interactions faster, more personal and more consistent across every channel. Customers get what they need without repeating themselves, and your teams can finally see the whole journey in one place.",
  badge: ["Customer Experience", "Personalisation", "Ready to Scale"],

  approach: {
    title: "Customer Experience Management Built Around Real Moments",
    text: "Many programmes start with a tool and end with a dashboard nobody acts on. We start with the moments where customers get stuck, wait too long or quietly leave, and work outward from there. Every change we make is tied to a moment you can name, so the improvement shows up in how customers feel as well as in your satisfaction score.",
  },

  services: {
    title: "Our Customer Engagement Solutions",
    intro:
      "We usually improve the experience in four ways, for your customers and for the teams who serve them.",
    items: [
      {
        title: "Conversational Support",
        text: "Assistants that answer real questions at any hour and pass the conversation to a person, with full context, when it matters.",
      },
      {
        title: "Personalisation Engines",
        text: "Recommendations and messages that adapt to each customer's behaviour, so nobody receives content meant for someone else.",
      },
      {
        title: "Journey Analytics",
        text: "A connected view of every touchpoint that shows where customers hesitate, drop off or come back happier.",
      },
      {
        title: "Feedback Intelligence",
        text: "AI that reads reviews, surveys and support chats at scale and turns scattered comments into clear priorities.",
      },
    ],
  },

  process: {
    title: "How Our Customer Experience Services Work",
    steps: [
      {
        title: "1. Listen",
        text: "We collect what customers are already telling you through reviews, tickets, calls and behaviour data. Then we pinpoint the moments that cost you the most goodwill.",
      },
      {
        title: "2. Redesign",
        text: "We rework those moments with the right mix of automation, personalisation and human handoff. Changes are tested on a small group of customers before a full rollout.",
      },
      {
        title: "3. Measure and Refine",
        text: "We track how customers respond, keep improving what works and extend the changes to more channels and touchpoints over time.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results Your Customers Will Notice",
    intro:
      "A better experience should show up in the numbers your leadership already tracks. Typical results include:",
    items: [
      "Higher satisfaction and Net Promoter Scores",
      "Common questions answered without a long wait",
      "Fewer repeat contacts about the same issue",
      "More repeat purchases and higher customer lifetime value",
      "Support teams freed up for complex conversations",
      "One view of the customer for every team",
    ],
  },

  industries: {
    title: "Where Digital Customer Experience Makes the Biggest Difference",
    items: [
      {
        title: "Hospitality",
        text: "Guests judge a stay by small moments, like how quickly a request is answered and whether the room is ready the way they expected. Personalised service that's available around the clock keeps those moments smooth from booking to checkout.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
      {
        title: "Healthcare",
        text: "Patients want clear communication and short waits, especially when they're anxious. Digital tools handle reminders, questions and follow-ups, so staff can focus on care.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Customer Support and Service Operations",
        text: "In every industry, support is where customers decide how they feel about you. Our customer engagement solutions handle routine requests through smarter routing and self-service, which leaves your agents time for the difficult ones.",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About Customer Experience",
    items: [
      {
        q: "What is customer experience?",
        a: "Customer experience is how people see your business across every interaction, from discovering you to buying, getting support and coming back. It affects loyalty, referrals and revenue more than any single campaign or feature.",
      },
      {
        q: "What do customer experience services include?",
        a: "A typical engagement covers research into your customer journeys, a redesign of the moments that cause the most friction, and the AI and analytics tools that keep them running well. We scope our customer experience management work to your business, so you invest only in the touchpoints that matter most.",
      },
      {
        q: "How is Customer Experience different from Intelligent Automation?",
        a: "This service focuses on what the customer sees and feels, such as faster answers and more personal service. Intelligent Automation focuses on the back-office work behind it. The two often work together, because smooth operations tend to produce smooth experiences.",
      },
      {
        q: "Who is digital customer experience work best suited for?",
        a: "Businesses with large customer volumes, several contact channels or rising support costs, where inconsistent service is starting to hurt retention. If you have a small number of customers and mostly personal relationships, simpler changes may help more at first.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Intelligent Automation",
        text: "Speeds up the operations behind every promise you make to customers.",
        href: "/services/intelligent-automation",
      },
      {
        name: "Data & Analytics",
        text: "Provides the customer data that personalisation depends on.",
        href: "/services/data-analytics",
      },
      {
        name: "Artificial Intelligence",
        text: "Builds the custom models behind smarter assistants and recommendations.",
        href: "/services/artificial-intelligence",
      },
    ],
  },

  cta: {
    title: "Ready to Give Your Customers a Better Experience?",
    text: "Tell us where your customers get stuck most often. We'll show you what to fix first and how we would go about it.",
    button: "Start a Conversation",
  },
};

const cloudInfrastructure: ServiceContent = {
  slug: "cloud-infrastructure",

  h1: "Cloud Computing Services That Scale With Your Business",
  tagline: "Infrastructure that grows with you instead of holding you back.",
  intro:
    "Cloud computing services cover the design, migration and ongoing management of the servers, networks and systems your business runs on, so your platforms stay fast, secure and affordable as they grow. Webisdom's cloud services help companies move off expensive, ageing infrastructure onto environments built for their real traffic patterns and compliance needs. The result is cloud infrastructure your team no longer has to worry about, because it was built for growth before growth became a problem.",
  badge: ["Cloud", "Infrastructure", "Ready to Scale"],

  approach: {
    title: "Cloud Infrastructure Designed Around Your Workloads",
    text: "Many cloud projects simply move the same problems to a more expensive address. We start by understanding your workloads, traffic patterns and cost drivers. Then we design cloud solutions around them, rather than reaching for whichever setup is easiest to sell. You get infrastructure sized for what your business needs, with room to grow and no need for a rebuild in eighteen months.",
  },

  services: {
    title: "Our Cloud Infrastructure Services",
    intro:
      "We usually work in four areas, and they're often combined into a single migration or modernisation project.",
    items: [
      {
        title: "Cloud Migration",
        text: "Moving workloads from on-premise or outdated setups to modern cloud infrastructure, with as little disruption to daily operations as possible.",
      },
      {
        title: "Infrastructure as Code",
        text: "Environments defined in version-controlled code, so setting them up is repeatable, auditable and no longer dependent on one person's memory.",
      },
      {
        title: "Cost and Performance Optimisation",
        text: "Right-sizing resources and removing waste, so your cloud bill reflects what you use rather than what someone provisioned once and forgot about.",
      },
      {
        title: "Security and Compliance Architecture",
        text: "Network segmentation, access controls and monitoring built to meet your industry's regulatory requirements from day one.",
      },
    ],
  },

  process: {
    title: "How Our Cloud Computing Services Work",
    steps: [
      {
        title: "1. Assess",
        text: "We map your current infrastructure, workloads and spending. Then we flag what's safe to move as it is and what needs redesigning first.",
      },
      {
        title: "2. Migrate and Modernise",
        text: "We move workloads in planned stages and test at every step. Along the way, we rebuild the parts worth improving instead of carrying every old problem across.",
      },
      {
        title: "3. Operate and Optimise",
        text: "After launch, we keep monitoring performance, cost and security, and adjust the environment as usage and business needs change.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Better Cloud Infrastructure",
    intro:
      "Good infrastructure work shows up in your uptime, your speed and your monthly bill. Typical results include:",
    items: [
      "Lower cloud spend through right-sized resources",
      "Less downtime during peak traffic",
      "Provisioning time cut from weeks to hours",
      "Stronger protection against common attack paths",
      "Simpler audits with compliance controls built in",
      "Capacity that scales automatically as demand grows",
    ],
  },

  industries: {
    title: "Where Our Cloud Solutions Make the Biggest Impact",
    items: [
      {
        title: "Fintech",
        text: "Financial platforms need infrastructure that meets strict regulatory and uptime requirements without costs climbing as transaction volumes grow. We design for both from the start.",
        linkText: "Explore AI for Fintech",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "Patient data needs strong access controls, encryption and audit trails built in from the beginning, rather than added after a compliance review finds the gap.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Growing SaaS and Enterprise Platforms",
        text: "Fast-growing platforms can outgrow their original infrastructure almost overnight. Our cloud infrastructure services prepare you for the next stage of growth before it turns into an outage.",
        linkText: "Explore our digital engineering services",
        href: "/services/digital-engineering",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About Cloud Computing Services",
    items: [
      {
        q: "What are cloud computing services?",
        a: "Cloud computing services cover designing, migrating and managing the servers, networks and storage a business runs its software on, usually on platforms such as AWS, Azure or Google Cloud. They include everything from the first migration to ongoing performance and cost management.",
      },
      {
        q: "What do your cloud infrastructure services include?",
        a: "A typical engagement covers an assessment of your current environment, a staged migration plan, moving and testing workloads, and monitoring and cost controls after launch. We scope the work around your systems rather than a fixed migration template.",
      },
      {
        q: "How is Cloud & Infrastructure different from Digital Engineering?",
        a: "Cloud & Infrastructure covers the servers, networks and environments your software runs on. Digital Engineering covers building and modernising the software itself. Clients often use both, because new software runs best on infrastructure designed to support it.",
      },
      {
        q: "Who are cloud solutions best suited for?",
        a: "Businesses facing rising cloud costs, outgrowing their current setup, preparing for a compliance audit or still running critical systems on ageing on-premise hardware. If your current setup is stable and cost-efficient, a lighter optimisation review may be all you need.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Digital Engineering",
        text: "Builds and modernises the software that runs on this infrastructure.",
        href: "/services/digital-engineering",
      },
      {
        name: "Intelligent Automation",
        text: "Automates the operational tasks that keep infrastructure running smoothly.",
        href: "/services/intelligent-automation",
      },
      {
        name: "AI Auditing Services",
        text: "An honest first look at where your infrastructure costs and risks sit.",
        href: "/services?section=ai-audit",
      },
    ],
  },

  cta: {
    title: "Ready for Cloud Infrastructure That Keeps Up With You?",
    text: "Tell us where your current setup is costing you time or money. We'll show you where our cloud services can help first.",
    button: "Start a Conversation",
  },
};

const digitalEngineering: ServiceContent = {
  slug: "digital-engineering",

  h1: "Digital Engineering for Software That Keeps Up With Your Business",
  tagline: "Engineer platforms that scale, integrate and stay easy to change.",
  intro:
    "Digital engineering is the work of designing, building and modernising the software a business runs on, using cloud-native architecture, APIs and automated delivery pipelines. Webisdom's digital engineering services help companies move off slow, fragile legacy systems onto secure platforms that release faster, cost less to run and are ready for AI and analytics. Whether you need a new product built or an old one rescued, we deliver working software in short cycles, so you see progress from the first sprint.",
  badge: ["Engineering", "Cloud-Native", "Ready to Scale"],

  approach: {
    title: "Digital Engineering Designed for Change",
    text: "Most software problems go back to decisions made for last year's needs that nobody revisited. As a digital engineering company, we design for change from the start, with modular services, documented APIs and automated tests. Adding a feature or swapping a vendor then becomes a routine sprint instead of a rebuild. We also plan the migration path before we write any code, so your operations keep running while the platform improves underneath them.",
  },

  services: {
    title: "Our Digital Engineering Services",
    intro:
      "We offer four engineering capabilities and use them alone or together, depending on where your platform is today.",
    items: [
      {
        title: "Cloud-Native Platforms",
        text: "Microservices and containers on AWS, Azure or Google Cloud, designed to scale automatically and recover from failures.",
      },
      {
        title: "Legacy Modernisation",
        text: "Phased migration of monoliths and on-premise systems to modern architecture, without a big-bang cutover or long downtime.",
      },
      {
        title: "APIs and Integration",
        text: "REST and event-driven APIs that connect your CRM, ERP, payments and partner systems, so nobody has to export data by hand.",
      },
      {
        title: "DevOps and Quality Engineering",
        text: "CI/CD pipelines, infrastructure as code and automated testing that make frequent, low-risk releases the normal way of working.",
      },
    ],
  },

  process: {
    title: "How Our Digital Engineering Process Works",
    steps: [
      {
        title: "1. Architect",
        text: "We assess your current systems, dependencies and technical debt. Then we define a target architecture and a release plan that ships useful software within the first few weeks.",
      },
      {
        title: "2. Engineer",
        text: "Small teams build in two-week sprints, with code review, automated tests and security scanning from the first commit. At the end of every sprint, you review working software rather than a status report.",
      },
      {
        title: "3. Launch and Evolve",
        text: "We go live through staged rollouts with monitoring and alerts in place. After launch, we track performance and cloud costs so the platform keeps improving.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Results From Better Engineering",
    intro:
      "Good engineering shows up as faster releases, fewer incidents and lower running costs. Typical results include:",
    items: [
      "Releases moved from quarterly to weekly",
      "Less unplanned downtime and fewer production incidents",
      "Lower cloud and maintenance costs over time",
      "Traffic spikes handled without manual effort",
      "Security checks built into every release",
      "Systems ready for AI and analytics add-ons",
    ],
  },

  industries: {
    title: "Where Digital Engineering Makes the Biggest Impact",
    items: [
      {
        title: "Fintech",
        text: "Payments, lending and onboarding platforms have to be fast, secure and traceable. We build them with audit trails, encryption and access controls designed for standards such as PCI DSS, so new products launch without compliance rework.",
        linkText: "Explore AI for Fintech",
        href: "/industry/bfsi",
      },
      {
        title: "Hospitality",
        text: "Booking engines, property management systems, channel managers and guest apps often sit in separate silos. Connecting them through APIs gives guests one smooth journey and gives staff a single, accurate view of availability and requests.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
      {
        title: "Legacy System Modernisation",
        text: "In every industry, the oldest system is often the one everything else depends on. We replace it in stages, moving one function at a time to a modern service, so the business never has to stop while the rebuild happens.",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About Digital Engineering",
    items: [
      {
        q: "What is digital engineering?",
        a: "It's the practice of building and modernising software platforms using cloud infrastructure, APIs, automation and modern development methods. It covers architecture, development, integration, testing and the ongoing running of the systems a business depends on.",
      },
      {
        q: "What do digital engineering services include?",
        a: "Typical projects include architecture design, platform and application development, legacy modernisation, system integration and DevOps setup with automated testing and deployment. We scope each project around your goals, and the first working release usually arrives within weeks rather than months.",
      },
      {
        q: "How is Digital Engineering different from Artificial Intelligence services?",
        a: "This service builds the platforms, integrations and infrastructure your software runs on. Our Artificial Intelligence service adds models and automation on top of that foundation. AI works best on stable, well-connected systems, so engineering work often comes first.",
      },
      {
        q: "Who should hire a digital engineering company?",
        a: "Businesses that are outgrowing legacy systems, launching a new digital product, struggling with slow releases or preparing their platforms for AI. If your systems are stable and meet your needs, targeted improvements may serve you better than a full rebuild.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Artificial Intelligence",
        text: "Adds intelligent features to the platforms we engineer.",
        href: "/services/artificial-intelligence",
      },
      {
        name: "Data & Analytics",
        text: "Turns the data your new systems generate into decisions.",
        href: "/services/data-analytics",
      },
      {
        name: "Intelligent Automation",
        text: "Connects modern systems to automated workflows across your operations.",
        href: "/services/intelligent-automation",
      },
    ],
  },

  cta: {
    title: "Ready to Modernise the Systems Your Business Runs On?",
    text: "Tell us which system is slowing your team down. We'll show you how we would rebuild or replace it, one stage at a time.",
    button: "Start a Conversation",
  },
};

const aiStrategyConsulting: ServiceContent = {
  slug: "ai-strategy-consulting",

  h1: "AI Strategy Consulting That Turns Ambition Into a Roadmap",
  tagline: "A roadmap before a rollout, built for what your business needs next.",
  intro:
    "Most AI projects that fail don't fail on the technology. They fail on order: the business builds before it plans. Webisdom's AI Strategy Consulting turns a loose goal like \"use more AI\" into a prioritised roadmap backed by evidence, so every dollar you spend on development has a clear reason behind it. It's enterprise AI strategy based on your data, your industry's constraints and what your team can realistically deliver.",
  badge: ["Strategy", "Roadmapping", "Enterprise-Ready"],

  approach: {
    title: "An AI Strategy Built Around Your Constraints",
    text: "Plenty of firms sell AI strategy as a slide deck of frameworks that would fit any business in any industry. That's why so few of those decks get used. We start somewhere else. Each strategy session begins with your audit findings, the state of your data and the regulations that apply to your sector. What comes out is a plan your team can run, instead of a best-case theory that fades after the next meeting.",
  },

  services: {
    title: "What Our Artificial Intelligence Strategy Consulting Covers",
    intro:
      "Strategy work has four parts, and they need to fit together before any build starts.",
    items: [
      {
        title: "Use Case Prioritisation",
        text: "A ranked shortlist of AI opportunities, scored on feasibility, cost and business impact. Your first project is then the one most likely to prove its value quickly.",
      },
      {
        title: "Data and Infrastructure Readiness Planning",
        text: "A clear picture of what your current systems can support today, what needs work first and a realistic timeline for closing the gap.",
      },
      {
        title: "Risk and Compliance Mapping",
        text: "The regulatory and operational risks for your industry, written into the roadmap from the start rather than added as a checklist at the end.",
      },
      {
        title: "Phased Rollout Planning",
        text: "A staged implementation plan with a success metric for each phase. Problems show up early, while they're cheap to fix, instead of after a full rollout.",
      },
    ],
  },

  process: {
    title: "How Our AI Strategy Consulting Process Works",
    steps: [
      {
        title: "1. Synthesise",
        text: "We take your audit findings, or run a short audit if you haven't had one, and turn them into a shortlist of AI use cases ranked for your business.",
      },
      {
        title: "2. Stress-Test",
        text: "We test each shortlisted use case against your data readiness, compliance requirements and team capacity. Anything your team can't deliver stays off the final roadmap.",
      },
      {
        title: "3. Deliver the Roadmap",
        text: "You get a phased plan with milestones, resourcing needs and success metrics. Hand it to your internal team, or move straight into development with ours.",
      },
    ],
  },

  outcomes: {
    title: "Measurable Outcomes From Your AI Strategy",
    intro:
      "A strategy engagement should change what you build next. A document that sits untouched in a shared drive doesn't count. Typical results include:",
    items: [
      "Less money spent on the wrong AI use case",
      "A shorter path from idea to working prototype",
      "Compliance risks found before development begins",
      "Leadership aligned around one prioritised roadmap",
      "Less rework caused by unclear early scoping",
      "A measurable success metric for every AI investment",
    ],
  },

  industries: {
    title: "Where Enterprise AI Strategy Makes the Biggest Difference",
    items: [
      {
        title: "Fintech",
        text: "Financial institutions bring us in before they commit budget to a build. In fintech, a wrong first move carries regulatory consequences as well as wasted spend.",
        linkText: "Explore AI for Fintech",
        href: "/industry/bfsi",
      },
      {
        title: "Healthcare",
        text: "In healthcare, strategy means putting clinical, administrative and compliance priorities in the right order from the start. Adding AI to a live clinical workflow later costs far more than planning for it up front.",
        linkText: "Explore AI for Healthcare",
        href: "/industry/healthcare",
      },
      {
        title: "Hospitality",
        text: "Hospitality groups usually come to us with more AI ideas than budget. Our job is to narrow that list to the two or three that will move occupancy or guest satisfaction numbers.",
        linkText: "Explore AI for Hospitality",
        href: "/industry/hospitality",
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions About AI Strategy Consulting",
    items: [
      {
        q: "What is AI Strategy Consulting?",
        a: "It's the planning stage between deciding you want AI and building it. It covers use case prioritisation, a data readiness assessment, compliance mapping and a phased rollout plan, all specific to your business.",
      },
      {
        q: "What does an AI strategy engagement include?",
        a: "A typical engagement has three stages: a review of where you are now, stress-testing of the shortlisted use cases against real constraints, and a phased roadmap with milestones and success metrics for each stage. Most engagements take a few weeks rather than months.",
      },
      {
        q: "How is artificial intelligence strategy consulting different from your Artificial Intelligence services?",
        a: "Strategy consulting decides what to build and in what order, before development starts. Our Artificial Intelligence service is where that roadmap becomes a working system that is built, tested and deployed.",
      },
      {
        q: "Who is enterprise AI strategy consulting best suited for?",
        a: "Organisations that want to use AI but don't have a clear starting point, and teams that tried building without a plan and want their next move to stick. If you already know exactly what you want built, you may be ready to go straight to development.",
      },
    ],
  },

  related: {
    title: "Related Services",
    items: [
      {
        name: "Artificial Intelligence",
        text: "Where a finished roadmap is built, tested and deployed.",
        href: "/services/artificial-intelligence",
      },
      {
        name: "AI Auditing Services",
        text: "The diagnostic that most strategy engagements build on.",
        href: "/services?section=ai-audit",
      },
      {
        name: "Data & Analytics",
        text: "The infrastructure work a strategy roadmap often depends on.",
        href: "/services/data-analytics",
      },
    ],
  },

  cta: {
    title: "Ready to Build an AI Strategy Your Team Can Deliver?",
    text: "Tell us what you want AI to do for your business. We'll help you work out what to build first, what to leave for later and what to skip.",
    button: "Start a Conversation",
    footerText: "Build what's next with AI.",
  },
};

const serviceContent: Record<string, ServiceContent> = {
  "artificial-intelligence": artificialIntelligence,
  "intelligent-automation": intelligentAutomation,
  "data-analytics": dataAnalytics,
  "customer-experience": customerExperience,
  "cloud-infrastructure": cloudInfrastructure,
  "digital-engineering": digitalEngineering,
  "ai-strategy-consulting": aiStrategyConsulting,
};

export default serviceContent;
