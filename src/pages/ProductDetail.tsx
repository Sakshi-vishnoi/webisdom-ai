import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  Sparkles,
  Zap,
} from "lucide-react";

import productsData from "../data/productsData";
import productContent from "../data/productContent";
import ServiceContentPage from "./ServiceContentPage";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ProductDetail() {

  // =====================================================
  // GET PRODUCT SLUG FROM URL
  // =====================================================

  const { productSlug } = useParams<{ productSlug: string }>();

  // =====================================================
  // FIND PRODUCT
  // =====================================================

  const slug = productSlug
    ? decodeURIComponent(productSlug).trim().toLowerCase()
    : "";

  // Products with a full content document use the new page layout
  const richContent = productContent[slug];
  if (richContent) {
    return <ServiceContentPage content={richContent} />;
  }

  const product = productsData.find(
    (item) => item.slug.toLowerCase() === slug
  );

  // =====================================================
  // DEBUG testing logs
  // =====================================================

  console.log("Product URL slug:", productSlug);
  console.log("Processed slug:", slug);
  console.log("Product found:", product);

  // =====================================================
  // PRODUCT NOT FOUND
  // =====================================================

  if (!product) {
    return (
      <>
        <Header />

        <main className="min-h-screen bg-white px-6 pb-24 pt-32">

          <div className="mx-auto max-w-2xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">

              <Sparkles className="h-7 w-7" />

            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-cyan-600">
              Product Not Found
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">
              We couldn't find this product.
            </h1>

            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-500">
              The product you're looking for may have been moved,
              renamed or is not available.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white transition hover:bg-cyan-600"
              >
                View All Products

                <ArrowRight className="h-4 w-4" />

              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-cyan-200 hover:bg-cyan-50"
              >
                Talk to Experts
              </Link>

            </div>

          </div>

        </main>

        <Footer />
      </>
    );
  }

  // =====================================================
  // MAIN PRODUCT PAGE
  // =====================================================

  return (
    <>
      <Header />

      <main className="min-h-screen overflow-hidden bg-white text-slate-900">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-white pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-28">

          {/* Background */}

          <div className="pointer-events-none absolute inset-0">

            <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-cyan-100/60 blur-[120px]" />

            <div className="absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-indigo-100/50 blur-[120px]" />

            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50 blur-[100px]" />

          </div>

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            {/* =================================================
                BREADCRUMB
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="mb-10 flex items-center gap-2 text-xs font-medium text-slate-400"
            >

              <Link
                to="/products"
                className="transition hover:text-cyan-600"
              >
                Products
              </Link>

              <ChevronRight className="h-3.5 w-3.5" />

              <span className="text-slate-600">
                {product.title}
              </span>

            </motion.div>

            {/* =================================================
                HERO GRID
            ================================================= */}

            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">

              {/* =================================================
                  LEFT CONTENT
              ================================================= */}

              <div>

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                  className="mb-6 flex items-center gap-3"
                >

                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">

                    <Sparkles className="h-4 w-4" />

                  </span>

                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                    {product.category}
                  </span>

                </motion.div>

                <motion.h1
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl"
                >
                  {product.title}
                </motion.h1>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1,
                  }}
                  className="mt-7 max-w-2xl text-2xl font-semibold leading-tight text-cyan-600 sm:text-3xl"
                >
                  {product.tagline}
                </motion.p>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.2,
                  }}
                  className="mt-6 max-w-2xl text-base leading-7 text-slate-500"
                >
                  {product.description}
                </motion.p>

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3,
                  }}
                  className="mt-9 flex flex-wrap gap-4"
                >

                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-slate-200 transition hover:-translate-y-0.5 hover:bg-cyan-600"
                  >
                    Talk to Our Experts

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                  </Link>

                  <a
                    href="#features"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-cyan-200 hover:bg-cyan-50"
                  >
                    Explore Product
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
                }}
                className="relative"
              >

                <div className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-200/70">

                  <div className="relative min-h-[430px] overflow-hidden rounded-[27px] bg-slate-950">

                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950" />

                    <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

                    <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

                    {/* Grid */}

                    <div
                      className="absolute inset-0 opacity-[0.08]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                        backgroundSize: "42px 42px",
                      }}
                    />

                    {/* Center */}

                    <div className="relative flex min-h-[430px] flex-col items-center justify-center p-8 text-center">

                      <motion.div
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 2, 0, -2, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 text-cyan-300 shadow-2xl backdrop-blur-xl"
                      >

                        <Layers3 className="h-10 w-10" />

                      </motion.div>

                      <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                        Webisdom AI
                      </p>

                      <h2 className="mt-4 max-w-md text-3xl font-black leading-tight text-white sm:text-4xl">
                        {product.title}
                      </h2>

                      <div className="mt-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium text-white/60 backdrop-blur-xl">

                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                        Intelligent Product

                      </div>

                    </div>

                    {/* Floating top */}

                    <div className="absolute left-5 top-5 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:block">

                      <div className="flex items-center gap-3">

                        <Zap className="h-4 w-4 text-cyan-400" />

                        <div>

                          <p className="text-[10px] uppercase tracking-wider text-white/40">
                            Product
                          </p>

                          <p className="mt-0.5 text-xs font-semibold text-white">
                            AI Powered
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* Floating bottom */}

                    <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl sm:block">

                      <div className="flex items-center gap-3">

                        <span className="h-2 w-2 rounded-full bg-emerald-400" />

                        <div>

                          <p className="text-[10px] uppercase tracking-wider text-white/40">
                            Status
                          </p>

                          <p className="mt-0.5 text-xs font-semibold text-white">
                            Built to Scale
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
            OVERVIEW
        ===================================================== */}

        <section className="border-y border-slate-100 bg-slate-50 py-16 sm:py-20">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                  Product Overview
                </p>

                <h2 className="mt-4 max-w-xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Technology built around real business needs.
                </h2>

              </div>

              <p className="max-w-xl text-base leading-7 text-slate-500">
                {product.description}
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            FEATURES
        ===================================================== */}

        <section
          id="features"
          className="bg-white py-20 sm:py-24"
        >

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-12 max-w-2xl">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                Product Capabilities
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Everything you need to move faster.
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-500">
                Powerful capabilities designed to help your teams
                work smarter, automate processes and create better
                digital experiences.
              </p>

            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {product.features.map((feature, index) => (

                <motion.div
                  key={`${feature.title}-${index}`}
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
                  className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-100/40"
                >

                  <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500 group-hover:w-full" />

                  <div className="flex items-start justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 transition-all group-hover:bg-cyan-600 group-hover:text-white">

                      <Sparkles className="h-5 w-5" />

                    </div>

                    <span className="text-xs font-bold text-slate-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-950">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">

                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      Capability
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all group-hover:border-cyan-600 group-hover:bg-cyan-600 group-hover:text-white">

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
        ===================================================== */}

        <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">

          <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                  Business Impact
                </p>

                <h2 className="mt-4 max-w-xl text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Built to create measurable impact.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                  Give your teams the technology they need to
                  automate work, make better decisions and create
                  stronger digital experiences.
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

                {product.benefits.map((benefit, index) => (

                  <motion.div
                    key={`${benefit}-${index}`}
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
            USE CASES
        ===================================================== */}

        <section className="bg-white py-20 sm:py-24">

          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="mb-12">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
                Use Cases
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Built for real-world applications.
              </h2>

            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {product.useCases.map((useCase, index) => (

                <motion.div
                  key={`${useCase}-${index}`}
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
                    duration: 0.45,
                    delay: index * 0.05,
                  }}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-cyan-600 transition group-hover:bg-cyan-50">

                    <CheckCircle2 className="h-5 w-5" />

                  </div>

                  <span className="text-sm font-semibold text-slate-700">
                    {useCase}
                  </span>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        {/* =====================================================
            CTA
        ===================================================== */}

        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100/60 blur-[100px]" />

          <div className="relative mx-auto max-w-4xl px-5 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">

              <Sparkles className="h-6 w-6" />

            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
              Build What's Next
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Ready to transform your business?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
              Let's explore how {product.title} can help your
              organization work smarter, move faster and create
              measurable business impact.
            </p>

            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:bg-cyan-600"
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
