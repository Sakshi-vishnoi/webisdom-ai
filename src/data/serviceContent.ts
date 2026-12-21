// Full page content for services that have a written content document.
// Add another service here (same shape) and its page uses the new layout.

export type ServiceContent = {
  slug: string;
  h1: string;
  tagline: string;
  intro: string;
  badge: string[];
  approach: { title: string; text: string };
  services: { title: string; intro: string; items: { title: string; text: string }[] };
  process: { title: string; steps: { title: string; text: string }[] };
  outcomes: { title: string; intro: string; items: string[] };
  industries: {
    title: string;
    items: { title: string; text: string; linkText: string; href: string }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  related: { title: string; items: { name: string; text: string; href: string }[] };
  cta: { title: string; text: string; button: string; footerText: string };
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
        href: "/industries/hospitality",
      },
      {
        title: "Fintech",
        text: "Fraud rarely announces itself, and underwriting shouldn't take a week. We build the pattern detection and compliance layers that let fintech teams move faster without taking on extra risk.",
        linkText: "Explore AI for Fintech",
        href: "/industries/bfsi",
      },
      {
        title: "Healthcare",
        text: "There's almost no room for error in healthcare, so our work here focuses on reducing admin load and supporting clinical decisions. Judgement that needs to stay human stays human.",
        linkText: "Explore AI for Healthcare",
        href: "/industries/healthcare",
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
        href: "/services#ai-audit",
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

const serviceContent: Record<string, ServiceContent> = {
  "artificial-intelligence": artificialIntelligence,
};

export default serviceContent;
