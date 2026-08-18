import {
  Landmark,
  HeartPulse,
  ShoppingBag,
  Car,
  GraduationCap,
  Building2,
  Home,
  Truck,
  Hotel,
  Rocket,
} from "lucide-react";

export interface IndustryData {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: any;
  challenges: string[];
  solutions: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  benefits: string[];
  useCases: string[];
}

const industriesData: IndustryData[] = [
  {
    slug: "bfsi",
    number: "01",
    title: "BFSI",
    shortTitle: "Banking, Financial Services & Insurance",
    tagline: "Build smarter, more secure financial experiences.",
    description:
      "Transform banking, financial services, and insurance operations with AI, automation, data, and modern digital technologies designed for secure and intelligent financial ecosystems.",
    icon: Landmark,

    challenges: [
      "Legacy financial systems",
      "Increasing regulatory requirements",
      "Fraud and security risks",
      "Complex customer journeys",
      "Manual operational processes",
      "Fragmented financial data",
    ],

    solutions: [
      "AI-powered customer experiences",
      "Intelligent document processing",
      "Fraud and risk analytics",
      "Process automation",
      "Digital banking platforms",
      "Data and business intelligence",
    ],

    capabilities: [
      {
        title: "AI & Intelligent Automation",
        description:
          "Automate financial workflows and use AI to improve productivity, decision-making, and customer experiences.",
      },
      {
        title: "Risk & Fraud Intelligence",
        description:
          "Analyze transactions, customer behavior, and operational data to identify risks and suspicious activity.",
      },
      {
        title: "Digital Financial Experiences",
        description:
          "Create seamless digital experiences for banking, insurance, lending, and financial services customers.",
      },
      {
        title: "Document Intelligence",
        description:
          "Process financial documents, forms, applications, and KYC information using intelligent automation.",
      },
    ],

    benefits: [
      "Improve customer experience",
      "Reduce operational costs",
      "Strengthen security",
      "Accelerate financial processes",
      "Improve decision-making",
      "Increase operational efficiency",
    ],

    useCases: [
      "KYC automation",
      "Loan processing",
      "Fraud detection",
      "Insurance claims",
      "Customer analytics",
      "Financial reporting",
    ],
  },

  {
    slug: "healthcare",
    number: "02",
    title: "Healthcare",
    shortTitle: "Healthcare & Life Sciences",
    tagline: "Make healthcare more connected, intelligent, and accessible.",
    description:
      "Use AI, automation, data, and digital platforms to improve healthcare operations, patient experiences, clinical workflows, and organizational efficiency.",
    icon: HeartPulse,

    challenges: [
      "Fragmented healthcare data",
      "Administrative workload",
      "Complex patient journeys",
      "Manual documentation",
      "Operational inefficiencies",
      "Growing demand for digital healthcare",
    ],

    solutions: [
      "Patient engagement platforms",
      "Healthcare automation",
      "AI-powered assistants",
      "Document intelligence",
      "Healthcare analytics",
      "Digital workflow platforms",
    ],

    capabilities: [
      {
        title: "Patient Experience",
        description:
          "Create connected digital experiences that make appointments, communication, and healthcare interactions easier.",
      },
      {
        title: "Healthcare Automation",
        description:
          "Automate repetitive administrative workflows and reduce manual effort across healthcare operations.",
      },
      {
        title: "Healthcare Intelligence",
        description:
          "Turn healthcare data into actionable insights for operational and strategic decision-making.",
      },
      {
        title: "Digital Health Platforms",
        description:
          "Build scalable digital platforms that connect patients, providers, workflows, and information.",
      },
    ],

    benefits: [
      "Improve patient experience",
      "Reduce administrative workload",
      "Increase operational efficiency",
      "Improve data accessibility",
      "Enable faster decision-making",
      "Scale digital healthcare services",
    ],

    useCases: [
      "Patient engagement",
      "Appointment automation",
      "Healthcare analytics",
      "Medical document processing",
      "Support automation",
      "Digital health platforms",
    ],
  },

  {
    slug: "retail",
    number: "03",
    title: "Retail",
    shortTitle: "Retail & Consumer",
    tagline: "Create smarter retail experiences from discovery to delivery.",
    description:
      "Help retailers use AI, data, automation, and digital platforms to understand customers, optimize operations, and deliver personalized experiences.",
    icon: ShoppingBag,

    challenges: [
      "Changing customer expectations",
      "Inventory complexity",
      "Customer retention",
      "Fragmented customer data",
      "Operational inefficiencies",
      "Competitive digital markets",
    ],

    solutions: [
      "AI customer intelligence",
      "Personalized recommendations",
      "Retail analytics",
      "Inventory intelligence",
      "Customer support automation",
      "Digital commerce platforms",
    ],

    capabilities: [
      {
        title: "Customer Intelligence",
        description:
          "Understand customer behavior and preferences to create more relevant retail experiences.",
      },
      {
        title: "Retail Automation",
        description:
          "Automate repetitive retail processes across customer service, operations, and commerce.",
      },
      {
        title: "Data & Analytics",
        description:
          "Transform sales, customer, and operational data into actionable retail intelligence.",
      },
      {
        title: "Digital Commerce",
        description:
          "Build connected digital experiences across websites, applications, and customer touchpoints.",
      },
    ],

    benefits: [
      "Improve customer engagement",
      "Increase operational efficiency",
      "Improve personalization",
      "Optimize inventory",
      "Increase customer retention",
      "Enable data-driven decisions",
    ],

    useCases: [
      "Product recommendations",
      "Customer analytics",
      "Inventory management",
      "Retail chatbots",
      "Demand forecasting",
      "Digital commerce",
    ],
  },

  {
    slug: "automotive",
    number: "04",
    title: "Automotive",
    shortTitle: "Automotive & Mobility",
    tagline: "Drive the next generation of connected mobility.",
    description:
      "Enable automotive organizations to modernize operations, improve customer experiences, and build intelligent connected mobility solutions.",
    icon: Car,

    challenges: [
      "Complex supply chains",
      "Connected vehicle ecosystems",
      "Changing customer expectations",
      "Manufacturing complexity",
      "Large operational datasets",
      "Legacy technology",
    ],

    solutions: [
      "Connected mobility platforms",
      "AI-powered analytics",
      "Manufacturing automation",
      "Customer intelligence",
      "Supply chain analytics",
      "Digital automotive experiences",
    ],

    capabilities: [
      {
        title: "Connected Mobility",
        description:
          "Build intelligent digital experiences connecting vehicles, customers, services, and operational systems.",
      },
      {
        title: "Manufacturing Intelligence",
        description:
          "Use AI and analytics to improve production visibility, quality, and operational efficiency.",
      },
      {
        title: "Supply Chain Intelligence",
        description:
          "Improve visibility across suppliers, logistics, inventory, and automotive operations.",
      },
      {
        title: "Customer Experience",
        description:
          "Create personalized digital experiences across vehicle sales, servicing, and ownership journeys.",
      },
    ],

    benefits: [
      "Improve operational visibility",
      "Optimize manufacturing",
      "Improve customer experience",
      "Reduce process complexity",
      "Improve supply chain efficiency",
      "Accelerate digital innovation",
    ],

    useCases: [
      "Connected vehicles",
      "Manufacturing analytics",
      "Supply chain optimization",
      "Dealer platforms",
      "Customer intelligence",
      "Predictive maintenance",
    ],
  },

  {
    slug: "education",
    number: "05",
    title: "Education",
    shortTitle: "Education & Learning",
    tagline: "Build intelligent learning experiences for a connected world.",
    description:
      "Transform education through AI, digital learning platforms, analytics, automation, and personalized technology experiences.",
    icon: GraduationCap,

    challenges: [
      "Personalized learning needs",
      "Administrative workload",
      "Fragmented learning systems",
      "Student engagement",
      "Learning performance tracking",
      "Growing digital education demand",
    ],

    solutions: [
      "AI learning assistants",
      "Learning management platforms",
      "Student analytics",
      "Education automation",
      "Digital classrooms",
      "Personalized learning systems",
    ],

    capabilities: [
      {
        title: "Digital Learning",
        description:
          "Create engaging digital learning experiences for students, employees, and educational organizations.",
      },
      {
        title: "AI Learning Assistants",
        description:
          "Provide intelligent support to learners through AI-powered conversational experiences.",
      },
      {
        title: "Learning Analytics",
        description:
          "Track engagement, performance, and learning outcomes through actionable analytics.",
      },
      {
        title: "Education Automation",
        description:
          "Automate administrative workflows and reduce repetitive tasks for education teams.",
      },
    ],

    benefits: [
      "Improve learner engagement",
      "Personalize learning",
      "Reduce administrative work",
      "Improve learning visibility",
      "Scale digital education",
      "Create better learning outcomes",
    ],

    useCases: [
      "Learning management",
      "AI tutors",
      "Student analytics",
      "Digital classrooms",
      "Online courses",
      "Education automation",
    ],
  },

  {
    slug: "government",
    number: "06",
    title: "Government",
    shortTitle: "Government & Public Sector",
    tagline: "Modernize public services through intelligent technology.",
    description:
      "Help government organizations create accessible, efficient, secure, and citizen-focused digital services using AI, automation, data, and modern technology.",
    icon: Building2,

    challenges: [
      "Legacy government systems",
      "Large-scale service delivery",
      "Manual processes",
      "Data fragmentation",
      "Citizen expectations",
      "Security and compliance",
    ],

    solutions: [
      "Citizen service platforms",
      "Government automation",
      "Document intelligence",
      "Public sector analytics",
      "Digital service platforms",
      "AI-powered assistance",
    ],

    capabilities: [
      {
        title: "Citizen Experience",
        description:
          "Build accessible digital services that make government interactions easier for citizens.",
      },
      {
        title: "Public Sector Automation",
        description:
          "Automate high-volume government processes and reduce administrative workloads.",
      },
      {
        title: "Government Data Intelligence",
        description:
          "Connect and analyze public sector data to improve planning and decision-making.",
      },
      {
        title: "Digital Modernization",
        description:
          "Modernize legacy platforms and create scalable digital government infrastructure.",
      },
    ],

    benefits: [
      "Improve citizen services",
      "Reduce administrative workload",
      "Modernize legacy systems",
      "Improve transparency",
      "Increase operational efficiency",
      "Enable data-driven governance",
    ],

    useCases: [
      "Citizen portals",
      "Document processing",
      "Government analytics",
      "Digital services",
      "Public support",
      "Workflow automation",
    ],
  },

  {
    slug: "real-estate",
    number: "07",
    title: "Real Estate",
    shortTitle: "Real Estate & Property",
    tagline: "Make property experiences more intelligent and connected.",
    description:
      "Transform real estate operations, property discovery, customer engagement, and decision-making through AI, automation, and data intelligence.",
    icon: Home,

    challenges: [
      "Large property datasets",
      "Lead management",
      "Manual property operations",
      "Customer engagement",
      "Market uncertainty",
      "Fragmented property information",
    ],

    solutions: [
      "AI property assistants",
      "Real estate analytics",
      "Lead intelligence",
      "Property search platforms",
      "Workflow automation",
      "Customer engagement systems",
    ],

    capabilities: [
      {
        title: "Property Intelligence",
        description:
          "Use data and AI to understand properties, markets, customers, and investment opportunities.",
      },
      {
        title: "Lead Intelligence",
        description:
          "Prioritize real estate leads and improve sales workflows using intelligent customer insights.",
      },
      {
        title: "Digital Property Platforms",
        description:
          "Create modern property discovery, management, and customer engagement experiences.",
      },
      {
        title: "Real Estate Automation",
        description:
          "Automate repetitive property and customer workflows to improve operational efficiency.",
      },
    ],

    benefits: [
      "Improve lead conversion",
      "Improve customer experience",
      "Automate property workflows",
      "Improve market visibility",
      "Reduce operational workload",
      "Enable smarter decisions",
    ],

    useCases: [
      "Property search",
      "Lead management",
      "Property analytics",
      "Customer assistants",
      "Property management",
      "Real estate CRM",
    ],
  },

  {
    slug: "logistics",
    number: "08",
    title: "Logistics",
    shortTitle: "Logistics & Supply Chain",
    tagline: "Make every movement smarter, faster, and more visible.",
    description:
      "Use AI, automation, analytics, and connected digital platforms to improve logistics operations, supply chain visibility, and delivery performance.",
    icon: Truck,

    challenges: [
      "Supply chain complexity",
      "Limited operational visibility",
      "Route inefficiency",
      "Manual logistics processes",
      "Inventory challenges",
      "Customer delivery expectations",
    ],

    solutions: [
      "Supply chain intelligence",
      "Route optimization",
      "Logistics automation",
      "Real-time analytics",
      "Inventory intelligence",
      "Digital logistics platforms",
    ],

    capabilities: [
      {
        title: "Supply Chain Intelligence",
        description:
          "Connect operational data to create better visibility across the supply chain.",
      },
      {
        title: "Logistics Automation",
        description:
          "Automate repetitive logistics processes and improve operational efficiency.",
      },
      {
        title: "Predictive Analytics",
        description:
          "Use historical and real-time data to identify risks and improve planning.",
      },
      {
        title: "Connected Operations",
        description:
          "Create digital platforms that connect logistics teams, systems, and customers.",
      },
    ],

    benefits: [
      "Improve supply chain visibility",
      "Reduce operational costs",
      "Optimize logistics processes",
      "Improve delivery performance",
      "Reduce manual work",
      "Enable predictive decision-making",
    ],

    useCases: [
      "Route optimization",
      "Fleet management",
      "Supply chain analytics",
      "Inventory management",
      "Delivery tracking",
      "Logistics automation",
    ],
  },

  {
    slug: "hospitality",
    number: "09",
    title: "Hospitality",
    shortTitle: "Hotels, Travel & Hospitality",
    tagline: "Create personalized experiences that guests remember.",
    description:
      "Help hospitality organizations deliver intelligent guest experiences, optimize operations, and build stronger customer relationships using AI and digital technology.",
    icon: Hotel,

    challenges: [
      "Changing guest expectations",
      "High operational workload",
      "Personalization requirements",
      "Customer service demands",
      "Multiple operational systems",
      "Guest retention",
    ],

    solutions: [
      "AI guest assistants",
      "Hotel automation",
      "Guest intelligence",
      "Hospitality analytics",
      "Digital booking experiences",
      "Personalized guest services",
    ],

    capabilities: [
      {
        title: "Guest Intelligence",
        description:
          "Understand guest preferences and behavior to create personalized experiences.",
      },
      {
        title: "AI Guest Assistance",
        description:
          "Provide 24/7 intelligent assistance for guest questions, requests, and services.",
      },
      {
        title: "Hospitality Automation",
        description:
          "Automate repetitive hotel and hospitality workflows to improve staff productivity.",
      },
      {
        title: "Experience Analytics",
        description:
          "Use customer and operational data to identify opportunities for improving guest experiences.",
      },
    ],

    benefits: [
      "Improve guest satisfaction",
      "Increase operational efficiency",
      "Personalize guest experiences",
      "Reduce staff workload",
      "Improve customer retention",
      "Increase service responsiveness",
    ],

    useCases: [
      "AI hotel concierge",
      "Guest support",
      "Booking assistance",
      "Hotel analytics",
      "Customer personalization",
      "Hospitality automation",
    ],
  },

  {
    slug: "startups",
    number: "10",
    title: "Startups",
    shortTitle: "Startups & Emerging Businesses",
    tagline: "Turn ambitious ideas into scalable technology.",
    description:
      "Help startups move faster with the right technology strategy, AI capabilities, digital products, cloud infrastructure, and scalable engineering foundations.",
    icon: Rocket,

    challenges: [
      "Limited technology resources",
      "Fast-changing requirements",
      "Product-market validation",
      "Scaling challenges",
      "Limited budgets",
      "Need for faster execution",
    ],

    solutions: [
      "MVP development",
      "AI product development",
      "Cloud-native platforms",
      "Technology strategy",
      "Product engineering",
      "Automation",
    ],

    capabilities: [
      {
        title: "Startup Technology Strategy",
        description:
          "Define a practical technology roadmap aligned with your product and business goals.",
      },
      {
        title: "MVP Development",
        description:
          "Turn ideas into functional digital products that can be tested, validated, and improved quickly.",
      },
      {
        title: "AI Product Development",
        description:
          "Integrate practical AI capabilities into products to create differentiated experiences.",
      },
      {
        title: "Scalable Engineering",
        description:
          "Build technology foundations that can evolve as your startup grows.",
      },
    ],

    benefits: [
      "Launch products faster",
      "Reduce development complexity",
      "Build scalable foundations",
      "Validate ideas quickly",
      "Use AI strategically",
      "Accelerate startup growth",
    ],

    useCases: [
      "MVP development",
      "AI SaaS",
      "Digital products",
      "Startup automation",
      "Cloud platforms",
      "Product engineering",
    ],
  },
];

export default industriesData;