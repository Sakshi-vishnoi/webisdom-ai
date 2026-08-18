"use client";

import React, { useEffect, useRef, useState } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Database,
  Layers3,
  Network,
  Settings2,
  Sparkles,
  CheckCircle2,
  MoveUpRight,
  Workflow,
  Zap,
  Target,
  ShieldCheck,
  TrendingUp,
  BarChart3,
} from "lucide-react";

import { Link } from "react-router-dom";

/* =========================================================
   CONSULTING SERVICES
========================================================= */

const consultingServices = [
  {
    title: "Digital Transformation",
    description:
      "Modernize operations, customer experiences, and technology with a practical transformation strategy designed around measurable business outcomes.",
    icon: Sparkles,
    number: "01",
    href: "/consulting/digital-transformation",
  },
  {
    title: "AI",
    description:
      "Identify high-value AI opportunities and turn them into practical, scalable solutions that improve productivity and business performance.",
    icon: BrainCircuit,
    number: "02",
    href: "/consulting/ai",
  },
  {
    title: "Technology",
    description:
      "Build the right technology strategy, architecture, and engineering foundation to support your organization's long-term growth.",
    icon: Layers3,
    number: "03",
    href: "/consulting/technology",
  },
  {
    title: "Data",
    description:
      "Transform fragmented data into trusted information and actionable insights that support faster, smarter decision-making.",
    icon: Database,
    number: "04",
    href: "/consulting/data",
  },
  {
    title: "Cloud",
    description:
      "Design secure, scalable, and cost-efficient cloud environments that support agility, performance, and continuous innovation.",
    icon: Cloud,
    number: "05",
    href: "/consulting/cloud",
  },
  {
    title: "Process Automation",
    description:
      "Streamline repetitive business processes through intelligent automation that reduces manual work and improves operational efficiency.",
    icon: Workflow,
    number: "06",
    href: "/consulting/process-automation",
  },
  {
    title: "Enterprise Architecture",
    description:
      "Create a connected enterprise technology architecture that aligns business capabilities, applications, data, and infrastructure.",
    icon: Network,
    number: "07",
    href: "/consulting/enterprise-architecture",
  },
  {
    title: "Managed IT Services",
    description:
      "Keep your technology ecosystem reliable, secure, optimized, and continuously supported through managed IT capabilities.",
    icon: Settings2,
    number: "08",
    href: "/consulting/managed-it-services",
  },
];

/* =========================================================
   PROCESS
========================================================= */

const consultingProcess = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your business, technology landscape, challenges, and opportunities.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Prioritize initiatives and create a strategy aligned with measurable outcomes.",
  },
  {
    number: "03",
    title: "Transform",
    description:
      "Turn strategy into practical technology solutions, workflows, and implementations.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Measure performance, improve continuously, and scale what works.",
  },
];

/* =========================================================
   OUTCOMES
========================================================= */

const outcomes = [
  "Clear technology roadmap",
  "Reduced operational complexity",
  "Faster digital adoption",
  "Scalable technology foundation",
  "Better data-driven decisions",
  "Improved business efficiency",
];

/* =========================================================
   REVEAL HOOK
========================================================= */

const useReveal = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return {
    ref,
    visible,
  };
};

/* =========================================================
   CONSULTING PAGE
========================================================= */

const Consulting = () => {
  const intro = useReveal();
  const capabilities = useReveal();
  const value = useReveal();
  const process = useReveal();
  const outcomesSection = useReveal();

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#07111f] pt-28 sm:pt-32">

        {/* Ambient background */}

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

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">

            {/* HERO CONTENT */}

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                  Consulting & Strategy
                </span>

              </div>

              <h1 className="max-w-3xl text-[42px] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[66px]">

                Make technology

                <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                  work for your business.
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                We connect business strategy, technology, data, AI, and
                operations to help organizations move from complexity to
                measurable progress.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,255,255,0.15)]"
                >
                  Start a conversation

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/60 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                >
                  Explore capabilities
                </a>

              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="relative mx-auto h-[440px] w-full max-w-[500px]">

              {/* Rings */}

              <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] animate-[spin_30s_linear_infinite]" />

              <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.08] animate-[spin_20s_linear_infinite_reverse]" />

              {/* Center */}

              <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-300/20 bg-[#0d1c2c] shadow-[0_0_80px_rgba(34,211,238,0.12)]">

                <div className="text-center">

                  <BrainCircuit className="mx-auto h-8 w-8 text-cyan-300" />

                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/50">
                    Strategy
                  </p>

                </div>

              </div>

              {/* Nodes */}

              {[
                {
                  icon: Cloud,
                  className: "left-5 top-1/2",
                },
                {
                  icon: Database,
                  className: "right-5 top-1/2",
                },
                {
                  icon: Workflow,
                  className: "left-1/2 top-3",
                },
                {
                  icon: Network,
                  className: "bottom-3 left-1/2",
                },
                {
                  icon: Zap,
                  className: "left-[15%] top-[18%]",
                },
                {
                  icon: Target,
                  className: "right-[15%] bottom-[18%]",
                },
              ].map((node, index) => {

                const Icon = node.icon;

                return (
                  <div
                    key={index}
                    className={`absolute ${node.className} z-10 -translate-x-1/2 -translate-y-1/2 animate-[pulse_4s_ease-in-out_infinite]`}
                    style={{
                      animationDelay: `${index * 500}ms`,
                    }}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-xl">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                  </div>
                );
              })}

              {/* Connecting lines */}

              <div className="absolute left-1/2 top-[16%] h-[34%] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-300/20 to-transparent" />

              <div className="absolute bottom-[16%] left-1/2 h-[34%] w-px -translate-x-1/2 bg-gradient-to-t from-blue-300/20 to-transparent" />

              <div className="absolute left-[16%] top-1/2 h-px w-[34%] bg-gradient-to-r from-blue-300/20 to-transparent" />

              <div className="absolute right-[16%] top-1/2 h-px w-[34%] bg-gradient-to-l from-violet-300/20 to-transparent" />

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section
        ref={intro.ref}
        className={`bg-white py-20 transition-all duration-1000 sm:py-24 ${
          intro.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                Strategic perspective
              </p>

              <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Complexity shouldn't slow your business down.
              </h2>

            </div>

            <div className="max-w-2xl">

              <p className="text-base leading-8 text-slate-500">
                Modern organizations are navigating AI, cloud, data,
                automation, cybersecurity, and constantly changing customer
                expectations.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-500">
                Our consultants bring these pieces together into one
                connected strategy — helping you make better decisions and
                create technology that delivers real business value.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          WHY CONSULTING
      ===================================================== */}

      <section className="border-y border-slate-100 bg-[#f8fafc] py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                Why consulting
              </p>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Connect the pieces.

                <span className="block text-slate-400">
                  See the bigger picture.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
                Instead of solving technology challenges in isolation, we look
                at the entire ecosystem — people, processes, platforms, data,
                and business goals.
              </p>

            </div>

            <div className="space-y-7">

              {[
                {
                  icon: Target,
                  title: "Business-first thinking",
                  text: "Every technology decision starts with a measurable business objective.",
                },
                {
                  icon: Zap,
                  title: "Faster transformation",
                  text: "Move from ideas to practical execution without unnecessary complexity.",
                },
                {
                  icon: ShieldCheck,
                  title: "Built for scale",
                  text: "Create foundations that can evolve as your organization grows.",
                },
              ].map((item, index) => {

                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex gap-5 border-b border-slate-200 pb-6 transition-transform duration-300 hover:translate-x-2"
                  >

                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <Icon className="h-4 w-4" />
                    </div>

                    <div>

                      <h3 className="text-base font-semibold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-500">
                        {item.text}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CAPABILITIES
      ===================================================== */}

      <section
        id="capabilities"
        ref={capabilities.ref}
        className={`bg-white py-20 transition-all duration-1000 sm:py-24 ${
          capabilities.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mb-14 max-w-2xl">

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
              What we do
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Eight capabilities.

              <span className="block text-slate-400">
                One connected strategy.
              </span>
            </h2>

          </div>

          <div className="border-t border-slate-200">

            {consultingServices.map((service) => {

              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  to={service.href}
                  className="group relative flex flex-col gap-5 border-b border-slate-200 py-7 transition-all duration-500 hover:px-4 sm:flex-row sm:items-center sm:gap-8"
                >

                  <span className="w-8 text-[11px] font-semibold text-slate-300">
                    {service.number}
                  </span>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1">

                    <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-600">
                      {service.title}
                    </h3>

                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>

                  </div>

                  <MoveUpRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-slate-900" />

                </Link>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          VALUE
      ===================================================== */}

      <section
        ref={value.ref}
        className={`relative overflow-hidden bg-[#07111f] py-20 transition-all duration-1000 sm:py-24 ${
          value.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        <div className="pointer-events-none absolute right-[-150px] top-[-150px] h-[500px] w-[500px] rounded-full bg-cyan-400/[0.06] blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                Business + Technology
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Technology is powerful.

                <span className="block text-white/35">
                  Strategy makes it valuable.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
                We bridge the gap between ambitious business goals and the
                technology required to achieve them.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">

              {[
                {
                  value: "Strategy",
                  icon: Target,
                },
                {
                  value: "AI",
                  icon: BrainCircuit,
                },
                {
                  value: "Cloud",
                  icon: Cloud,
                },
                {
                  value: "Data",
                  icon: BarChart3,
                },
                {
                  value: "Automation",
                  icon: Workflow,
                },
                {
                  value: "Scale",
                  icon: TrendingUp,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (
                  <div key={item.value} className="group">

                    <Icon className="h-5 w-5 text-cyan-300 transition-transform duration-300 group-hover:scale-125" />

                    <p className="mt-3 text-sm font-medium text-white/70">
                      {item.value}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          PROCESS
      ===================================================== */}

      <section
        ref={process.ref}
        className={`bg-[#f8fafc] py-20 transition-all duration-1000 sm:py-24 ${
          process.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="max-w-2xl">

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
              Our approach
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              From complexity

              <span className="text-slate-400">
                {" "}to clarity.
              </span>
            </h2>

          </div>

          <div className="relative mt-14">

            <div className="absolute left-[15px] top-3 hidden h-[calc(100%-25px)] w-px bg-slate-200 md:block" />

            <div className="space-y-12">

              {consultingProcess.map((step) => (

                <div
                  key={step.number}
                  className="group relative grid gap-5 md:grid-cols-[32px_180px_1fr] md:items-start"
                >

                  <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[10px] font-bold text-slate-500 transition-all duration-300 group-hover:border-cyan-400 group-hover:bg-cyan-400 group-hover:text-white">
                    {step.number}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          OUTCOMES
      ===================================================== */}

      <section
        ref={outcomesSection.ref}
        className={`bg-white py-20 transition-all duration-1000 sm:py-24 ${
          outcomesSection.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
                The outcome
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Consulting that

                <span className="block text-slate-400">
                  creates momentum.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">
                The goal isn't another strategy document. It's giving your
                organization the clarity, capabilities, and confidence to
                move forward.
              </p>

            </div>

            <div className="grid gap-0 sm:grid-cols-2">

              {outcomes.map((outcome) => (

                <div
                  key={outcome}
                  className="group flex items-center gap-3 border-b border-slate-200 py-5 transition-all duration-300 hover:pl-2"
                >

                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500 transition-transform group-hover:scale-110" />

                  <span className="text-sm font-medium text-slate-700">
                    {outcome}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FINAL SECTION
      ===================================================== */}

      <section className="border-t border-slate-100 bg-[#f8fafc] py-16">

        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-600">
            Built for what's next
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Better decisions today.

            <span className="text-slate-400">
              {" "}Stronger technology tomorrow.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500">
            From transformation strategy to managed technology, we help
            organizations build an ecosystem ready for continuous change.
          </p>

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

    </main>
  );
};

/* =========================================================
   IMPORTANT
========================================================= */

export default Consulting;