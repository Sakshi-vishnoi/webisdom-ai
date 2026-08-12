"use client";

import React, { useEffect, useRef, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Check,
  Cpu,
  Database,
  Gauge,
  Layers3,
  LockKeyhole,
  MoveUpRight,
  Network,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

import { Link } from "react-router-dom";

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
        threshold: 0.08,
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
   CAPABILITIES
========================================================= */

const capabilities = [
  {
    number: "01",
    title: "AI Strategy",
    description:
      "Create a practical AI roadmap connected to business priorities, measurable outcomes, and long-term growth.",
    icon: BrainCircuit,
    size: "large",
    href: "/consulting/ai-strategy",
  },
  {
    number: "02",
    title: "Enterprise AI",
    description:
      "Deploy intelligent capabilities across enterprise systems, teams, and workflows.",
    icon: Building2,
    size: "small",
    href: "/consulting/enterprise-ai",
  },
  {
    number: "03",
    title: "Intelligent Automation",
    description:
      "Turn repetitive processes into intelligent, automated workflows.",
    icon: Workflow,
    size: "small",
    href: "/consulting/intelligent-automation",
  },
  {
    number: "04",
    title: "Smart Operations",
    description:
      "Use AI, analytics, and automation to make operations faster and more adaptive.",
    icon: Gauge,
    size: "small",
    href: "/consulting/smart-operations",
  },
  {
    number: "05",
    title: "AI Governance",
    description:
      "Build responsible AI frameworks covering risk, compliance, transparency, and accountability.",
    icon: ShieldCheck,
    size: "small",
    href: "/consulting/ai-governance",
  },
  {
    number: "06",
    title: "AI Security",
    description:
      "Protect models, data, identities, and AI infrastructure against emerging threats.",
    icon: LockKeyhole,
    size: "large",
    href: "/consulting/ai-security",
  },
];

/* =========================================================
   PAGE
========================================================= */

const AIDigitalTransformation = () => {
  const intro = useReveal();
  const capabilitiesSection = useReveal();
  const architecture = useReveal();
  const journey = useReveal();
  const outcomes = useReveal();

  return (
    <main className="min-h-screen overflow-hidden bg-white text-black">
      <Header />

      {/* =====================================================
    HERO — AI DIGITAL TRANSFORMATION
===================================================== */}

<section className="relative overflow-hidden bg-black text-white">
  {/* =====================================================
      BACKGROUND
  ===================================================== */}

  <div className="pointer-events-none absolute inset-0">
    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.055]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
        `,
        backgroundSize: "55px 55px",
      }}
    />

    {/* Cyan glow */}
    <div className="absolute left-[35%] top-[30%] h-[420px] w-[420px] rounded-full bg-[#06B6D4]/[0.08] blur-[130px]" />

    {/* Side glow */}
    <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#06B6D4]/[0.05] blur-[150px]" />

    {/* Large watermark */}
    <div
      className="
        absolute
        -right-10
        bottom-[-20px]
        select-none
        text-[120px]
        font-black
        uppercase
        leading-none
        tracking-[-0.08em]
        text-white/[0.025]
        sm:text-[180px]
        lg:text-[260px]
      "
    >
      AI
    </div>
  </div>

  {/* =====================================================
      MAIN CONTENT
  ===================================================== */}

  <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pb-24 lg:pt-32">
    <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">

      {/* =================================================
          LEFT CONTENT
      ================================================= */}

      <div className="max-w-3xl">

        {/* Eyebrow */}

        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-9 bg-[#06B6D4]" />

          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#06B6D4]">
            AI Digital Transformation
          </span>
        </div>

        {/* Heading */}

        <h1
          className="
            text-[46px]
            font-medium
            leading-[0.98]
            tracking-[-0.055em]
            text-white
            sm:text-6xl
            lg:text-[76px]
            xl:text-[84px]
          "
        >
          Transform how
          <br />

          <span className="text-white">
            your business
          </span>

          <br />

          <span className="text-[#06B6D4]">
            thinks.
          </span>
        </h1>

        {/* Description */}

        <p
          className="
            mt-7
            max-w-xl
            text-sm
            leading-7
            text-white/55
            sm:text-base
            sm:leading-8
          "
        >
          Reimagine your organization with AI, intelligent automation,
          connected data, and modern technology built around the way
          your business actually works.
        </p>

        {/* Actions */}

        <div className="mt-9 flex flex-wrap items-center gap-3">

          <Link
            to="/contact"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-[#06B6D4]
              px-6
              py-3.5
              text-sm
              font-semibold
              text-black
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-white
              hover:shadow-[0_15px_50px_rgba(6,182,212,0.18)]
            "
          >
            Start your transformation

            <ArrowRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </Link>

          <a
            href="#capabilities"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-white/10
              px-6
              py-3.5
              text-sm
              font-medium
              text-white/70
              transition-all
              duration-300
              hover:border-[#06B6D4]/40
              hover:text-white
            "
          >
            Explore capabilities

            <MoveUpRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>

        </div>

        {/* Bottom metrics */}

        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/10 pt-6">

          <div>
            <p className="text-xl font-semibold text-white">
              AI
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/35">
              Strategy
            </p>
          </div>

          <div>
            <p className="text-xl font-semibold text-white">
              Data
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/35">
              Intelligence
            </p>
          </div>

          <div>
            <p className="text-xl font-semibold text-white">
              Automation
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/35">
              Operations
            </p>
          </div>

        </div>
      </div>

      {/* =================================================
          RIGHT — AI SYSTEM VISUAL
      ================================================= */}

      <div className="relative mx-auto h-[390px] w-full max-w-[520px] sm:h-[440px]">

        {/* Outer frame */}

        <div
          className="
            absolute
            inset-0
            rounded-[32px]
            border
            border-white/10
            bg-white/[0.025]
            backdrop-blur-sm
          "
        />

        {/* Corner markers */}

        <div className="absolute left-5 top-5 h-5 w-5 border-l border-t border-[#06B6D4]/60" />

        <div className="absolute right-5 top-5 h-5 w-5 border-r border-t border-[#06B6D4]/60" />

        <div className="absolute bottom-5 left-5 h-5 w-5 border-b border-l border-[#06B6D4]/60" />

        <div className="absolute bottom-5 right-5 h-5 w-5 border-b border-r border-[#06B6D4]/60" />

        {/* Scanning line */}

        <div className="absolute left-8 right-8 top-1/2 h-px overflow-hidden bg-white/5">
          <div
            className="
              h-full
              w-1/3
              bg-[#06B6D4]
              shadow-[0_0_20px_rgba(6,182,212,0.8)]
              animate-[scan_4s_ease-in-out_infinite]
            "
          />
        </div>

        {/* =================================================
            CENTRAL AI CORE
        ================================================= */}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

          {/* Rings */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[220px]
              w-[220px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border
              border-[#06B6D4]/10
              animate-[spin_30s_linear_infinite]
            "
          />

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[170px]
              w-[170px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              border
              border-dashed
              border-[#06B6D4]/20
              animate-[spin_18s_linear_infinite_reverse]
            "
          />

          {/* Core */}

          <div
            className="
              relative
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              border
              border-[#06B6D4]/40
              bg-black
              shadow-[0_0_70px_rgba(6,182,212,0.18)]
            "
          >

            <div className="absolute inset-3 rounded-full border border-[#06B6D4]/20" />

            <BrainCircuit
              className="
                relative
                z-10
                h-9
                w-9
                text-[#06B6D4]
                animate-pulse
              "
            />

          </div>
        </div>

        {/* =================================================
            FLOATING SYSTEM NODES
        ================================================= */}

        {[
          {
            icon: Database,
            title: "DATA",
            subtitle: "Connected intelligence",
            className: "left-7 top-12",
          },
          {
            icon: Workflow,
            title: "AUTOMATION",
            subtitle: "Intelligent workflows",
            className: "right-7 top-24",
          },
          {
            icon: Cpu,
            title: "TECHNOLOGY",
            subtitle: "AI-ready systems",
            className: "left-8 bottom-20",
          },
          {
            icon: Users,
            title: "PEOPLE",
            subtitle: "Human + AI",
            className: "right-8 bottom-12",
          },
        ].map((node, index) => {
          const Icon = node.icon;

          return (
            <div
              key={node.title}
              className={`absolute ${node.className} group`}
              style={{
                animation: `floatNode 4s ease-in-out ${index * 700}ms infinite`,
              }}
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/80
                  px-3
                  py-2.5
                  shadow-xl
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:border-[#06B6D4]/40
                "
              >

                <div
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#06B6D4]/10
                  "
                >
                  <Icon className="h-4 w-4 text-[#06B6D4]" />
                </div>

                <div>
                  <p className="text-[9px] font-bold tracking-[0.16em] text-white">
                    {node.title}
                  </p>

                  <p className="mt-0.5 text-[8px] text-white/35">
                    {node.subtitle}
                  </p>
                </div>

              </div>
            </div>
          );
        })}

        {/* =================================================
            DATA PARTICLES
        ================================================= */}

        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-[#06B6D4]"
            style={{
              left: `${12 + ((index * 29) % 76)}%`,
              top: `${10 + ((index * 37) % 80)}%`,
              opacity: 0.2 + (index % 4) * 0.15,
              animation: `particlePulse ${
                2 + (index % 3)
              }s ease-in-out ${index * 180}ms infinite`,
            }}
          />
        ))}

        {/* Bottom system status */}

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/70 px-4 py-2 backdrop-blur-xl">

          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#06B6D4]" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Intelligent system active
          </span>

        </div>

      </div>
    </div>
  </div>

  {/* =====================================================
      BOTTOM EDGE
  ===================================================== */}

  <div className="relative z-10 border-t border-white/10">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">

      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/25">
        AI • DATA • AUTOMATION • TECHNOLOGY
      </span>

      <span className="hidden text-[9px] uppercase tracking-[0.2em] text-[#06B6D4]/60 sm:block">
        Intelligent transformation
      </span>

    </div>
  </div>
</section>
      {/* =====================================================
          INTRO — BIG STATEMENT
      ===================================================== */}

      <section
        ref={intro.ref}
        className={`relative overflow-hidden bg-white py-16 transition-all duration-1000 sm:py-20 ${
          intro.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[0.3fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#06b6d4]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                  The transformation
                </span>
              </div>
            </div>

            <div>
              <h2 className="max-w-5xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-black sm:text-5xl lg:text-6xl">
                AI isn't just a technology upgrade.
                <br />

                <span className="text-slate-400">
                  It's a new way of operating.
                </span>
              </h2>

              <div className="mt-8 grid gap-8 border-t border-slate-200 pt-7 md:grid-cols-2">
                <p className="text-sm leading-7 text-slate-500 sm:text-base">
                  Successful AI transformation requires more than implementing
                  models. Organizations need the right strategy, data,
                  technology, processes, workforce, and governance.
                </p>

                <p className="text-sm leading-7 text-slate-500 sm:text-base">
                  We connect these elements to move organizations from
                  isolated AI experiments toward intelligent enterprise
                  capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          AI SIGNAL SECTION
      ===================================================== */}

      <section className="bg-[#f5f5f5] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                AI readiness
              </p>

              <h2 className="mt-4 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                From disconnected systems
                <span className="block text-slate-400">
                  to one intelligent ecosystem.
                </span>
              </h2>
            </div>

            <div className="relative h-[210px] overflow-hidden rounded-[24px] bg-black">
              {/* horizontal signal */}

              <div className="absolute left-0 top-1/2 h-px w-full bg-[#06b6d4]/20" />

              <div className="absolute left-0 top-[30%] h-px w-full bg-white/5" />

              <div className="absolute left-0 top-[70%] h-px w-full bg-white/5" />

              {/* moving pulse */}

              <div className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#06b6d4] shadow-[0_0_25px_#06b6d4] animate-[pulse_2s_ease-in-out_infinite]" />

              {/* nodes */}

              {[
                ["DATA", "left-[10%]"],
                ["SYSTEMS", "left-[31%]"],
                ["AI", "left-[52%]"],
                ["AUTOMATION", "left-[73%]"],
                ["IMPACT", "right-[7%]"],
              ].map(([name, position], index) => (
                <div
                  key={name}
                  className={`absolute ${position} top-1/2 -translate-y-1/2`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                      index === 2
                        ? "border-[#06b6d4] bg-[#06b6d4]/10"
                        : "border-white/15 bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className={`text-[7px] font-bold tracking-[0.12em] ${
                        index === 2 ? "text-[#06b6d4]" : "text-white/45"
                      }`}
                    >
                      {name}
                    </span>
                  </div>
                </div>
              ))}

              <div className="absolute bottom-5 left-6 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />

                <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                  Intelligent flow
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES — BENTO
      ===================================================== */}

      <section
        id="capabilities"
        ref={capabilitiesSection.ref}
        className={`bg-white py-16 transition-all duration-1000 sm:py-20 ${
          capabilitiesSection.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          {/* Header */}

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#06b6d4]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                  Transformation capabilities
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Intelligence built
                <span className="block text-slate-400">
                  across the enterprise.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-slate-500">
              One transformation ecosystem connecting strategy, technology,
              people, automation, and responsible AI.
            </p>
          </div>

          {/* BENTO */}

          <div className="grid gap-4 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              const isLarge = item.size === "large";

              return (
                <Link
                  key={item.number}
                  to={item.href}
                  className={`group relative overflow-hidden rounded-[26px] border border-slate-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#06b6d4]/40 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] ${
                    isLarge ? "lg:col-span-2" : ""
                  }`}
                >
                  {/* Number */}

                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-white transition-all duration-300 group-hover:bg-[#06b6d4]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-xs font-semibold tracking-[0.15em] text-slate-300 group-hover:text-[#06b6d4]">
                      {item.number}
                    </span>
                  </div>

                  <div className={`${isLarge ? "max-w-2xl" : ""} mt-12`}>
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 transition-colors group-hover:text-[#06b6d4]">
                      Explore capability
                    </span>

                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>

                  {/* Decorative cyan line */}

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#06b6d4] transition-all duration-500 group-hover:w-full" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          ARCHITECTURE — DARK
      ===================================================== */}

      <section
        ref={architecture.ref}
        className={`relative overflow-hidden bg-black py-16 transition-all duration-1000 sm:py-20 ${
          architecture.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            {/* TEXT */}

            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#06b6d4]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                  AI architecture
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl">
                Intelligence that connects
                <span className="block text-white/35">
                  everything around it.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-7 text-white/45">
                AI becomes more powerful when it connects with the systems,
                data, workflows, and people already running your organization.
              </p>
            </div>

            {/* VISUAL */}

            <div className="relative min-h-[420px]">
              {/* Center */}

              <div className="absolute left-1/2 top-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#06b6d4]/50 bg-[#06b6d4]/10 shadow-[0_0_80px_rgba(6,182,212,0.15)]">
                <BrainCircuit className="h-9 w-9 text-[#06b6d4]" />
              </div>

              {/* Rings */}

              <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 animate-[spin_25s_linear_infinite]" />

              <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#06b6d4]/10 animate-[spin_35s_linear_infinite_reverse]" />

              {/* Lines */}

              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />

              <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />

              {/* Cards */}

              {[
                {
                  icon: Database,
                  title: "Data",
                  description: "Trusted intelligence",
                  className: "left-0 top-4",
                },
                {
                  icon: Workflow,
                  title: "Process",
                  description: "Automated workflows",
                  className: "right-0 top-4",
                },
                {
                  icon: Users,
                  title: "People",
                  description: "Human intelligence",
                  className: "bottom-4 left-0",
                },
                {
                  icon: ShieldCheck,
                  title: "Trust",
                  description: "Secure AI",
                  className: "bottom-4 right-0",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`absolute ${item.className} w-[145px] rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl transition-all duration-300 hover:border-[#06b6d4]/40 hover:bg-[#06b6d4]/5`}
                  >
                    <Icon className="h-5 w-5 text-[#06b6d4]" />

                    <p className="mt-3 text-sm font-semibold text-white">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[10px] text-white/35">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOUR FORCES — DIFFERENT LAYOUT
      ===================================================== */}

      <section className="bg-[#f5f5f5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                Transformation model
              </p>

              <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">
                Four forces.
                <span className="block text-slate-400">
                  One intelligent organization.
                </span>
              </h2>
            </div>

            <div className="grid border-l border-slate-300 sm:grid-cols-2">
              {[
                {
                  number: "01",
                  icon: Users,
                  title: "People",
                  text: "Empower teams with intelligent tools and new ways of working.",
                },
                {
                  number: "02",
                  icon: Workflow,
                  title: "Process",
                  text: "Redesign workflows around automation and intelligence.",
                },
                {
                  number: "03",
                  icon: Database,
                  title: "Data",
                  text: "Create trusted foundations for intelligent decisions.",
                },
                {
                  number: "04",
                  icon: Cpu,
                  title: "Technology",
                  text: "Build scalable AI-ready technology ecosystems.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group border-b border-r border-slate-300 p-7 transition-all duration-300 hover:bg-black hover:text-white"
                  >
                    <div className="flex items-start justify-between">
                      <Icon className="h-5 w-5 text-[#06b6d4]" />

                      <span className="text-xs text-slate-300 group-hover:text-white/30">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-12 text-xl font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500 transition-colors group-hover:text-white/45">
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
          JOURNEY — HORIZONTAL
      ===================================================== */}

      <section
        ref={journey.ref}
        className={`bg-white py-16 transition-all duration-1000 sm:py-20 ${
          journey.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#06b6d4]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                Transformation journey
              </span>
            </div>

            <h2 className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
              From AI ambition
              <span className="text-slate-400"> to real impact.</span>
            </h2>
          </div>

          {/* timeline */}

          <div className="relative">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-slate-200 md:block" />

            <div className="grid gap-8 md:grid-cols-4">
              {[
                {
                  number: "01",
                  title: "Assess",
                  text: "Understand technology, data, processes, workforce, and AI readiness.",
                },
                {
                  number: "02",
                  title: "Prioritize",
                  text: "Identify the opportunities where AI can create measurable value.",
                },
                {
                  number: "03",
                  title: "Build",
                  text: "Develop the platforms, workflows, AI solutions, and integrations.",
                },
                {
                  number: "04",
                  title: "Scale",
                  text: "Expand successful initiatives and continuously improve performance.",
                },
              ].map((step) => (
                <div key={step.number} className="relative">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold transition-all duration-300 hover:border-[#06b6d4] hover:bg-[#06b6d4] hover:text-white">
                    {step.number}
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUTCOMES — LARGE NUMBER SECTION
      ===================================================== */}

      <section
        ref={outcomes.ref}
        className={`relative overflow-hidden bg-white py-16 transition-all duration-1000 sm:py-20 ${
          outcomes.visible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#06b6d4]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06b6d4]">
                  Transformation outcomes
                </span>
              </div>

              <h2 className="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] sm:text-5xl">
                Build an organization
                <span className="block text-slate-400">
                  ready for what's next.
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2">
              {[
                "AI-ready technology foundation",
                "Faster business processes",
                "Smarter decision-making",
                "Connected digital experiences",
                "Improved workforce productivity",
                "Reduced operational complexity",
              ].map((item, index) => (
                <div
                  key={item}
                  className="group flex items-start gap-4 border-b border-slate-200 p-5 first:pt-0 sm:nth-[2]:pt-0"
                >
                  <span className="text-xs font-bold text-[#06b6d4]">
                    0{index + 1}
                  </span>

                  <span className="text-sm font-medium text-slate-700 transition-colors group-hover:text-black">
                    {item}
                  </span>

                  <ArrowUpRight className="ml-auto h-4 w-4 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#06b6d4]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AIDigitalTransformation;