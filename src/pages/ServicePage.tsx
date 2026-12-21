import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";

import servicesData from "../data/servicesData";
import serviceContent from "../data/serviceContent";
import ServiceContentPage from "./ServiceContentPage";

export default function ServicePage() {
  const { serviceSlug } = useParams();

  // Services with a full content document use the new page layout
  const richContent = serviceContent[serviceSlug || ""];
  if (richContent) {
    return <ServiceContentPage content={richContent} />;
  }

  const service = servicesData.find(
    (item) => item.slug === serviceSlug
  );

  /*
  =========================================================
  SERVICE NOT FOUND
  =========================================================
  */

  if (!service) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
            <Sparkles className="h-7 w-7 text-blue-600" />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            404
          </p>

          <h1 className="mt-3 text-4xl font-black text-slate-950">
            Service Not Found
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-500">
            The service you're looking for could not be found.
          </p>

          <Link
            to="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-600"
          >
            Back to Services
            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>
      </main>
    );
  }

  return (
  <>
    <Header />

    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden bg-white pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-24">

        {/* Background decorations */}

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/60 blur-[120px]" />

          <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-cyan-100/60 blur-[120px]" />

          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-50 blur-[100px]" />

        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 flex items-center gap-3"
              >

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                </span>

                <span className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                  {service.eyebrow}
                </span>

              </motion.div>


              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl"
              >
                {service.title}
              </motion.h1>


              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                }}
                className="mt-7 max-w-2xl text-2xl font-semibold leading-tight text-blue-600 sm:text-3xl"
              >
                {service.subtitle}
              </motion.p>


              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                }}
                className="mt-6 max-w-2xl text-base leading-7 text-slate-500"
              >
                {service.description}
              </motion.p>


              {/* Buttons */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                }}
                className="mt-9 flex flex-wrap gap-4"
              >

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-200 transition-all hover:-translate-y-0.5 hover:bg-blue-600"
                >
                  Let's Talk

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>


                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50"
                >
                  Explore Capabilities
                </a>

              </motion.div>

            </div>


            {/* =================================================
                RIGHT VISUAL
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                x: 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.7,
                delay: 0.15,
              }}
              className="relative"
            >

              <div className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/70">

                <div className="relative min-h-[420px] overflow-hidden rounded-[27px] bg-slate-950">

                  {/* Background */}

                  <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950" />

                  <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

                  <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />


                  {/* Grid */}

                  <div
                    className="absolute inset-0 opacity-[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
                      backgroundSize: "42px 42px",
                    }}
                  />


                  {/* Main visual */}

                  <div className="relative flex min-h-[420px] flex-col items-center justify-center p-8 text-center">

                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 text-cyan-400 shadow-2xl backdrop-blur-xl"
                    >
                      <Sparkles className="h-10 w-10" />
                    </motion.div>


                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                      Webisdom AI
                    </p>


                    <h2 className="mt-4 max-w-md text-3xl font-black leading-tight text-white sm:text-4xl">
                      {service.shortTitle}
                    </h2>


                    <div className="mt-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium text-white/60 backdrop-blur">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      Intelligent technology
                    </div>

                  </div>


                  {/* Floating cards */}

                  <div className="absolute left-5 top-5 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:block">

                    <div className="flex items-center gap-3">

                      <Zap className="h-4 w-4 text-cyan-400" />

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">
                          Technology
                        </p>

                        <p className="mt-0.5 text-xs font-semibold text-white">
                          Intelligent
                        </p>
                      </div>

                    </div>

                  </div>


                  <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:block">

                    <div className="flex items-center gap-3">

                      <span className="h-2 w-2 rounded-full bg-emerald-400" />

                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">
                          Status
                        </p>

                        <p className="mt-0.5 text-xs font-semibold text-white">
                          Ready to scale
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
      ====================================================== */}

      <section className="border-y border-slate-100 bg-slate-50 py-16 sm:py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                Our Approach
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Technology designed around your business.
              </h2>

            </div>


            <p className="max-w-xl text-base leading-7 text-slate-500">
              We combine strategy, technology, engineering and domain
              expertise to help organizations solve complex challenges
              and create measurable digital impact.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          CAPABILITIES
      ====================================================== */}

      <section
        id="capabilities"
        className="bg-white py-20 sm:py-24"
      >

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-12 max-w-2xl">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              Capabilities
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              What we can help you build.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500">
              Explore the capabilities we bring together to create
              intelligent, scalable and business-focused solutions.
            </p>

          </div>


          <div className="grid gap-5 md:grid-cols-2">

            {service.capabilities.map((item, index) => (

              <motion.div
                key={item.title}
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
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >

                <div className="absolute left-0 top-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />


                <div className="flex items-start justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">

                    <Sparkles className="h-5 w-5" />

                  </div>


                  <span className="text-xs font-bold text-slate-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                <h3 className="mt-7 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>


                <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
                  {item.description}
                </p>


                <div className="mt-7 flex items-center justify-between">

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Capability
                  </span>


                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">

                    <ArrowUpRight className="h-4 w-4" />

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BENEFITS
      ====================================================== */}

      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">

        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                Business Impact
              </p>

              <h2 className="mt-4 max-w-xl text-4xl font-black tracking-tight text-white sm:text-5xl">
                Built for measurable outcomes.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                We focus on technology that solves real business
                challenges and creates meaningful, measurable value.
              </p>


              <Link
                to="/contact"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-white"
              >
                Talk to our experts

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

            </div>


            <div className="grid gap-3 sm:grid-cols-2">

              {service.benefits.map((benefit, index) => (

                <motion.div
                  key={benefit}
                  initial={{
                    opacity: 0,
                    x: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                  }}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-400/30 hover:bg-white/[0.07]"
                >

                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />

                  <span className="text-sm leading-6 text-slate-200">
                    {benefit}
                  </span>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="bg-white py-20 sm:py-24">

        <div className="mx-auto max-w-4xl px-5 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">

            <Sparkles className="h-6 w-6" />

          </div>


          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Let's Build What's Next
          </p>


          <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Ready to transform your business?
          </h2>


          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            Let's discuss how our{" "}
            {service.title.toLowerCase()} solutions can
            help you solve your biggest business challenges.
          </p>


          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-200 transition-all hover:-translate-y-0.5 hover:bg-blue-600"
          >
            Start a Conversation

            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

        </div>

      </section>

    </main>

<Footer />
</>

  );
}
