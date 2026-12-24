"use client";

import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Target,
  Layers3,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import consultingData from "../data/consultingData";

const ConsultingDetail = () => {
  const { id } = useParams<{ id: string }>();

  const consulting = consultingData.find(
    (item) => item.slug === id
  );

  /*
   * If someone enters an invalid consulting URL,
   * show a proper fallback instead of a blank page.
   */

  if (!consulting) {
    return (
      <>
        <Header />

        <main className="flex min-h-[70vh] items-center justify-center bg-white px-5">
          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <Sparkles className="h-7 w-7 text-slate-400" />
            </div>

            <h1 className="mt-6 text-3xl font-bold text-slate-900">
              Consulting service not found
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              The consulting service you're looking for doesn't exist
              or may have been moved.
            </p>

            <Link
              to="/consulting"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Consulting
            </Link>

          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#07111f] pt-28 sm:pt-32">

        {/* Background glow */}

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-[130px]" />

          <div className="absolute right-[-120px] top-0 h-[500px] w-[500px] rounded-full bg-blue-500/[0.08] blur-[150px]" />

          <div className="absolute bottom-[-150px] left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-violet-500/[0.06] blur-[140px]" />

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

        <div className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">

          {/* Breadcrumb */}

          <div className="mb-10 flex flex-wrap items-center gap-2 text-xs text-white/40">

            <Link
              to="/consulting"
              className="transition hover:text-white"
            >
              Consulting
            </Link>

            <ChevronRight className="h-3 w-3" />

            <span className="text-cyan-300">
              {consulting.title}
            </span>

          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">

            {/* CONTENT */}

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                  {consulting.heroLabel || consulting.category}
                </span>

              </div>

              <div className="mb-5 text-sm font-bold tracking-[0.2em] text-cyan-300">
                {consulting.number}
              </div>

              <h1 className="max-w-4xl text-[42px] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[68px]">
                {consulting.h1 || consulting.title}

              </h1>

              <p className="mt-6 max-w-2xl text-xl leading-8 text-white/65">
                {consulting.tagline}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">
                {consulting.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
                >
                  Discuss your project

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                </Link>

                <Link
                  to="/consulting"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3.5 text-sm font-medium text-white/60 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />

                  All consulting
                </Link>

              </div>

            </div>

            {/* VISUAL */}

            <div className="relative mx-auto h-[390px] w-full max-w-[480px]">

              <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] animate-[spin_30s_linear_infinite]" />

              <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.08] animate-[spin_20s_linear_infinite_reverse]" />

              <div className="absolute left-1/2 top-1/2 z-10 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/20 bg-[#0d1c2c] shadow-[0_0_90px_rgba(34,211,238,0.12)]">

                <div className="text-center">

                  <Layers3 className="mx-auto h-9 w-9 text-cyan-300" />

                  <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/45">
                    Consulting
                  </p>

                </div>

              </div>

              {/* Floating labels */}

              <div className="absolute left-4 top-10 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-xl">
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                  Strategy
                </p>
                <p className="mt-1 text-sm font-semibold text-white/75">
                  Business
                </p>
              </div>

              <div className="absolute right-4 top-20 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-xl">
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                  Capability
                </p>
                <p className="mt-1 text-sm font-semibold text-white/75">
                  Technology
                </p>
              </div>

              <div className="absolute bottom-14 left-8 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-xl">
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                  Outcome
                </p>
                <p className="mt-1 text-sm font-semibold text-white/75">
                  Growth
                </p>
              </div>

              <div className="absolute bottom-5 right-8 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-xl">
                <p className="text-[9px] uppercase tracking-[0.18em] text-white/35">
                  Impact
                </p>
                <p className="mt-1 text-sm font-semibold text-white/75">
                  Scale
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          OVERVIEW
      ===================================================== */}

      <section className="bg-white py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                What we help you achieve
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {consulting.overview?.title || "Build a stronger foundation for what's next."}
              </h2>

            </div>

            <div>

              {(
                consulting.overview?.paragraphs || [
                  consulting.description,
                  "Our consulting approach combines business thinking, technology expertise, and practical execution to help organizations move from challenges to measurable outcomes.",
                ]
              ).map((text) => (
                <p key={text} className="mb-5 text-base leading-8 text-slate-500">
                  {text}
                </p>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section className="border-y border-slate-100 bg-[#f8fafc] py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mb-14 max-w-2xl">

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
              Our capabilities
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              {consulting.capabilities?.title || "How we can help."}
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              {consulting.capabilities?.intro ||
                "Practical capabilities designed around your business requirements and transformation goals."}
            </p>

          </div>

          <div className="border-t border-slate-200">

            {consulting.features.map((feature, index) => (

              <div
                key={feature.title}
                className="group grid gap-5 border-b border-slate-200 py-8 transition-all duration-300 hover:px-3 md:grid-cols-[70px_280px_1fr] md:items-center"
              >

                <span className="text-xs font-bold tracking-wider text-slate-300">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-600">
                  {feature.title}
                </h3>

                <p className="max-w-2xl text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {consulting.process && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{consulting.process.title}</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {consulting.process.steps.map((step) => (
                <div key={step.title} className="rounded-2xl border border-slate-200 p-8">
                  <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          BENEFITS
      ===================================================== */}

      <section className="bg-white py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                Business impact
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                {consulting.outcomes?.title || (
                  <>
                    Designed around
                    <span className="block text-slate-400">
                      measurable outcomes.
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
                {consulting.outcomes?.intro ||
                  "Our goal is not simply to introduce new technology. It's to create meaningful improvements across your organization."}
              </p>

            </div>

            <div className="grid gap-0 sm:grid-cols-2">

              {consulting.benefits.map((benefit) => (

                <div
                  key={benefit}
                  className="group flex items-start gap-3 border-b border-slate-200 py-5 transition-all duration-300 hover:pl-2"
                >

                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500 transition-transform group-hover:scale-110" />

                  <span className="text-sm font-medium leading-6 text-slate-700">
                    {benefit}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          INDUSTRIES / USE CASES
      ===================================================== */}

      {consulting.industries ? (
        <section className="bg-[#07111f] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              Where it fits
            </p>
            <h2 className="mt-4 max-w-2xl text-white text-3xl font-semibold tracking-tight sm:text-4xl">{consulting.industries.title}</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60">
              {consulting.industries.intro}
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {consulting.industries.items.map((item) => (
                <div key={item.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-white/60">{item.text}</p>
                  <Link to={item.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                    {item.linkText}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-[#07111f] py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                Where it fits
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Built for real
                <span className="block text-white/35">
                  business challenges.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
                Explore some of the areas where our consulting
                capabilities can create measurable value.
              </p>

            </div>

            <div className="grid gap-x-8 sm:grid-cols-2">

              {consulting.useCases.map((useCase, index) => (

                <div
                  key={useCase}
                  className="group flex items-center gap-4 border-b border-white/10 py-5"
                >

                  <span className="text-[10px] font-bold text-white/20">
                    {String(index + 1).padStart(2, "0")}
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
      )}

      {/* =====================================================
          FAQ
      ===================================================== */}

      {consulting.faq && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{consulting.faq.title}</h2>
            <Accordion type="single" collapsible className="mt-10">
              {consulting.faq.items.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                    <h3>{item.q}</h3>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-7 text-slate-500">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* =====================================================
          RELATED
      ===================================================== */}

      {consulting.related && (
        <section className="border-t border-slate-100 bg-[#f8fafc] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{consulting.related.title}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {consulting.related.items.map((item) => (
                <Link key={item.name} to={item.href} className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <h3 className="flex items-center justify-between gap-2 text-base font-semibold text-slate-900">
                    {item.name}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-cyan-600" />
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24">

        <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-cyan-100/60 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-100/60 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl px-5 text-center">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">

            <Target className="h-5 w-5" />

          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
            Ready to move forward?
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Let's build what's next.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            {consulting.ctaText ||
              "Tell us about your challenge, your goals, and where you want to go. We'll help you find the right path forward."}
          </p>

          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-600 hover:shadow-xl"
          >
            Start a conversation

            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

          </Link>

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

    </main>
  );
};

export default ConsultingDetail;
