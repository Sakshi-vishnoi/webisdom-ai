"use client";

import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import {
  Brain,
  Cpu,
  Sparkles,
  Cloud,
  Database,
  Blocks,
  ShieldCheck,
  GitBranch,
  Plug,
  ArrowRight,
  CheckCircle2,
  Layers3,
  Network,
  Code2,
  Zap,
  Workflow,
} from "lucide-react";

import ParticlesBackground from "@/components/visuals/ParticlesBackground";

/* =========================================================
   TECHNOLOGY DATA
========================================================= */

const technologies = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    shortTitle: "AI",
    description:
      "Intelligent systems that understand data, automate decisions and solve complex business problems.",
    icon: Brain,
    accent: "blue",
    tags: ["Computer Vision", "NLP", "AI Agents"],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    shortTitle: "ML",
    description:
      "Predictive models that learn from your data and continuously improve business outcomes.",
    icon: Cpu,
    accent: "violet",
    tags: ["Prediction", "Classification", "Forecasting"],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    shortTitle: "GenAI",
    description:
      "Next-generation AI that creates content, understands context and powers intelligent copilots.",
    icon: Sparkles,
    accent: "fuchsia",
    tags: ["LLMs", "RAG", "AI Agents"],
  },
  {
    id: "cloud",
    title: "Cloud",
    shortTitle: "Cloud",
    description:
      "Scalable cloud infrastructure designed for secure, flexible and high-performance applications.",
    icon: Cloud,
    accent: "cyan",
    tags: ["AWS", "Azure", "Cloud Native"],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    shortTitle: "Data",
    description:
      "Reliable data pipelines and architectures that turn fragmented information into usable intelligence.",
    icon: Database,
    accent: "emerald",
    tags: ["Data Lakes", "ETL", "Pipelines"],
  },
  {
    id: "blockchain",
    title: "Blockchain",
    shortTitle: "Blockchain",
    description:
      "Decentralized technologies for secure transactions, digital assets and trusted business ecosystems.",
    icon: Blocks,
    accent: "amber",
    tags: ["Smart Contracts", "Web3", "Digital Assets"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Security",
    description:
      "Security frameworks that protect applications, infrastructure, data and digital identities.",
    icon: ShieldCheck,
    accent: "rose",
    tags: ["Zero Trust", "Threat Detection", "IAM"],
  },
  {
    id: "devops",
    title: "DevOps",
    shortTitle: "DevOps",
    description:
      "Modern engineering practices that accelerate development, deployment and continuous delivery.",
    icon: GitBranch,
    accent: "orange",
    tags: ["CI/CD", "Containers", "Automation"],
  },
  {
    id: "api-integration",
    title: "API Integration",
    shortTitle: "APIs",
    description:
      "Connected systems and APIs that allow your applications, platforms and data to work together.",
    icon: Plug,
    accent: "teal",
    tags: ["REST", "GraphQL", "Microservices"],
  },
];

/* =========================================================
   STACK DATA
========================================================= */

const stackItems = [
  {
    icon: Brain,
    title: "Intelligence Layer",
    text: "AI, ML, Generative AI and intelligent agents.",
  },
  {
    icon: Database,
    title: "Data Layer",
    text: "Data platforms, pipelines, analytics and engineering.",
  },
  {
    icon: Cloud,
    title: "Infrastructure Layer",
    text: "Cloud-native architecture, DevOps and scalable systems.",
  },
  {
    icon: Network,
    title: "Integration Layer",
    text: "APIs, microservices and connected enterprise platforms.",
  },
  {
    icon: ShieldCheck,
    title: "Security Layer",
    text: "Identity, governance, compliance and cyber protection.",
  },
];

/* =========================================================
   BUILD PROCESS
========================================================= */

const buildSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We identify your business goals, technology gaps and opportunities for transformation.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Our engineers design a scalable technology architecture around your real-world requirements.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop, integrate and test intelligent digital solutions using modern technology stacks.",
  },
  {
    number: "04",
    title: "Scale",
    description:
      "Your solution evolves with your business through automation, optimization and continuous improvement.",
  },
];

/* =========================================================
   ACCENT STYLES
========================================================= */

const accentStyles: Record<
  string,
  {
    icon: string;
    glow: string;
    border: string;
    badge: string;
  }
> = {
  blue: {
    icon: "text-blue-600",
    glow: "group-hover:bg-blue-500/10",
    border: "group-hover:border-blue-200",
    badge: "bg-blue-50 text-blue-700",
  },
  violet: {
    icon: "text-violet-600",
    glow: "group-hover:bg-violet-500/10",
    border: "group-hover:border-violet-200",
    badge: "bg-violet-50 text-violet-700",
  },
  fuchsia: {
    icon: "text-fuchsia-600",
    glow: "group-hover:bg-fuchsia-500/10",
    border: "group-hover:border-fuchsia-200",
    badge: "bg-fuchsia-50 text-fuchsia-700",
  },
  cyan: {
    icon: "text-cyan-600",
    glow: "group-hover:bg-cyan-500/10",
    border: "group-hover:border-cyan-200",
    badge: "bg-cyan-50 text-cyan-700",
  },
  emerald: {
    icon: "text-emerald-600",
    glow: "group-hover:bg-emerald-500/10",
    border: "group-hover:border-emerald-200",
    badge: "bg-emerald-50 text-emerald-700",
  },
  amber: {
    icon: "text-amber-600",
    glow: "group-hover:bg-amber-500/10",
    border: "group-hover:border-amber-200",
    badge: "bg-amber-50 text-amber-700",
  },
  rose: {
    icon: "text-rose-600",
    glow: "group-hover:bg-rose-500/10",
    border: "group-hover:border-rose-200",
    badge: "bg-rose-50 text-rose-700",
  },
  orange: {
    icon: "text-orange-600",
    glow: "group-hover:bg-orange-500/10",
    border: "group-hover:border-orange-200",
    badge: "bg-orange-50 text-orange-700",
  },
  teal: {
    icon: "text-teal-600",
    glow: "group-hover:bg-teal-500/10",
    border: "group-hover:border-teal-200",
    badge: "bg-teal-50 text-teal-700",
  },
};

/* =========================================================
   PAGE
========================================================= */

const Technology = () => {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-800 overflow-x-hidden">
      <Header />

      <main>
        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative min-h-[680px] overflow-hidden bg-[#07111f] pt-36 pb-24 flex items-center">
          {/* Background glow */}

          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 left-[15%] h-[500px] w-[500px] rounded-full bg-blue-500/15 blur-[120px]" />

            <div className="absolute top-[25%] right-[10%] h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[110px]" />

            <div className="absolute bottom-[-150px] left-[40%] h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[120px]" />
          </div>

          {/* Grid */}

          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Particles */}

          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <ParticlesBackground />
          </div>

          <div className="relative z-10 container mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              {/* LEFT */}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Technology
                </div>

                <h1 className="mt-7 text-5xl md:text-6xl lg:text-[68px] font-semibold tracking-[-0.04em] leading-[1.05] text-white">
                  Technology that
                  <span className="block bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                    moves intelligence forward.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-base md:text-lg leading-7 text-slate-300">
                  We combine AI, cloud, data and modern engineering to build
                  digital systems that are smarter, faster and ready to scale.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href="#technologies"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    Explore Technology
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    Talk to an Expert
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Enterprise Ready
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    Cloud Native
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                    AI First
                  </span>
                </div>
              </motion.div>

              {/* RIGHT TECHNOLOGY VISUAL */}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative hidden lg:block"
              >
                <div className="relative mx-auto h-[440px] w-[440px]">
                  {/* Outer rings */}

                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 30,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-5 rounded-full border border-blue-400/20 border-dashed"
                  />

                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 22,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-14 rounded-full border border-cyan-400/20"
                  />

                  <div className="absolute inset-[90px] rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/10 backdrop-blur-md border border-white/10 shadow-[0_0_100px_rgba(59,130,246,0.15)]" />

                  {/* Center */}

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-2xl">
                      <Brain className="h-12 w-12 text-blue-300" />

                      <span className="absolute -right-2 -top-2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_15px_rgba(103,232,249,0.9)]" />
                    </div>
                  </div>

                  {/* Floating nodes */}

                  {[
                    {
                      icon: Cloud,
                      label: "Cloud",
                      pos: "left-0 top-24",
                    },
                    {
                      icon: Database,
                      label: "Data",
                      pos: "right-0 top-16",
                    },
                    {
                      icon: ShieldCheck,
                      label: "Security",
                      pos: "left-8 bottom-14",
                    },
                    {
                      icon: Code2,
                      label: "Engineering",
                      pos: "right-2 bottom-20",
                    },
                  ].map((node, index) => {
                    const Icon = node.icon;

                    return (
                      <motion.div
                        key={node.label}
                        animate={{
                          y: [0, -8, 0],
                        }}
                        transition={{
                          duration: 3 + index,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={`absolute ${node.pos} flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 backdrop-blur-xl`}
                      >
                        <Icon className="h-4 w-4 text-cyan-300" />
                        <span className="text-xs font-medium text-white/80">
                          {node.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================
            INTRO
        ====================================================== */}

        <section className="bg-white py-20">
          <div className="container mx-auto max-w-5xl px-5 text-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Our Technology Foundation
              </p>

              <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                Built on technology.
                <span className="text-slate-400"> Designed for outcomes.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm md:text-base leading-7 text-slate-500">
                From intelligent models to secure infrastructure, our
                technology capabilities work together to create complete
                digital solutions rather than isolated tools.
              </p>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            TECHNOLOGY CARDS
        ====================================================== */}

        <section
          id="technologies"
          className="bg-[#f7f9fc] py-20 scroll-mt-20"
        >
          <div className="container mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                  Explore Our Capabilities
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                  Technology built around your needs
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-slate-500">
                A connected technology ecosystem covering intelligence,
                infrastructure, data, security and integration.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {technologies.map((technology, index) => {
                const Icon = technology.icon;
                const styles = accentStyles[technology.accent];

                return (
                  <motion.div
                    key={technology.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.04,
                    }}
                    className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${styles.border}`}
                  >
                    <div
                      className={`absolute inset-0 opacity-0 transition-opacity duration-500 ${styles.glow}`}
                    />

                    <div className="relative">
                      <div className="flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                          <Icon className={`h-5 w-5 ${styles.icon}`} />
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles.badge}`}
                        >
                          {technology.shortTitle}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-semibold text-slate-900">
                        {technology.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {technology.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {technology.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-50 border border-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center text-xs font-semibold text-slate-700 transition-colors group-hover:text-blue-600">
                        Explore capability
                        <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            ONE ECOSYSTEM
        ====================================================== */}

        <section className="bg-white py-24">
          <div className="container mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-center">
              {/* LEFT */}

              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                  Connected Technology
                </p>

                <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                  One Ecosystem.
                  <span className="block text-slate-400">
                    Infinite Possibilities.
                  </span>
                </h2>

                <p className="mt-5 max-w-lg text-sm md:text-base leading-7 text-slate-500">
                  Technology becomes more powerful when everything works
                  together. We connect AI, data, cloud, security and
                  engineering into one intelligent ecosystem.
                </p>

                <div className="mt-7">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    Build your ecosystem
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              {/* RIGHT */}

              <div className="grid gap-4 sm:grid-cols-2">
                {stackItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.08,
                      }}
                      className={`rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 transition-all hover:bg-white hover:shadow-lg ${
                        index === 4 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200">
                          <Icon className="h-5 w-5 text-blue-600" />
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            HOW WE BUILD
        ====================================================== */}

        <section className="bg-[#f7f9fc] py-24">
          <div className="container mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Our Engineering Approach
              </p>

              <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                From idea to intelligent system.
              </h2>

              <p className="mt-4 text-sm md:text-base leading-7 text-slate-500">
                We don't just implement technology. We create solutions that
                are designed to solve business problems and evolve over time.
              </p>
            </div>

            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {buildSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold tracking-tight text-slate-200">
                      {step.number}
                    </span>

                    <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
                  </div>

                  <h3 className="mt-7 text-base font-semibold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNOLOGY IMPACT
        ====================================================== */}

        <section className="bg-white py-24">
          <div className="container mx-auto max-w-7xl px-5 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-12">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Zap className="h-5 w-5" />
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold text-slate-900">
                    Technology with measurable impact.
                  </h2>
                </div>

                <div className="lg:col-span-2 grid sm:grid-cols-3 gap-6">
                  <div>
                    <p className="text-3xl font-semibold text-slate-900">
                      AI-first
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Intelligent systems designed around real business
                      outcomes.
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-semibold text-slate-900">
                      Cloud-ready
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Flexible architectures built to scale with your
                      organization.
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-semibold text-slate-900">
                      Secure
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Security and governance embedded throughout the
                      technology lifecycle.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA
        ====================================================== */}

        <section className="bg-[#07111f] py-24 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
          </div>

          <div className="relative z-10 container mx-auto max-w-4xl px-5 text-center">
            <Layers3 className="mx-auto h-8 w-8 text-blue-300" />

            <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Ready to build what's next?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm md:text-base leading-7 text-slate-400">
              Let's combine the right technologies to create a smarter,
              scalable digital future for your business.
            </p>

            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <div className="bg-[#020617] text-white">
        <Footer />
      </div>
    </div>
  );
};

export default Technology;