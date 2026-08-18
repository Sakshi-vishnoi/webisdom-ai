"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Workflow,
  MonitorSmartphone,
  Factory,
  ShieldCheck,
  LockKeyhole,
  RefreshCw,
  Sparkles,
  Database,
} from "lucide-react";
import { Link } from "react-router-dom";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import aiDigitalTransformationData from "@/data/aiDigitalTransformationData";

const AIDigitalTransformation = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-[#07111f] pb-20 pt-28 sm:pb-28 sm:pt-32">

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-cyan-400/[0.08] blur-[130px]" />

            <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

            <div className="absolute bottom-[-200px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[150px]" />

          </div>

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">

              {/* HERO TEXT */}

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">

                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
                    AI Digital Transformation
                  </span>

                </div>

                <h1 className="max-w-4xl text-[42px] font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-[68px]">

                  Transform your business

                  <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                    with intelligent technology.
                  </span>

                </h1>

                <p className="mt-7 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">

                  Combine AI, automation, data, modern technology, and
                  intelligent operations to build an organization ready for
                  continuous change.

                </p>

                <div className="mt-8 flex flex-wrap gap-3">

                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
                  >
                    Start your transformation

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                  </Link>

                  <a
                    href="#capabilities"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-white/60 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                  >
                    Explore capabilities
                  </a>

                </div>

              </motion.div>

              {/* HERO VISUAL */}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative mx-auto h-[430px] w-full max-w-[500px]"
              >

                <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] animate-[spin_35s_linear_infinite]" />

                <div className="absolute left-1/2 top-1/2 h-[245px] w-[245px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.08] animate-[spin_22s_linear_infinite_reverse]" />

                <div className="absolute left-1/2 top-1/2 h-[160px] w-[160px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/[0.08]" />

                {/* Center */}

                <div className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/20 bg-[#0d1c2c] shadow-[0_0_90px_rgba(34,211,238,0.15)]">

                  <div className="text-center">

                    <BrainCircuit className="mx-auto h-8 w-8 text-cyan-300" />

                    <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">
                      Intelligent
                    </p>

                  </div>

                </div>

                {/* Nodes */}

                {[
                  {
                    icon: BrainCircuit,
                    position: "left-4 top-1/2",
                  },
                  {
                    icon: Building2,
                    position: "right-4 top-1/2",
                  },
                  {
                    icon: Workflow,
                    position: "left-1/2 top-2",
                  },
                  {
                    icon: RefreshCw,
                    position: "bottom-2 left-1/2",
                  },
                  {
                    icon: ShieldCheck,
                    position: "left-[14%] top-[19%]",
                  },
                  {
                    icon: Factory,
                    position: "right-[14%] bottom-[19%]",
                  },
                ].map((node, index) => {

                  const Icon = node.icon;

                  return (
                    <div
                      key={index}
                      className={`absolute ${node.position} z-10 -translate-x-1/2 -translate-y-1/2 animate-[pulse_4s_ease-in-out_infinite]`}
                      style={{
                        animationDelay: `${index * 450}ms`,
                      }}
                    >

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-xl">

                        <Icon className="h-5 w-5 text-cyan-300" />

                      </div>

                    </div>
                  );
                })}

                {/* Lines */}

                <div className="absolute left-1/2 top-[16%] h-[34%] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-300/20 to-transparent" />

                <div className="absolute bottom-[16%] left-1/2 h-[34%] w-px -translate-x-1/2 bg-gradient-to-t from-blue-300/20 to-transparent" />

                <div className="absolute left-[16%] top-1/2 h-px w-[34%] bg-gradient-to-r from-blue-300/20 to-transparent" />

                <div className="absolute right-[16%] top-1/2 h-px w-[34%] bg-gradient-to-l from-violet-300/20 to-transparent" />

              </motion.div>

            </div>

          </div>

        </section>

        {/* =====================================================
            INTRO
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
                  Intelligent transformation
                </p>

                <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">

                  Move beyond digital.

                  <span className="block text-slate-400">
                    Build intelligent.
                  </span>

                </h2>

              </div>

              <div className="max-w-2xl">

                <p className="text-base leading-8 text-slate-500">

                  Digital transformation is evolving. Organizations are
                  moving from simply digitizing processes to creating
                  intelligent systems that can understand information,
                  automate work, support decisions, and continuously improve.

                </p>

                <p className="mt-5 text-base leading-8 text-slate-500">

                  Our AI Digital Transformation capabilities bring together
                  AI strategy, enterprise AI, automation, digital workplace,
                  smart operations, governance, security, and modernization.

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            CAPABILITIES
        ===================================================== */}

        <section
          id="capabilities"
          className="border-y border-slate-100 bg-[#f8fafc] py-20 sm:py-24"
        >

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-14 max-w-2xl">

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
                Transformation capabilities
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">

                Eight capabilities.

                <span className="block text-slate-400">
                  One intelligent transformation.
                </span>

              </h2>

            </div>

            <div className="border-t border-slate-200">

              {aiDigitalTransformationData.map((item, index) => {

                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                    }}
                  >

                    <Link
                      to={`/ai-digital-transformation/${item.slug}`}
                      className="group relative flex flex-col gap-5 border-b border-slate-200 py-8 transition-all duration-500 hover:px-4 sm:flex-row sm:items-center sm:gap-8"
                    >

                      <span className="w-8 shrink-0 text-[11px] font-bold text-slate-300">
                        {item.number}
                      </span>

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 transition-all duration-300 group-hover:bg-slate-950 group-hover:text-cyan-300 group-hover:ring-slate-950">

                        <Icon className="h-5 w-5" />

                      </div>

                      <div className="flex-1">

                        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-600">
                          {item.category}
                        </p>

                        <h3 className="mt-1.5 text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-600">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                          {item.tagline}
                        </p>

                      </div>

                      <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-slate-900" />

                    </Link>

                  </motion.div>
                );
              })}

            </div>

          </div>

        </section>

        {/* =====================================================
            TRANSFORMATION MODEL
        ===================================================== */}

        <section className="bg-[#07111f] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                  Transformation model
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">

                  Strategy.

                  <span className="text-white/35">
                    {" "}Intelligence.
                  </span>

                  <span className="block text-white/35">
                    Scale.
                  </span>

                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">

                  We help organizations move from isolated technology
                  initiatives toward connected intelligent capabilities that
                  create measurable business value.

                </p>

              </div>

              <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">

                {[
                  {
                    icon: BrainCircuit,
                    title: "AI",
                    text: "Embed intelligence into products, processes, and decisions.",
                  },
                  {
                    icon: Workflow,
                    title: "Automation",
                    text: "Reduce repetitive work and make processes more efficient.",
                  },
                  {
                    icon: Database,
                    title: "Data",
                    text: "Create trusted data foundations for intelligent decisions.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Governance",
                    text: "Build responsible and secure AI capabilities.",
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="group">

                      <Icon className="h-6 w-6 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />

                      <h3 className="mt-4 text-sm font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-white/40">
                        {item.text}
                      </p>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            FINAL CTA
        ===================================================== */}

        <section className="relative overflow-hidden bg-white py-20 sm:py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/50 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <Sparkles className="mx-auto h-7 w-7 text-cyan-500" />

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
              Ready for what's next?
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">

              Build an intelligent
              <span className="block text-slate-400">
                organization.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">

              From AI strategy to modernization, create the capabilities
              needed to continuously adapt, innovate, and grow.

            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-cyan-500"
            >

              Start a conversation

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default AIDigitalTransformation;