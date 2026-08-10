"use client";

import { useState } from "react";
import {
  Zap,
  Shield,
  BarChart3,
  ArrowUpRight,
  Sparkles,
  Check,
} from "lucide-react";

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: Zap,
      number: "01",
      title: "Intelligent Automation",
      shortTitle: "Automation",
      desc: "Turn repetitive business processes into intelligent workflows that execute automatically, adapt to changing conditions, and continuously improve.",
      points: [
        "Automate repetitive workflows",
        "AI-powered decision making",
        "Continuous process optimization",
      ],
      color: "blue",
    },
    {
      icon: Shield,
      number: "02",
      title: "Enterprise Security",
      shortTitle: "Security",
      desc: "Build and deploy AI systems with security, governance, privacy, and reliability designed into every layer of your infrastructure.",
      points: [
        "Enterprise-grade data protection",
        "Secure AI infrastructure",
        "Governance and access controls",
      ],
      color: "indigo",
    },
    {
      icon: BarChart3,
      number: "03",
      title: "Actionable Intelligence",
      shortTitle: "Analytics",
      desc: "Transform your business data into real-time intelligence that helps teams understand what is happening and decide what to do next.",
      points: [
        "Real-time business insights",
        "Predictive analytics",
        "Data-driven decision making",
      ],
      color: "cyan",
    },
  ];

  const active = features[activeFeature];
  const ActiveIcon = active.icon;

  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-28">

      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* subtle grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(#0f172a_1px,transparent_1px),linear-gradient(90deg,#0f172a_1px,transparent_1px)]
            [background-size:60px_60px]
          "
        />

        {/* large blue glow */}
        <div
          className="
            absolute
            -right-40
            top-20
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-500/10
            blur-[140px]
          "
        />

        {/* cyan glow */}
        <div
          className="
            absolute
            bottom-0
            left-[-200px]
            h-[450px]
            w-[450px]
            rounded-full
            bg-cyan-400/10
            blur-[130px]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-16 max-w-3xl">

          <div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-slate-200
              bg-white
              px-3
              py-1.5
              shadow-sm
            "
          >
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />

            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-slate-500
              "
            >
              Built for intelligent businesses
            </span>
          </div>

          <h2
            className="
              text-4xl
              font-bold
              leading-[1.05]
              tracking-[-0.045em]
              text-slate-950
              sm:text-5xl
              lg:text-6xl
            "
          >
            Technology that works
            <br />

            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              around your business.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
            From intelligent automation to enterprise security and
            real-time analytics, our AI capabilities are designed to
            create measurable business impact.
          </p>
        </div>

        {/* =================================================
            MAIN FEATURE AREA
        ================================================= */}

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">

          {/* =================================================
              FEATURE DISPLAY
          ================================================= */}

          <div
            className="
              relative
              min-h-[500px]
              overflow-hidden
              rounded-[32px]
              bg-[#050b17]
              p-8
              text-white
              shadow-[0_30px_90px_rgba(15,23,42,0.15)]
              sm:p-10
              lg:p-12
            "
          >

            {/* background glow */}
            <div
              className="
                pointer-events-none
                absolute
                -right-20
                -top-20
                h-80
                w-80
                rounded-full
                bg-blue-500/20
                blur-[100px]
                transition-all
                duration-700
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                bottom-[-100px]
                left-[-80px]
                h-72
                w-72
                rounded-full
                bg-cyan-500/10
                blur-[100px]
              "
            />

            {/* decorative lines */}
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-20">
              <div className="absolute right-20 top-20 h-64 w-px bg-gradient-to-b from-blue-400 to-transparent" />
              <div className="absolute right-20 top-20 h-px w-64 bg-gradient-to-r from-blue-400 to-transparent" />
            </div>

            {/* content */}
            <div className="relative z-10 flex h-full flex-col justify-between">

              <div>

                {/* top row */}
                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold tracking-[0.2em] text-white/30">
                    CAPABILITY {active.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                    <ActiveIcon className="h-5 w-5 text-blue-400" />
                  </div>

                </div>

                {/* large icon */}
                <div
                  className="
                    mt-14
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-[24px]
                    bg-gradient-to-br
                    from-blue-500
                    to-indigo-600
                    shadow-[0_15px_40px_rgba(37,99,235,0.35)]
                  "
                >
                  <ActiveIcon className="h-9 w-9 text-white" />
                </div>

                <h3
                  className="
                    mt-8
                    max-w-xl
                    text-3xl
                    font-bold
                    tracking-[-0.03em]
                    sm:text-4xl
                  "
                >
                  {active.title}
                </h3>

                <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
                  {active.desc}
                </p>

                {/* feature points */}
                <div className="mt-8 space-y-3">

                  {active.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10">
                        <Check className="h-3 w-3 text-blue-400" />
                      </div>

                      <span className="text-sm text-slate-300">
                        {point}
                      </span>
                    </div>
                  ))}

                </div>
              </div>

              {/* bottom status */}
              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">

                <div className="flex items-center gap-2">

                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>

                  <span className="text-xs font-medium text-white/50">
                    AI capability active
                  </span>

                </div>

                <ArrowUpRight className="h-5 w-5 text-white/30" />

              </div>

            </div>
          </div>

          {/* =================================================
              FEATURE NAVIGATION
          ================================================= */}

          <div className="flex flex-col gap-3">

            {features.map((feature, index) => {

              const Icon = feature.icon;
              const isActive = index === activeFeature;

              return (
                <button
                  key={feature.title}
                  type="button"
                  onClick={() => setActiveFeature(index)}
                  className={`
                    group
                    relative
                    flex
                    min-h-[158px]
                    w-full
                    flex-col
                    justify-between
                    overflow-hidden
                    rounded-[26px]
                    border
                    p-6
                    text-left
                    transition-all
                    duration-400
                    ${
                      isActive
                        ? "border-blue-500 bg-white shadow-[0_15px_50px_rgba(37,99,235,0.12)]"
                        : "border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white"
                    }
                  `}
                >

                  {/* active indicator */}
                  <div
                    className={`
                      absolute
                      left-0
                      top-0
                      h-full
                      w-1
                      rounded-r-full
                      bg-gradient-to-b
                      from-blue-500
                      to-cyan-400
                      transition-opacity
                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />

                  <div className="flex items-start justify-between">

                    <div
                      className={`
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                            : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
                        }
                      `}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span
                      className={`
                        text-xs
                        font-bold
                        ${
                          isActive
                            ? "text-blue-600"
                            : "text-slate-300"
                        }
                      `}
                    >
                      {feature.number}
                    </span>

                  </div>

                  <div className="mt-5">

                    <h3
                      className={`
                        text-lg
                        font-bold
                        transition-colors
                        ${
                          isActive
                            ? "text-slate-950"
                            : "text-slate-700"
                        }
                      `}
                    >
                      {feature.shortTitle}
                    </h3>

                    <div className="mt-2 flex items-center justify-between">

                      <span className="text-xs text-slate-400">
                        Explore capability
                      </span>

                      <ArrowUpRight
                        className={`
                          h-4
                          w-4
                          transition-all
                          duration-300
                          ${
                            isActive
                              ? "translate-x-0 -translate-y-0 text-blue-600"
                              : "translate-x-[-4px] translate-y-[4px] text-slate-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-blue-600"
                          }
                        `}
                      />

                    </div>

                  </div>

                </button>
              );
            })}

          </div>
        </div>

        {/* =================================================
            BOTTOM STAT STRIP
        ================================================= */}

        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[24px] border border-slate-200 bg-white sm:grid-cols-3">

          <div className="flex items-center gap-4 border-b border-slate-100 p-5 sm:border-b-0 sm:border-r">
            <div className="text-2xl font-bold text-slate-950">
              AI
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900">
                Intelligent by design
              </p>

              <p className="mt-0.5 text-[11px] text-slate-400">
                Built around modern AI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-slate-100 p-5 sm:border-b-0 sm:border-r">
            <div className="text-2xl font-bold text-blue-600">
              24/7
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900">
                Always working
              </p>

              <p className="mt-0.5 text-[11px] text-slate-400">
                Automation without downtime
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5">
            <div className="text-2xl font-bold text-indigo-600">
              ∞
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-900">
                Built to scale
              </p>

              <p className="mt-0.5 text-[11px] text-slate-400">
                From teams to enterprises
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
