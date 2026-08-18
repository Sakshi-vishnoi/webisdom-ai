import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Cloud,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lightbulb,
  LockKeyhole,
  MapPin,
  Network,
  Rocket,
  ShoppingBag,
  Sparkles,
  Truck,
  Car,
  Hotel,
  ShieldCheck,
  Workflow,
  Database,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/* =========================================================
   INDUSTRY DATA
========================================================= */

interface IndustryData {
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  color: string;

  challenges: string[];

  solutions: {
    title: string;
    description: string;
    icon: React.ElementType;
  }[];

  benefits: string[];

  useCases: string[];

  technologies: string[];
}

const industriesData: IndustryData[] = [
  {
    slug: "bfsi",
    number: "01",
    title: "BFSI",
    category: "Banking, Financial Services & Insurance",
    tagline: "Build smarter, faster and more secure financial experiences.",
    description:
      "Transform banking, financial services and insurance operations with AI, automation, data intelligence and modern digital platforms.",
    icon: Landmark,
    color: "cyan",

    challenges: [
      "Increasing customer expectations",
      "Complex regulatory requirements",
      "Manual financial processes",
      "Growing cybersecurity risks",
      "Fragmented customer data",
      "Pressure to reduce operational costs",
    ],

    solutions: [
      {
        title: "AI & Intelligent Automation",
        description:
          "Automate financial workflows, document processing, customer interactions and repetitive operational tasks.",
        icon: BrainCircuit,
      },
      {
        title: "Customer Intelligence",
        description:
          "Use customer data and AI to deliver personalized financial experiences and smarter engagement.",
        icon: BarChart3,
      },
      {
        title: "Risk & Compliance",
        description:
          "Improve risk visibility, monitoring and compliance through intelligent data-driven systems.",
        icon: ShieldCheck,
      },
      {
        title: "Digital Platforms",
        description:
          "Modernize financial applications and create seamless digital experiences across channels.",
        icon: Network,
      },
    ],

    benefits: [
      "Faster financial operations",
      "Improved customer experience",
      "Reduced manual processing",
      "Better risk visibility",
      "Stronger compliance capabilities",
      "Data-driven decision making",
    ],

    useCases: [
      "KYC automation",
      "Fraud detection",
      "Loan processing",
      "Insurance claims",
      "Customer support",
      "Financial analytics",
    ],

    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "OCR & IDP",
      "Cloud",
      "Data Engineering",
      "Cybersecurity",
    ],
  },

  {
    slug: "healthcare",
    number: "02",
    title: "Healthcare",
    category: "Healthcare & Life Sciences",
    tagline: "Use technology to create smarter and more connected healthcare.",
    description:
      "Enable healthcare organizations to improve patient experiences, streamline operations and unlock insights through AI and digital technology.",
    icon: HeartPulse,
    color: "emerald",

    challenges: [
      "Growing healthcare demand",
      "Fragmented patient information",
      "Administrative workload",
      "Complex documentation",
      "Operational inefficiencies",
      "Need for secure patient data",
    ],

    solutions: [
      {
        title: "Patient Intelligence",
        description:
          "Connect patient information and insights to support better healthcare experiences and decisions.",
        icon: HeartPulse,
      },
      {
        title: "Healthcare Automation",
        description:
          "Automate administrative and documentation-heavy workflows to reduce operational workload.",
        icon: Workflow,
      },
      {
        title: "AI & Analytics",
        description:
          "Use AI and data analytics to identify patterns and generate actionable healthcare insights.",
        icon: BrainCircuit,
      },
      {
        title: "Digital Healthcare Platforms",
        description:
          "Build secure digital platforms for patients, providers and healthcare organizations.",
        icon: Cloud,
      },
    ],

    benefits: [
      "Better patient experiences",
      "Reduced administrative workload",
      "Faster information access",
      "Improved operational efficiency",
      "Better healthcare insights",
      "Secure digital workflows",
    ],

    useCases: [
      "Patient management",
      "Medical document processing",
      "Appointment automation",
      "Healthcare analytics",
      "Patient support",
      "Digital health platforms",
    ],

    technologies: [
      "AI",
      "Machine Learning",
      "OCR",
      "Data Analytics",
      "Cloud",
      "Automation",
    ],
  },

  {
    slug: "retail",
    number: "03",
    title: "Retail",
    category: "Retail & Consumer",
    tagline: "Create intelligent retail experiences that drive growth.",
    description:
      "Help retailers understand customers, optimize operations and create personalized experiences through AI, analytics and automation.",
    icon: ShoppingBag,
    color: "violet",

    challenges: [
      "Changing customer expectations",
      "Inventory complexity",
      "Demand forecasting",
      "Customer retention",
      "Omnichannel operations",
      "Operational costs",
    ],

    solutions: [
      {
        title: "Customer Intelligence",
        description:
          "Understand customer behavior and preferences to create more personalized experiences.",
        icon: BarChart3,
      },
      {
        title: "Retail Automation",
        description:
          "Automate repetitive operational processes across retail workflows.",
        icon: Workflow,
      },
      {
        title: "Demand Intelligence",
        description:
          "Use data and AI to improve forecasting, inventory planning and business decisions.",
        icon: Database,
      },
      {
        title: "Digital Commerce",
        description:
          "Build connected digital experiences across ecommerce and physical retail environments.",
        icon: ShoppingBag,
      },
    ],

    benefits: [
      "Personalized customer experiences",
      "Better inventory visibility",
      "Improved forecasting",
      "Reduced operational costs",
      "Higher customer engagement",
      "Faster business decisions",
    ],

    useCases: [
      "Recommendation engines",
      "Customer analytics",
      "Inventory intelligence",
      "Demand forecasting",
      "Retail chatbots",
      "Digital commerce",
    ],

    technologies: [
      "Generative AI",
      "Machine Learning",
      "Analytics",
      "Cloud",
      "Automation",
      "Computer Vision",
    ],
  },

  {
    slug: "automotive",
    number: "04",
    title: "Automotive",
    category: "Automotive & Mobility",
    tagline: "Accelerate automotive innovation with intelligent technology.",
    description:
      "Transform automotive operations, customer experiences and mobility solutions using connected technology, AI, automation and analytics.",
    icon: Car,
    color: "blue",

    challenges: [
      "Complex supply chains",
      "Connected vehicle ecosystems",
      "Production efficiency",
      "Customer expectations",
      "Data complexity",
      "Rapid technology change",
    ],

    solutions: [
      {
        title: "Connected Operations",
        description:
          "Connect systems, data and processes to improve operational visibility across the organization.",
        icon: Network,
      },
      {
        title: "AI & Analytics",
        description:
          "Use intelligent analytics to identify patterns, optimize operations and support decisions.",
        icon: BrainCircuit,
      },
      {
        title: "Process Automation",
        description:
          "Automate business and operational workflows to improve efficiency and reduce errors.",
        icon: Workflow,
      },
      {
        title: "Digital Customer Experience",
        description:
          "Create personalized digital experiences throughout the automotive customer journey.",
        icon: Sparkles,
      },
    ],

    benefits: [
      "Improved operational efficiency",
      "Connected business systems",
      "Better customer experiences",
      "Reduced process complexity",
      "Faster decision-making",
      "Scalable digital infrastructure",
    ],

    useCases: [
      "Supply chain intelligence",
      "Predictive maintenance",
      "Dealer management",
      "Customer analytics",
      "Connected operations",
      "Automotive platforms",
    ],

    technologies: [
      "AI",
      "IoT",
      "Machine Learning",
      "Cloud",
      "Data Engineering",
      "Automation",
    ],
  },

  {
    slug: "education",
    number: "05",
    title: "Education",
    category: "Education & Learning",
    tagline: "Create smarter and more engaging learning experiences.",
    description:
      "Modernize education through intelligent learning platforms, automation, analytics and AI-powered experiences.",
    icon: GraduationCap,
    color: "amber",

    challenges: [
      "Growing digital learning demand",
      "Learner engagement",
      "Administrative workload",
      "Fragmented learning systems",
      "Personalized learning needs",
      "Performance tracking",
    ],

    solutions: [
      {
        title: "Intelligent Learning",
        description:
          "Create personalized learning journeys using AI-powered recommendations and insights.",
        icon: BrainCircuit,
      },
      {
        title: "Learning Platforms",
        description:
          "Build modern LMS and digital learning platforms for institutions and organizations.",
        icon: GraduationCap,
      },
      {
        title: "Education Analytics",
        description:
          "Track learner performance and identify opportunities to improve educational outcomes.",
        icon: BarChart3,
      },
      {
        title: "Administrative Automation",
        description:
          "Automate repetitive education administration and student management workflows.",
        icon: Workflow,
      },
    ],

    benefits: [
      "Improved learner engagement",
      "Personalized learning",
      "Reduced administrative work",
      "Better performance visibility",
      "Scalable digital learning",
      "Data-driven education",
    ],

    useCases: [
      "Learning management",
      "Student analytics",
      "AI tutors",
      "Online education",
      "Assessment platforms",
      "Digital classrooms",
    ],

    technologies: [
      "AI",
      "Generative AI",
      "Learning Analytics",
      "Cloud",
      "Automation",
      "Chatbots",
    ],
  },

  {
    slug: "government",
    number: "06",
    title: "Government",
    category: "Public Sector",
    tagline: "Build citizen-centric digital government services.",
    description:
      "Help government organizations modernize public services, automate operations and improve citizen experiences through secure digital technology.",
    icon: Building2,
    color: "indigo",

    challenges: [
      "Legacy technology",
      "Complex public services",
      "Large document volumes",
      "Citizen expectations",
      "Operational complexity",
      "Security requirements",
    ],

    solutions: [
      {
        title: "Digital Public Services",
        description:
          "Create easier and more accessible digital experiences for citizens and government teams.",
        icon: Building2,
      },
      {
        title: "Document Intelligence",
        description:
          "Process large volumes of government documents using OCR, AI and intelligent extraction.",
        icon: Database,
      },
      {
        title: "Workflow Automation",
        description:
          "Automate administrative processes to reduce manual work and improve service delivery.",
        icon: Workflow,
      },
      {
        title: "Secure Digital Infrastructure",
        description:
          "Modernize technology environments with security, scalability and reliability in mind.",
        icon: LockKeyhole,
      },
    ],

    benefits: [
      "Improved citizen experience",
      "Faster public services",
      "Reduced administrative work",
      "Better document processing",
      "Improved operational visibility",
      "Secure digital services",
    ],

    useCases: [
      "Citizen portals",
      "Government document processing",
      "Public service automation",
      "Citizen support",
      "Digital identity",
      "Government analytics",
    ],

    technologies: [
      "AI",
      "OCR",
      "Cloud",
      "Cybersecurity",
      "Automation",
      "Data Analytics",
    ],
  },

  {
    slug: "real-estate",
    number: "07",
    title: "Real Estate",
    category: "Real Estate & Property",
    tagline: "Make property operations and experiences more intelligent.",
    description:
      "Transform property discovery, customer engagement, operations and real estate analytics through intelligent digital solutions.",
    icon: Building2,
    color: "rose",

    challenges: [
      "Large property data volumes",
      "Lead management",
      "Property discovery",
      "Customer engagement",
      "Document-heavy processes",
      "Market intelligence",
    ],

    solutions: [
      {
        title: "Property Intelligence",
        description:
          "Bring property, market and customer information together to support smarter decisions.",
        icon: BarChart3,
      },
      {
        title: "AI Lead Management",
        description:
          "Use AI to qualify leads, understand intent and improve sales follow-up.",
        icon: BrainCircuit,
      },
      {
        title: "Digital Property Experiences",
        description:
          "Create modern property discovery and customer engagement experiences.",
        icon: MapPin,
      },
      {
        title: "Real Estate Automation",
        description:
          "Automate documentation, lead management and operational workflows.",
        icon: Workflow,
      },
    ],

    benefits: [
      "Better lead conversion",
      "Faster property discovery",
      "Improved customer engagement",
      "Reduced manual processes",
      "Better market insights",
      "Improved operational efficiency",
    ],

    useCases: [
      "Property portals",
      "Lead qualification",
      "Property recommendations",
      "Real estate analytics",
      "Document processing",
      "Customer support",
    ],

    technologies: [
      "AI",
      "Generative AI",
      "Analytics",
      "Cloud",
      "Automation",
      "CRM Integration",
    ],
  },

  {
    slug: "logistics",
    number: "08",
    title: "Logistics",
    category: "Logistics & Supply Chain",
    tagline: "Build connected and intelligent supply chain operations.",
    description:
      "Improve logistics visibility, planning and operational efficiency through AI, automation, analytics and connected systems.",
    icon: Truck,
    color: "orange",

    challenges: [
      "Supply chain complexity",
      "Route optimization",
      "Real-time visibility",
      "Demand fluctuations",
      "Manual operations",
      "Inventory management",
    ],

    solutions: [
      {
        title: "Supply Chain Intelligence",
        description:
          "Connect supply chain data to create better visibility and faster operational decisions.",
        icon: Network,
      },
      {
        title: "Predictive Analytics",
        description:
          "Use AI and analytics to forecast demand and identify operational risks.",
        icon: BarChart3,
      },
      {
        title: "Workflow Automation",
        description:
          "Automate logistics processes and reduce repetitive operational tasks.",
        icon: Workflow,
      },
      {
        title: "Connected Platforms",
        description:
          "Integrate logistics applications, data sources and business systems.",
        icon: Cloud,
      },
    ],

    benefits: [
      "Improved supply chain visibility",
      "Better demand forecasting",
      "Reduced operational costs",
      "Faster logistics decisions",
      "Improved process efficiency",
      "Connected business systems",
    ],

    useCases: [
      "Route optimization",
      "Fleet management",
      "Demand forecasting",
      "Warehouse intelligence",
      "Shipment tracking",
      "Supply chain analytics",
    ],

    technologies: [
      "AI",
      "Machine Learning",
      "IoT",
      "Cloud",
      "Data Engineering",
      "Automation",
    ],
  },

  {
    slug: "hospitality",
    number: "09",
    title: "Hospitality",
    category: "Hotels, Travel & Hospitality",
    tagline: "Create personalized hospitality experiences with intelligent technology.",
    description:
      "Help hospitality organizations improve guest experiences, automate operations and make smarter decisions using AI and digital platforms.",
    icon: Hotel,
    color: "purple",

    challenges: [
      "Changing guest expectations",
      "Operational workload",
      "Personalization",
      "Booking management",
      "Customer support",
      "Revenue optimization",
    ],

    solutions: [
      {
        title: "Guest Intelligence",
        description:
          "Understand guest preferences and interactions to create personalized experiences.",
        icon: BrainCircuit,
      },
      {
        title: "AI Guest Assistance",
        description:
          "Provide intelligent assistance across booking, support and guest communication.",
        icon: Sparkles,
      },
      {
        title: "Hospitality Automation",
        description:
          "Automate repetitive hotel and hospitality workflows to improve efficiency.",
        icon: Workflow,
      },
      {
        title: "Business Analytics",
        description:
          "Use data to understand occupancy, revenue, customer behavior and operations.",
        icon: BarChart3,
      },
    ],

    benefits: [
      "Better guest experiences",
      "24/7 customer assistance",
      "Reduced operational workload",
      "Personalized services",
      "Improved revenue visibility",
      "Faster business decisions",
    ],

    useCases: [
      "AI concierge",
      "Booking assistance",
      "Guest support",
      "Hotel analytics",
      "Personalization",
      "Revenue intelligence",
    ],

    technologies: [
      "Generative AI",
      "AI Voice Agents",
      "Chatbots",
      "Analytics",
      "Cloud",
      "Automation",
    ],
  },

  {
    slug: "startups",
    number: "10",
    title: "Startups",
    category: "Startups & Emerging Businesses",
    tagline: "Turn ambitious ideas into scalable digital products.",
    description:
      "Help startups move faster with AI, product engineering, cloud, automation and technology strategies designed for growth.",
    icon: Rocket,
    color: "cyan",

    challenges: [
      "Limited resources",
      "Fast-changing requirements",
      "Product-market validation",
      "Scaling technology",
      "Customer acquisition",
      "Operational efficiency",
    ],

    solutions: [
      {
        title: "AI Product Development",
        description:
          "Build AI-powered products that solve real customer problems and create competitive differentiation.",
        icon: BrainCircuit,
      },
      {
        title: "MVP Development",
        description:
          "Turn ideas into practical MVPs that can be tested, validated and improved quickly.",
        icon: Rocket,
      },
      {
        title: "Cloud & Scale",
        description:
          "Create scalable cloud foundations that grow with your product and customer base.",
        icon: Cloud,
      },
      {
        title: "Automation",
        description:
          "Automate repetitive operations so startup teams can focus on growth and innovation.",
        icon: Workflow,
      },
    ],

    benefits: [
      "Faster product launches",
      "Reduced development complexity",
      "Scalable technology",
      "Lower operational workload",
      "Faster experimentation",
      "Technology built for growth",
    ],

    useCases: [
      "AI SaaS",
      "MVP development",
      "Digital products",
      "AI assistants",
      "Startup automation",
      "Product engineering",
    ],

    technologies: [
      "Generative AI",
      "Machine Learning",
      "Cloud",
      "APIs",
      "Automation",
      "Modern Web Technologies",
    ],
  },
];

/* =========================================================
   COMPONENT
========================================================= */

const IndustryDetail = () => {
  const { id } = useParams<{ id: string }>();

  const industry = industriesData.find(
    (item) => item.slug.toLowerCase() === id?.toLowerCase()
  );

  /* =======================================================
     INVALID INDUSTRY
  ======================================================= */

  if (!industry) {
    return (
      <>
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center bg-white px-5">
          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              Industry not found
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
              We couldn't find this industry.
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-slate-500">
              The industry you're looking for may have been moved or the URL
              may be incorrect.
            </p>

            <Link
              to="/industries"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Industries
            </Link>

          </div>
        </main>

        <Footer />
      </>
    );
  }

  const IndustryIcon = industry.icon;

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-[#07111f] pt-28 sm:pt-32">

          {/* Background glow */}

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-cyan-400/[0.08] blur-[140px]" />

            <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

            <div className="absolute bottom-[-200px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/[0.05] blur-[150px]" />

          </div>

          {/* Grid */}

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">

            {/* Breadcrumb */}

            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/40 transition hover:text-cyan-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Industries
            </Link>

            <div className="mt-12 grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">

              {/* Hero content */}

              <div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">

                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                    {industry.category}
                  </span>

                </div>

                <div className="mt-6 flex items-center gap-4">

                  <span className="text-sm font-bold tracking-widest text-cyan-300/50">
                    {industry.number}
                  </span>

                  <div className="h-px w-12 bg-white/10" />

                  <span className="text-xs uppercase tracking-[0.2em] text-white/35">
                    Industry Solutions
                  </span>

                </div>

                <h1 className="mt-6 max-w-4xl text-[46px] font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[76px]">

                  {industry.title}

                </h1>

                <h2 className="mt-5 max-w-2xl text-xl font-medium leading-8 text-cyan-200/80 sm:text-2xl">
                  {industry.tagline}
                </h2>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">
                  {industry.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">

                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
                  >
                    Talk to our experts
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href="#solutions"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-white/60 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                  >
                    Explore solutions
                  </a>

                </div>

              </div>

              {/* Hero visual */}

              <div className="relative mx-auto h-[400px] w-full max-w-[460px]">

                <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />

                <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.08] animate-[spin_25s_linear_infinite]" />

                <div className="absolute left-1/2 top-1/2 h-[160px] w-[160px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/[0.08]" />

                {/* Center */}

                <div className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[30px] border border-cyan-300/20 bg-[#0d1c2c] shadow-[0_0_90px_rgba(34,211,238,0.12)]">

                  <div className="text-center">

                    <IndustryIcon className="mx-auto h-9 w-9 text-cyan-300" />

                    <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                      {industry.title}
                    </p>

                  </div>

                </div>

                {/* Floating nodes */}

                {[
                  {
                    icon: BrainCircuit,
                    className: "left-[12%] top-[20%]",
                  },
                  {
                    icon: Cloud,
                    className: "right-[12%] top-[20%]",
                  },
                  {
                    icon: Database,
                    className: "left-[8%] bottom-[20%]",
                  },
                  {
                    icon: Workflow,
                    className: "right-[8%] bottom-[20%]",
                  },
                ].map((node, index) => {

                  const Icon = node.icon;

                  return (
                    <div
                      key={index}
                      className={`absolute ${node.className} z-20 animate-[pulse_4s_ease-in-out_infinite]`}
                      style={{
                        animationDelay: `${index * 600}ms`,
                      }}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl">
                        <Icon className="h-5 w-5 text-cyan-300" />
                      </div>
                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            CHALLENGES
        ===================================================== */}

        <section className="border-b border-slate-100 bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Industry challenges
                </p>

                <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Solve today's challenges.
                  <span className="block text-slate-400">
                    Prepare for tomorrow.
                  </span>
                </h2>

              </div>

              <div className="grid gap-0 sm:grid-cols-2">

                {industry.challenges.map((challenge) => (

                  <div
                    key={challenge}
                    className="group flex items-center gap-3 border-b border-slate-200 py-5 transition hover:translate-x-1"
                  >

                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />

                    <span className="text-sm text-slate-600">
                      {challenge}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            SOLUTIONS
        ===================================================== */}

        <section
          id="solutions"
          className="bg-[#f8fafc] py-20 sm:py-24"
        >

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-14 max-w-2xl">

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                What we deliver
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Technology built around
                <span className="text-slate-400"> your industry.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                We combine strategy, technology and industry understanding to
                create solutions that solve real business problems.
              </p>

            </div>

            <div className="border-t border-slate-200">

              {industry.solutions.map((solution, index) => {

                const Icon = solution.icon;

                return (
                  <div
                    key={solution.title}
                    className="group flex flex-col gap-5 border-b border-slate-200 py-8 transition-all duration-500 hover:px-3 sm:flex-row sm:items-center sm:gap-8"
                  >

                    <span className="w-8 text-[11px] font-bold text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm transition-all duration-300 group-hover:bg-slate-950 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex-1">

                      <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-600">
                        {solution.title}
                      </h3>

                      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                        {solution.description}
                      </p>

                    </div>

                    <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-slate-900" />

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* =====================================================
            USE CASES
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Use cases
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Practical solutions.
                  <span className="block text-slate-400">
                    Measurable impact.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
                  Our solutions are designed around practical business
                  requirements rather than technology for technology's sake.
                </p>

              </div>

              <div className="grid gap-0 sm:grid-cols-2">

                {industry.useCases.map((useCase) => (

                  <div
                    key={useCase}
                    className="group flex items-center gap-3 border-b border-slate-200 py-5 transition hover:pl-2"
                  >

                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500 transition-transform group-hover:scale-110" />

                    <span className="text-sm font-medium text-slate-700">
                      {useCase}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            BENEFITS DARK
        ===================================================== */}

        <section className="relative overflow-hidden bg-[#07111f] py-20 sm:py-24">

          <div className="pointer-events-none absolute -right-40 top-[-150px] h-[500px] w-[500px] rounded-full bg-cyan-400/[0.06] blur-[140px]" />

          <div className="pointer-events-none absolute -left-40 bottom-[-200px] h-[500px] w-[500px] rounded-full bg-blue-500/[0.05] blur-[150px]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Business impact
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Technology that creates
                  <span className="block text-white/35">
                    measurable value.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
                  We focus on outcomes that matter to your organization:
                  efficiency, customer experience, visibility, scalability
                  and growth.
                </p>

              </div>

              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">

                {industry.benefits.map((benefit) => (

                  <div
                    key={benefit}
                    className="group flex items-start gap-3"
                  >

                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300 transition-transform group-hover:scale-110" />

                    <span className="text-sm font-medium text-white/70">
                      {benefit}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            TECHNOLOGY
        ===================================================== */}

        <section className="bg-[#f8fafc] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="text-center">

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                Technology foundation
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Built with modern technology.
              </h2>

            </div>

            <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">

              {industry.technologies.map((technology) => (

                <div
                  key={technology}
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-600 hover:shadow-md"
                >

                  <Sparkles className="h-3.5 w-3.5 text-cyan-500" />

                  {technology}

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* =====================================================
            CTA
        ===================================================== */}

        <section className="relative overflow-hidden border-t border-slate-100 bg-white py-20 sm:py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/40 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
              Let's build what's next
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Ready to transform your
              <span className="block text-slate-400">
                {industry.title.toLowerCase()} business?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              Let's explore how AI, data, automation and modern technology
              can help your organization create measurable business impact.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-600"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/industries"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Explore other industries
              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default IndustryDetail;