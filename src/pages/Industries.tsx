"use client";

import React, { useEffect, useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  Hotel,
  HeartPulse,
  Landmark,
  ShoppingBag,
  GraduationCap,
  Home,
  Truck,
  Sparkles,
  Car,
  Building2,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
  Database,
  Workflow,
  BarChart3,
  ShieldCheck,
  Zap,
  ChevronRight,
  Globe2,
  Heart,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import ParticlesBackground from "@/components/visuals/ParticlesBackground";


// ============================================================
// INDUSTRY DATA
// ============================================================

const industryConfig = [
  {
    id: "bfsi",
    title: "BFSI",
    fullTitle: "Banking, Financial Services & Insurance",
    icon: Landmark,
    color: "text-blue-700",
    bg: "bg-blue-100",
    glow: "group-hover:bg-blue-50",
    description:
      "Intelligent automation, fraud detection, customer intelligence and compliance solutions for modern financial institutions.",
    capabilities: [
      "Fraud Detection",
      "Document Intelligence",
      "Risk Analytics",
      "Customer Automation",
    ],
  },

  {
    id: "healthcare",
    title: "Healthcare",
    fullTitle: "Healthcare & Life Sciences",
    icon: HeartPulse,
    color: "text-red-700",
    bg: "bg-red-100",
    glow: "group-hover:bg-red-50",
    description:
      "AI-powered solutions that streamline patient experiences, clinical workflows, documentation and healthcare operations.",
    capabilities: [
      "Patient Automation",
      "Medical Documents",
      "AI Assistants",
      "Healthcare Analytics",
    ],
  },

  {
    id: "retail",
    title: "Retail",
    fullTitle: "Retail & E-Commerce",
    icon: ShoppingBag,
    color: "text-pink-700",
    bg: "bg-pink-100",
    glow: "group-hover:bg-pink-50",
    description:
      "Transform customer journeys, inventory, sales and support with intelligent retail automation and predictive analytics.",
    capabilities: [
      "Customer Intelligence",
      "Inventory Analytics",
      "AI Support",
      "Sales Automation",
    ],
  },

  {
    id: "automotive",
    title: "Automotive",
    fullTitle: "Automotive & Mobility",
    icon: Car,
    color: "text-orange-700",
    bg: "bg-orange-100",
    glow: "group-hover:bg-orange-50",
    description:
      "Connect automotive operations with AI-driven customer experiences, predictive insights and intelligent automation.",
    capabilities: [
      "Predictive Analytics",
      "Dealer Automation",
      "Customer Support",
      "Process Automation",
    ],
  },

  {
    id: "education",
    title: "Education",
    fullTitle: "Education & EdTech",
    icon: GraduationCap,
    color: "text-yellow-700",
    bg: "bg-yellow-100",
    glow: "group-hover:bg-yellow-50",
    description:
      "Build smarter learning environments with AI-powered tutoring, student support, administration and analytics.",
    capabilities: [
      "AI Tutors",
      "Student Support",
      "Document Processing",
      "Learning Analytics",
    ],
  },

  {
    id: "government",
    title: "Government",
    fullTitle: "Government & Public Sector",
    icon: Building2,
    color: "text-indigo-700",
    bg: "bg-indigo-100",
    glow: "group-hover:bg-indigo-50",
    description:
      "Modernize public services through intelligent document processing, citizen services and workflow automation.",
    capabilities: [
      "Citizen Services",
      "Document Intelligence",
      "Workflow Automation",
      "Data Analytics",
    ],
  },

  {
    id: "real-estate",
    title: "Real Estate",
    fullTitle: "Real Estate & Property",
    icon: Home,
    color: "text-teal-700",
    bg: "bg-teal-100",
    glow: "group-hover:bg-teal-50",
    description:
      "Use AI to accelerate property operations, lead management, document processing and market intelligence.",
    capabilities: [
      "Lead Automation",
      "Property Intelligence",
      "Document AI",
      "Market Analytics",
    ],
  },

  {
    id: "logistics",
    title: "Logistics",
    fullTitle: "Logistics & Supply Chain",
    icon: Truck,
    color: "text-cyan-700",
    bg: "bg-cyan-100",
    glow: "group-hover:bg-cyan-50",
    description:
      "Optimize logistics operations with predictive intelligence, workflow automation and real-time business analytics.",
    capabilities: [
      "Route Optimization",
      "Fleet Analytics",
      "Workflow Automation",
      "Demand Forecasting",
    ],
  },

  {
    id: "hospitality",
    title: "Hospitality",
    fullTitle: "Hospitality & Travel",
    icon: Hotel,
    color: "text-violet-700",
    bg: "bg-violet-100",
    glow: "group-hover:bg-violet-50",
    description:
      "Deliver personalized guest experiences while automating bookings, support, operations and revenue management.",
    capabilities: [
      "Guest Automation",
      "AI Concierge",
      "Revenue Intelligence",
      "Customer Support",
    ],
  },

  {
    id: "startups",
    title: "Startups",
    fullTitle: "Startups & Emerging Businesses",
    icon: Sparkles,
    color: "text-purple-700",
    bg: "bg-purple-100",
    glow: "group-hover:bg-purple-50",
    description:
      "Launch faster with scalable AI products, automation and intelligent workflows designed for growing businesses.",
    capabilities: [
      "MVP Development",
      "AI Automation",
      "Custom AI Products",
      "Business Intelligence",
    ],
  },
];


// ============================================================
// AI CAPABILITIES
// ============================================================

const aiCapabilities = [
  {
    icon: BrainCircuit,
    title: "Generative AI",
    description:
      "Build intelligent assistants, copilots and AI-powered experiences tailored to your industry.",
  },
  {
    icon: Database,
    title: "Document Intelligence",
    description:
      "Extract, understand and process information from complex business documents automatically.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Automate repetitive business processes and connect systems without manual intervention.",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "Turn operational data into actionable insights through real-time dashboards and predictive analytics.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    description:
      "Design AI systems with security, governance and compliance requirements built into the architecture.",
  },
  {
    icon: Zap,
    title: "AI Agents",
    description:
      "Deploy autonomous AI agents that can reason, execute tasks and interact with your business systems.",
  },
];


// ============================================================
// MAIN COMPONENT
// ============================================================

const Industries = () => {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const sectionId = searchParams.get("section");

  const gridRef = useRef<HTMLDivElement>(null);


  // ==========================================================
  // URL SECTION SCROLL
  // ==========================================================

  useEffect(() => {
    if (sectionId) {
      const element = document.getElementById(sectionId);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 200);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [sectionId]);


  // ==========================================================
  // INDUSTRY CLICK
  // ==========================================================

  const handleCardClick = (id: string) => {
    navigate(`/industry/${id}`);
  };


  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 overflow-x-hidden">

      <Header />

      <main>


     {/* ================= PREMIUM HERO SECTION ================= */}
<section className="relative min-h-[780px] lg:min-h-[820px] overflow-hidden bg-[#020617] text-white flex items-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-center bg-cover opacity-20"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2000&auto=format&fit=crop')",
    }}
  />

  {/* Particle Background */}
  <div className="absolute inset-0 pointer-events-none opacity-50">
    <ParticlesBackground />
  </div>

  {/* Ambient Glows */}
  <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[140px]" />
  <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px]" />
  <div className="absolute bottom-0 left-1/3 w-[600px] h-[300px] bg-blue-700/10 rounded-full blur-[120px]" />

  {/* Grid Overlay */}
  <div
    className="absolute inset-0 opacity-[0.08]"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
      `,
      backgroundSize: "60px 60px",
    }}
  />

  {/* Bottom Gradient */}
  <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#f1f5f9] to-transparent z-10" />

  {/* HERO CONTENT */}
  <div className="container mx-auto px-6 lg:px-8 relative z-20">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* ================= LEFT CONTENT ================= */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-7 px-5 py-2 rounded-full border border-blue-400/20 bg-blue-500/10 backdrop-blur-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500" />
          </span>

          <span className="text-sm font-semibold tracking-[0.18em] uppercase text-blue-300">
            AI-Powered Industry Solutions
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[82px] font-bold tracking-[-0.04em] leading-[0.98] mb-8">

          Intelligence
          <br />

          <span className="text-white">
            Built for
          </span>

          <br />

          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Every Industry.
          </span>

        </h1>

        {/* Description */}
        <p className="text-lg lg:text-xl text-slate-300/80 leading-relaxed max-w-xl mb-10">
          Transform complex business operations with intelligent AI
          solutions built around the unique needs of your industry.
          Automate processes, unlock insights, and scale faster.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">

          <button
            onClick={() => navigate("/contact")}
            className="group h-14 px-8 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_40px_rgba(37,99,235,0.25)] hover:shadow-[0_0_50px_rgba(37,99,235,0.4)] hover:scale-[1.02]"
          >
            Explore Solutions

            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => navigate("/products")}
            className="h-14 px-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white font-semibold flex items-center justify-center gap-3 transition-all duration-300"
          >
            Explore AI Products
          </button>

        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap gap-8">

          <div>
            <p className="text-2xl font-bold text-white">10+</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              Industries
            </p>
          </div>

          <div className="w-px h-10 bg-white/10" />

          <div>
            <p className="text-2xl font-bold text-white">AI-First</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              Solutions
            </p>
          </div>

          <div className="w-px h-10 bg-white/10" />

          <div>
            <p className="text-2xl font-bold text-white">Enterprise</p>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              Ready
            </p>
          </div>

        </div>

      </motion.div>


      {/* ================= RIGHT VISUAL ================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative hidden lg:flex items-center justify-center min-h-[560px]"
      >

        {/* Main Glow */}
        <div className="absolute w-[430px] h-[430px] bg-blue-500/20 rounded-full blur-[100px]" />

        {/* Central AI Circle */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute w-[430px] h-[430px] rounded-full border border-blue-400/10"
        />

        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute w-[330px] h-[330px] rounded-full border border-cyan-400/10 border-dashed"
        />

        {/* Central AI Node */}
        <div className="relative z-20 w-44 h-44 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-blue-700 shadow-[0_0_80px_rgba(37,99,235,0.4)] flex flex-col items-center justify-center border border-blue-300/20">

          <Sparkles className="w-12 h-12 text-white mb-3" />

          <span className="text-sm font-bold tracking-[0.25em] uppercase">
            AI Core
          </span>

          <span className="text-[10px] text-blue-100 mt-1">
            Intelligence Layer
          </span>

        </div>


        {/* Connection Lines */}
        <div className="absolute w-[520px] h-[1px] bg-gradient-to-r from-transparent via-blue-400/30 to-transparent rotate-[25deg]" />
        <div className="absolute w-[520px] h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent rotate-[-25deg]" />


        {/* Industry Floating Cards */}

        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-12 right-4 z-30"
        >
          <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-300" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                BFSI
              </p>
              <p className="text-[10px] text-slate-400">
                Intelligent Banking
              </p>
            </div>
          </div>
        </motion.div>


        <motion.div
          animate={{ y: [8, -8, 8] }}
          transition={{ duration: 4.5, repeat: Infinity }}
          className="absolute top-44 -left-4 z-30"
        >
          <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-300" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Healthcare
              </p>
              <p className="text-[10px] text-slate-400">
                Smarter Patient Care
              </p>
            </div>
          </div>
        </motion.div>


        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-28 right-0 z-30"
        >
          <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-pink-300" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Retail
              </p>
              <p className="text-[10px] text-slate-400">
                AI Commerce
              </p>
            </div>
          </div>
        </motion.div>


        <motion.div
          animate={{ y: [7, -7, 7] }}
          transition={{ duration: 4.2, repeat: Infinity }}
          className="absolute bottom-8 left-8 z-30"
        >
          <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <Truck className="w-5 h-5 text-cyan-300" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Logistics
              </p>
              <p className="text-[10px] text-slate-400">
                Intelligent Supply Chain
              </p>
            </div>
          </div>
        </motion.div>


        {/* Small Data Nodes */}
        <div className="absolute top-20 left-32 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_20px_#60a5fa]" />
        <div className="absolute bottom-24 right-28 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
        <div className="absolute top-1/2 right-8 w-2 h-2 rounded-full bg-blue-300 shadow-[0_0_20px_#93c5fd]" />

      </motion.div>

    </div>
  </div>

</section>



        {/* =====================================================
            INTRO / TRUST SECTION
        ===================================================== */}

        <section className="relative z-10 -mt-20 pb-20">

          <div className="container mx-auto px-6">

            <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl p-8 md:p-12">

              <div className="grid md:grid-cols-3 gap-8 text-center">

                <div>
                  <p className="text-4xl font-black text-blue-600">
                    10+
                  </p>

                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-2">
                    Industries
                  </p>
                </div>


                <div className="border-y md:border-y-0 md:border-x border-slate-200 py-8 md:py-0">

                  <p className="text-4xl font-black text-blue-600">
                    AI-First
                  </p>

                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-2">
                    Technology
                  </p>

                </div>


                <div>

                  <p className="text-4xl font-black text-blue-600">
                    End-to-End
                  </p>

                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-2">
                    AI Solutions
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>



        {/* =====================================================
            INDUSTRIES SECTION
        ===================================================== */}

        <section
          id="industries"
          ref={gridRef}
          className="py-24"
        >

          <div className="container mx-auto px-6">


            {/* Heading */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mb-16"
            >

              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-5">
                Industry Solutions
              </Badge>


              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">

                AI That Understands
                <span className="text-blue-600">
                  {" "}Your Business
                </span>

              </h2>


              <p className="text-lg text-slate-500 leading-relaxed">

                Every industry has different workflows, regulations,
                customer expectations and operational challenges.
                Our AI solutions are designed to adapt to them.

              </p>

            </motion.div>



            {/* Industry Grid */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

              {industryConfig.map((industry, index) => {

                const Icon = industry.icon;

                const isSelected =
                  sectionId === industry.id;


                return (

                  <motion.div
                    key={industry.id}
                    id={industry.id}
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      margin: "-80px",
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.04,
                    }}
                    animate={
                      isSelected
                        ? {
                            scale: [1, 1.03, 1],
                          }
                        : {}
                    }
                  >

                    <Card
                      onClick={() =>
                        handleCardClick(industry.id)
                      }
                      className={`
                        group
                        relative
                        cursor-pointer
                        h-full
                        overflow-hidden
                        border
                        bg-white
                        rounded-[2rem]
                        transition-all
                        duration-500

                        ${
                          isSelected
                            ? "ring-2 ring-blue-500 border-blue-500 shadow-2xl"
                            : "border-slate-200 shadow-sm"
                        }

                        hover:-translate-y-2
                        hover:shadow-2xl
                        hover:border-blue-300
                      `}
                    >

                      {/* Decorative Glow */}

                      <div
                        className={`
                          absolute
                          -right-16
                          -top-16
                          w-40
                          h-40
                          rounded-full
                          blur-3xl
                          opacity-0
                          group-hover:opacity-60
                          transition-opacity
                          duration-500
                          ${industry.bg}
                        `}
                      />


                      <CardContent className="p-8 relative z-10">


                        {/* Icon + Arrow */}

                        <div className="flex items-center justify-between mb-8">

                          <div
                            className={`
                              w-14
                              h-14
                              rounded-2xl
                              flex
                              items-center
                              justify-center
                              ${industry.bg}
                              transition-all
                              duration-500
                              group-hover:scale-110
                              group-hover:rotate-3
                            `}
                          >

                            <Icon
                              className={`w-7 h-7 ${industry.color}`}
                            />

                          </div>


                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors">

                            <ArrowRight
                              className="
                                w-5
                                h-5
                                text-slate-500
                                group-hover:text-white
                                group-hover:translate-x-1
                                transition-all
                              "
                            />

                          </div>

                        </div>


                        {/* Title */}

                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-bold mb-2">

                          Industry

                        </p>


                        <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">

                          {industry.title}

                        </h3>


                        <p className="text-sm font-medium text-blue-600 mt-1 mb-5">

                          {industry.fullTitle}

                        </p>


                        {/* Description */}

                        <p className="text-slate-500 leading-relaxed text-sm mb-7">

                          {industry.description}

                        </p>


                        {/* Capabilities */}

                        <div className="space-y-2 border-t border-slate-100 pt-6">

                          {industry.capabilities.map(
                            (capability) => (

                              <div
                                key={capability}
                                className="flex items-center gap-2 text-xs text-slate-600"
                              >

                                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />

                                <span>
                                  {capability}
                                </span>

                              </div>

                            )
                          )}

                        </div>


                        {/* Bottom CTA */}

                        <div className="mt-7 pt-5 border-t border-slate-100">

                          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">

                            Explore Solutions

                          </span>

                        </div>

                      </CardContent>

                    </Card>

                  </motion.div>

                );

              })}

            </div>

          </div>

        </section>



        {/* =====================================================
            WHY INDUSTRY SPECIFIC AI
        ===================================================== */}

        <section className="py-28 bg-white border-y border-slate-200">

          <div className="container mx-auto px-6">

            <div className="grid lg:grid-cols-2 gap-16 items-center">


              {/* Left */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
              >

                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-6">
                  Why Industry-Specific AI?
                </Badge>


                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">

                  Generic AI Isn't Enough
                  <br />

                  <span className="text-blue-600">
                    Your Industry Is Different.
                  </span>

                </h2>


                <p className="text-lg text-slate-500 leading-relaxed mb-8">

                  Enterprise AI needs to understand your workflows,
                  terminology, data, compliance requirements and
                  customer journeys.

                </p>


                <div className="space-y-5">

                  {[
                    "Industry-specific workflows",
                    "Custom business intelligence",
                    "Secure enterprise architecture",
                    "Integration with existing systems",
                    "Scalable AI automation",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-4"
                    >

                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">

                        <CheckCircle2 className="w-4 h-4 text-blue-600" />

                      </div>

                      <span className="font-semibold text-slate-700">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </motion.div>



              {/* Right */}

              <motion.div
                initial={{
                  opacity: 0,
                  x: 40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                className="relative"
              >

                <div className="relative bg-[#020617] rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl">


                  {/* Background glow */}

                  <div className="absolute w-72 h-72 bg-blue-600/20 rounded-full blur-3xl -top-20 -right-20" />

                  <div className="absolute w-72 h-72 bg-purple-600/20 rounded-full blur-3xl -bottom-20 -left-20" />


                  {/* AI Core */}

                  <div className="relative z-10">

                    <div className="flex items-center gap-4 mb-10">

                      <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center">

                        <BrainCircuit className="w-7 h-7 text-white" />

                      </div>

                      <div>

                        <p className="text-white font-bold text-xl">
                          Industry AI Engine
                        </p>

                        <p className="text-slate-400 text-sm">
                          Intelligence Layer
                        </p>

                      </div>

                    </div>


                    <div className="space-y-4">

                      {[
                        "Business Data",
                        "Industry Rules",
                        "AI Models",
                        "Automation",
                        "Business Insights",
                      ].map((item, index) => (

                        <div key={item}>

                          <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl p-4">

                            <span className="text-slate-200 text-sm font-medium">
                              {item}
                            </span>

                            <ChevronRight className="w-4 h-4 text-blue-400" />

                          </div>


                          {index < 4 && (

                            <div className="h-4 w-px bg-blue-500/30 ml-6" />

                          )}

                        </div>

                      ))}

                    </div>

                  </div>

                </div>

              </motion.div>

            </div>

          </div>

        </section>



        {/* =====================================================
            AI CAPABILITIES
        ===================================================== */}

        <section className="py-28 bg-[#f1f5f9]">

          <div className="container mx-auto px-6">


            <div className="text-center max-w-3xl mx-auto mb-16">

              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-5">
                Technology Foundation
              </Badge>


              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">

                One AI Platform.
                <span className="text-blue-600">
                  {" "}Multiple Possibilities.
                </span>

              </h2>


              <p className="text-lg text-slate-500">

                Combine intelligent models, automation,
                analytics and enterprise systems to create
                solutions that fit your business.

              </p>

            </div>



            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {aiCapabilities.map((capability, index) => {

                const Icon = capability.icon;

                return (

                  <motion.div
                    key={capability.title}
                    initial={{
                      opacity: 0,
                      y: 25,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.06,
                    }}
                  >

                    <Card className="h-full bg-white border-slate-200 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                      <CardContent className="p-8">

                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">

                          <Icon className="w-6 h-6 text-blue-600" />

                        </div>


                        <h3 className="text-xl font-bold text-slate-900 mb-3">

                          {capability.title}

                        </h3>


                        <p className="text-slate-500 text-sm leading-relaxed">

                          {capability.description}

                        </p>

                      </CardContent>

                    </Card>

                  </motion.div>

                );

              })}

            </div>

          </div>

        </section>



        {/* =====================================================
            PROCESS SECTION
        ===================================================== */}

        <section className="py-28 bg-white">

          <div className="container mx-auto px-6">


            <div className="text-center max-w-3xl mx-auto mb-16">

              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 mb-5">
                Our Approach
              </Badge>


              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">

                From Business Challenge
                <span className="text-blue-600">
                  {" "}to AI Solution
                </span>

              </h2>

            </div>



            <div className="grid md:grid-cols-4 gap-6">

              {[
                {
                  number: "01",
                  title: "Understand",
                  text: "We understand your business, industry and operational challenges.",
                },
                {
                  number: "02",
                  title: "Design",
                  text: "We design an AI architecture aligned with your specific requirements.",
                },
                {
                  number: "03",
                  title: "Build",
                  text: "Our team builds and integrates intelligent AI workflows into your systems.",
                },
                {
                  number: "04",
                  title: "Scale",
                  text: "Deploy, measure and continuously improve your AI ecosystem.",
                },
              ].map((step, index) => (

                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="relative"
                >

                  <Card className="h-full rounded-3xl border-slate-200 bg-slate-50 hover:bg-white hover:shadow-xl transition-all">

                    <CardContent className="p-7">

                      <span className="text-5xl font-black text-blue-100">
                        {step.number}
                      </span>

                      <h3 className="text-xl font-bold text-slate-900 mt-4 mb-3">
                        {step.title}
                      </h3>

                      <p className="text-sm text-slate-500 leading-relaxed">
                        {step.text}
                      </p>

                    </CardContent>

                  </Card>

                </motion.div>

              ))}

            </div>

          </div>

        </section>



        {/* =====================================================
            CTA
        ===================================================== */}

        <section className="py-28 bg-[#f1f5f9]">

          <div className="container mx-auto px-6">

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="relative overflow-hidden bg-[#020617] rounded-[3rem] p-10 md:p-20 text-center"
            >

              {/* Background */}

              <div className="absolute inset-0 opacity-40">

                <ParticlesBackground />

              </div>


              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25),transparent_60%)]" />


              <div className="relative z-10 max-w-3xl mx-auto">

                <Badge className="mb-6 bg-blue-500/10 border border-blue-400/20 text-blue-300 hover:bg-blue-500/10">

                  Build Your Industry AI

                </Badge>


                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">

                  Ready to Transform
                  <span className="text-blue-500">
                    {" "}Your Industry?
                  </span>

                </h2>


                <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10">

                  Let's design an intelligent solution that
                  fits your business, integrates with your
                  existing systems and scales with your growth.

                </p>


                <div className="flex flex-col sm:flex-row justify-center gap-4">

                  <Button
                    size="lg"
                    className="h-14 px-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => navigate("/contact")}
                  >
                    Talk to an AI Expert

                    <ArrowRight className="ml-2 w-5 h-5" />

                  </Button>


                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-10 rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10"
                    onClick={() => navigate("/products")}
                  >
                    Explore AI Products

                  </Button>

                </div>

              </div>

            </motion.div>

          </div>

        </section>

      </main>



      {/* =======================================================
          FOOTER
      ======================================================= */}

      <div className="bg-[#020617] text-white border-t border-slate-800">

        <Footer />

      </div>

    </div>
  );
};

export default Industries;