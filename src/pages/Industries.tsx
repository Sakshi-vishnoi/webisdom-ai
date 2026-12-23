import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import industriesData from "@/data/industriesData";

const Industries = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-white pb-20 pt-24 sm:pb-24 sm:pt-28">

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-100/60 blur-[120px]" />

            <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-indigo-100/50 blur-[120px]" />

            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50/50 blur-[100px]" />

          </div>

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >

              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <Sparkles className="h-4 w-4" />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                Industries
              </span>

            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1,
                duration: 0.6,
              }}
              className="mt-7 max-w-5xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl"
            >
              Technology built
              <span className="block text-slate-300">
                around your industry.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.6,
              }}
              className="mt-7 max-w-2xl text-lg leading-8 text-slate-500"
            >
              We combine AI, data, automation, cloud, and modern
              technology to solve industry-specific challenges and
              create measurable business value.
            </motion.p>

          </div>

        </section>

        {/* =====================================================
            INDUSTRIES
        ===================================================== */}

        <section className="border-t border-slate-100 bg-slate-50 py-16 sm:py-20">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Industry Expertise
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Explore our industries
                </h2>

              </div>

              <p className="max-w-md text-sm leading-6 text-slate-500">
                Discover technology solutions designed around the
                unique needs of modern industries.
              </p>

            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {industriesData.map((industry, index) => {

                const Icon = industry.icon;

                return (
                  <motion.div
                    key={industry.slug}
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
                      delay: index * 0.04,
                    }}
                    className="group"
                  >

                    <Link
                      to={`/industry/${industry.slug}`}
                      className="relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-2xl hover:shadow-cyan-100/40"
                    >

                      <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />

                      <div className="flex items-center justify-between">

                        <span className="text-xs font-black tracking-wider text-slate-300">
                          {industry.number}
                        </span>

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 transition-all duration-300 group-hover:bg-cyan-600 group-hover:text-white">

                          <Icon className="h-4 w-4" />

                        </div>

                      </div>

                      <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-600">
                        Industry
                      </p>

                      <h3 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                        {industry.title}
                      </h3>

                      <p className="mt-3 text-sm font-medium text-slate-400">
                        {industry.shortTitle}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {industry.tagline}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-8">

                        <span className="text-xs font-bold text-slate-400 transition-colors group-hover:text-cyan-600">
                          Explore Industry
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
            CTA
        ===================================================== */}

        <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">

          <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Industry-specific solutions
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Let's solve your industry's biggest challenges.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Combine industry knowledge with AI, automation, data,
              cloud, and modern technology to create solutions built
              around your business.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Talk to our team

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default Industries;
