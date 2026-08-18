import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Blocks,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Network,
  Plug,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

import technologyData from "../data/technologyData";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const iconMap: Record<string, React.ElementType> = {
  ai: BrainCircuit,
  "machine-learning": BrainCircuit,
  "generative-ai": Sparkles,
  cloud: Cloud,
  "data-engineering": Database,
  blockchain: Blocks,
  cybersecurity: ShieldCheck,
  devops: GitBranch,
  "api-integration": Plug,
};

const stackItems = [
  {
    icon: BrainCircuit,
    title: "Intelligence Layer",
    text: "AI, Machine Learning, Generative AI and intelligent agents.",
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
      "We develop, integrate and test digital solutions using modern technology stacks.",
  },
  {
    number: "04",
    title: "Scale",
    description:
      "Your solution evolves with your business through automation, optimization and continuous improvement.",
  },
];

export default function Technology() {
  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-28 lg:py-32">

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />

            <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px]" />

            <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />

            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                backgroundSize: "55px 55px",
              }}
            />

          </div>

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

              {/* LEFT */}

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-cyan-300">
                    <Sparkles className="h-4 w-4" />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                    Technology
                  </span>

                </div>

                <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">

                  Technology that

                  <span className="block bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                    moves intelligence forward.
                  </span>

                </h1>

                <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                  We combine AI, cloud, data, security and modern engineering
                  to build digital systems that are smarter, faster and ready
                  to scale.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">

                  <a
                    href="#technologies"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
                  >
                    Explore Technology
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                  >
                    Talk to an Expert
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                </div>

                <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-400">

                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Enterprise Ready
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    Cloud Native
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    AI First
                  </span>

                </div>

              </motion.div>


              {/* RIGHT VISUAL */}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative mx-auto w-full max-w-lg"
              >

                <div className="relative aspect-square">

                  <div className="absolute inset-12 rounded-full border border-white/10" />

                  <div className="absolute inset-24 rounded-full border border-cyan-400/20" />

                  <div className="absolute inset-32 rounded-full bg-cyan-400/10 blur-3xl" />

                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 25,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-16 rounded-full border border-dashed border-white/10"
                  />

                  <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[36px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl">

                    <div className="text-center">

                      <BrainCircuit className="mx-auto h-12 w-12 text-cyan-300" />

                      <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/50">
                        Webisdom AI
                      </p>

                    </div>

                  </div>


                  {[
                    {
                      icon: BrainCircuit,
                      label: "AI",
                      position: "left-0 top-12",
                    },
                    {
                      icon: Database,
                      label: "Data",
                      position: "right-0 top-20",
                    },
                    {
                      icon: Cloud,
                      label: "Cloud",
                      position: "right-3 bottom-20",
                    },
                    {
                      icon: ShieldCheck,
                      label: "Security",
                      position: "left-4 bottom-16",
                    },
                    {
                      icon: Code2,
                      label: "Engineering",
                      position: "left-1/2 bottom-0 -translate-x-1/2",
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
                          duration: 3 + index * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={`absolute ${node.position} flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 backdrop-blur-xl`}
                      >

                        <Icon className="h-4 w-4 text-cyan-300" />

                        <span className="text-xs font-semibold text-white/80">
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

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-5xl px-5 text-center">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                Our Technology Foundation
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">

                Built on technology.

                <span className="text-slate-300">
                  {" "}Designed for outcomes.
                </span>

              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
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
          className="scroll-mt-20 border-y border-slate-100 bg-slate-50 py-20 sm:py-24"
        >

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Explore Our Capabilities
                </p>

                <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
                  Technology built around your needs
                </h2>

              </div>

              <p className="max-w-md text-sm leading-6 text-slate-500">
                A connected technology ecosystem covering intelligence,
                infrastructure, data, security and integration.
              </p>

            </div>


            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {technologyData.map((technology, index) => {

                const Icon = iconMap[technology.slug] || Zap;

                return (
                  <motion.div
                    key={technology.slug}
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
                      amount: 0.15,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                    }}
                    className="group"
                  >

                    <Link
                      to={`/technology/${technology.slug}`}
                      className="relative flex min-h-[350px] h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-2xl hover:shadow-cyan-100/40"
                    >

                      <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 transition-all duration-500 group-hover:w-full" />

                      <div className="flex items-center justify-between">

                        <span className="text-xs font-black tracking-wider text-slate-300">
                          {technology.number}
                        </span>

                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 transition-all duration-300 group-hover:bg-cyan-600 group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>

                      </div>

                      <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-600">
                        {technology.category}
                      </p>

                      <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                        {technology.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {technology.shortDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">

                        {technology.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[10px] font-semibold text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}

                      </div>

                      <div className="mt-auto flex items-center justify-between pt-7">

                        <span className="text-xs font-bold text-slate-400 transition-colors group-hover:text-cyan-600">
                          Explore Technology
                        </span>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all group-hover:border-cyan-600 group-hover:bg-cyan-600 group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>

                      </div>

                    </Link>

                  </motion.div>
                );

              })}

            </div>

          </div>

        </section>


        {/* =====================================================
            ONE ECOSYSTEM
        ====================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">

              <motion.div
                initial={{
                  opacity: 0,
                  x: -25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
              >

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Connected Technology
                </p>

                <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">

                  One Ecosystem.

                  <span className="block text-slate-300">
                    Infinite Possibilities.
                  </span>

                </h2>

                <p className="mt-6 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                  Technology becomes more powerful when everything works
                  together. We connect AI, data, cloud, security and
                  engineering into one intelligent ecosystem.
                </p>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-cyan-600"
                >
                  Build Your Ecosystem
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </motion.div>


              <div className="grid gap-4 sm:grid-cols-2">

                {stackItems.map((item, index) => {

                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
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
                        duration: 0.5,
                        delay: index * 0.07,
                      }}
                      className={`rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:bg-white hover:shadow-xl ${
                        index === 4 ? "sm:col-span-2" : ""
                      }`}
                    >

                      <div className="flex items-start gap-4">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-cyan-600 shadow-sm">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div>

                          <h3 className="font-bold text-slate-950">
                            {item.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-500">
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
            BUILD PROCESS
        ====================================================== */}

        <section className="bg-slate-950 py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-12 max-w-2xl">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                How We Build
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                From technology to transformation.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                We combine technology expertise with business understanding
                to create solutions that are practical, scalable and built
                for long-term impact.
              </p>

            </div>


            <div className="grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 md:grid-cols-4">

              {buildSteps.map((step, index) => (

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
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="bg-slate-950 p-7 sm:p-8"
                >

                  <span className="text-xs font-black tracking-widest text-cyan-400">
                    {step.number}
                  </span>

                  <h3 className="mt-7 text-xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>

                </motion.div>

              ))}

            </div>

          </div>

        </section>


        {/* =====================================================
            CTA
        ====================================================== */}

        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <Sparkles className="h-6 w-6" />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              Build What's Next
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Ready to build with modern technology?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              Let's explore how AI, cloud, data and modern engineering
              can help your organization create measurable business impact.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-cyan-600"
            >
              Talk to Our Experts
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}