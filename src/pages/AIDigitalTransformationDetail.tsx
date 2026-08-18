"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import aiDigitalTransformationData from "@/data/aiDigitalTransformationData";

const AIDigitalTransformationDetail = () => {

  const { id } = useParams<{ id: string }>();

  const item = aiDigitalTransformationData.find(
    (service) => service.slug === id
  );

  /* =====================================================
     INVALID SLUG
  ===================================================== */

  if (!item) {
    return (
      <>
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center bg-white px-5">

          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              AI Digital Transformation
            </p>

            <h1 className="mt-4 text-4xl font-bold text-slate-950">
              Capability not found
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-500">
              The transformation capability you're looking for doesn't exist
              or may have been moved.
            </p>

            <Link
              to="/ai-digital-transformation"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to AI Digital Transformation
            </Link>

          </div>

        </main>

        <Footer />
      </>
    );
  }

  const Icon = item.icon;

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-[#07111f] pb-20 pt-28 sm:pb-24 sm:pt-32">

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-cyan-400/[0.08] blur-[130px]" />

            <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

            <div className="absolute bottom-[-200px] left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[140px]" />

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

            <Link
              to="/ai-digital-transformation"
              className="group mb-10 inline-flex items-center gap-2 text-xs font-semibold text-white/45 transition hover:text-white"
            >

              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />

              All AI Transformation Capabilities

            </Link>

            <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">

              {/* CONTENT */}

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >

                <div className="flex items-center gap-3">

                  <span className="text-xs font-bold text-white/25">
                    {item.number}
                  </span>

                  <span className="h-px w-8 bg-cyan-400/40" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                    {item.category}
                  </span>

                </div>

                <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[70px]">

                  {item.title}

                </h1>

                <p className="mt-6 max-w-2xl text-xl leading-8 text-white/55">

                  {item.tagline}

                </p>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40">

                  {item.description}

                </p>

              </motion.div>

              {/* ICON VISUAL */}

              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]"
              >

                <div className="absolute inset-0 rounded-full border border-white/[0.06] animate-[spin_30s_linear_infinite]" />

                <div className="absolute inset-[35px] rounded-full border border-cyan-300/[0.08] animate-[spin_20s_linear_infinite_reverse]" />

                <div className="absolute inset-[75px] rounded-full border border-blue-300/[0.08]" />

                <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[32px] border border-cyan-300/20 bg-[#0d1c2c] shadow-[0_0_100px_rgba(34,211,238,0.14)] sm:h-36 sm:w-36">

                  <Icon className="h-14 w-14 text-cyan-300" />

                </div>

              </motion.div>

            </div>

          </div>

        </section>

        {/* =====================================================
            OVERVIEW
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr]">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
                  Overview
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">

                  Intelligent transformation
                  <span className="block text-slate-400">
                    built around your business.
                  </span>

                </h2>

              </div>

              <div className="max-w-3xl">

                <p className="text-base leading-8 text-slate-500">
                  {item.description}
                </p>

                <p className="mt-5 text-base leading-8 text-slate-500">

                  Our approach focuses on practical implementation,
                  measurable outcomes, scalable technology, and long-term
                  organizational value.

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            FEATURES
        ===================================================== */}

        <section className="border-y border-slate-100 bg-[#f8fafc] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-14">

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
                Capabilities
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">

                What we deliver

              </h2>

            </div>

            <div className="grid gap-x-12 gap-y-0 md:grid-cols-2">

              {item.features.map((feature, index) => (

                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                  }}
                  className="group border-t border-slate-200 py-8"
                >

                  <div className="flex gap-5">

                    <span className="text-[10px] font-bold text-slate-300">
                      0{index + 1}
                    </span>

                    <div>

                      <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-600">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {feature.description}
                      </p>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* =====================================================
            BENEFITS
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr]">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
                  Business impact
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">

                  Designed for
                  <span className="block text-slate-400">
                    measurable outcomes.
                  </span>

                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">

                  Technology transformation should create meaningful
                  improvements for your organization, employees, customers,
                  and operations.

                </p>

              </div>

              <div className="grid sm:grid-cols-2">

                {item.benefits.map((benefit, index) => (

                  <div
                    key={benefit}
                    className="group flex items-center gap-3 border-b border-slate-200 py-5 transition-all duration-300 hover:pl-2"
                  >

                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500 transition-transform group-hover:scale-110" />

                    <span className="text-sm font-medium text-slate-700">
                      {benefit}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            USE CASES
        ===================================================== */}

        <section className="bg-[#07111f] py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                  Applications
                </p>

                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">

                  Where it can
                  <span className="block text-white/35">
                    make an impact.
                  </span>

                </h2>

              </div>

              <div className="grid sm:grid-cols-2">

                {item.useCases.map((useCase, index) => (

                  <div
                    key={useCase}
                    className="group flex items-center gap-4 border-b border-white/10 py-5"
                  >

                    <span className="text-[10px] font-bold text-white/20">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-medium text-white/65 transition-colors group-hover:text-cyan-300">
                      {useCase}
                    </span>

                    <ArrowUpRight className="ml-auto h-4 w-4 text-white/20 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            CTA
        ===================================================== */}

        <section className="relative overflow-hidden bg-white py-20 sm:py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/50 blur-[130px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <Sparkles className="mx-auto h-7 w-7 text-cyan-500" />

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-600">
              Let's transform
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">

              Ready to make
              <span className="block text-slate-400">
                technology intelligent?
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">

              Let's explore how {item.title.toLowerCase()} can help your
              organization create measurable business value.

            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-cyan-500"
              >

                Talk to our team

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

              </Link>

              <Link
                to="/ai-digital-transformation"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
              >

                Explore all capabilities

              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default AIDigitalTransformationDetail;