"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, BarChart3, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AuditRequestDialog } from "@/components/forms/AuditRequestDialog";

const AIAuditSection = () => {
  const [isAuditDialogOpen, setIsAuditDialogOpen] = useState(false);

  const steps = [
    {
      number: "01",
      icon: Search,
      title: "Discover",
      description:
        "We analyze your business processes, data infrastructure, and workflows to uncover the highest-value opportunities for AI.",
    },
    {
      number: "02",
      icon: BarChart3,
      title: "Audit",
      description:
        "We assess your current technology landscape and evaluate where AI can improve efficiency, decision-making, and growth.",
    },
    {
      number: "03",
      icon: MapPin,
      title: "Roadmap",
      description:
        "You receive a practical AI adoption roadmap designed around your priorities, capabilities, budget, and long-term goals.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 sm:py-28 lg:py-32">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Watermark */}
        <div
          className="
            absolute
            -left-10
            top-8
            select-none
            text-[100px]
            font-black
            uppercase
            leading-none
            tracking-[-0.07em]
            text-white
            sm:text-[150px]
            lg:text-[220px]
          "
        >
          AI Audit
        </div>

        {/* Blue glow */}
        <div
          className="
            absolute
            right-[-100px]
            top-[20%]
            h-[450px]
            w-[450px]
            rounded-full
            bg-blue-500/[0.05]
            blur-[130px]
          "
        />

        {/* Indigo glow */}
        <div
          className="
            absolute
            bottom-[-150px]
            left-[-100px]
            h-[400px]
            w-[400px]
            rounded-full
            bg-indigo-500/[0.04]
            blur-[120px]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 max-w-3xl lg:mb-20">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-blue-600" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              AI Audit as a Service
            </span>
          </div>

          {/* Heading */}
          <h2
            className="
              text-4xl
              font-medium
              leading-[1.05]
              tracking-[-0.045em]
              text-slate-950
              sm:text-5xl
              lg:text-6xl
            "
          >
            Find where AI can
            <br />

            <span className="text-slate-400">
              create real business value.
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mt-7
              max-w-2xl
              text-base
              leading-7
              text-slate-500
              sm:text-lg
              sm:leading-8
            "
          >
            Move beyond AI experimentation. Our structured audit identifies
            practical opportunities, evaluates your readiness, and gives your
            team a clear path toward implementation.
          </p>
        </div>

        {/* =====================================================
            PROCESS
        ===================================================== */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  border-slate-800
                  bg-[#020617]
                  p-7
                  shadow-[0_20px_60px_rgba(2,6,23,0.08)]
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:shadow-[0_30px_80px_rgba(2,6,23,0.15)]
                "
              >
                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-16
                    -top-16
                    h-48
                    w-48
                    rounded-full
                    bg-blue-500/[0.12]
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Top */}
                <div className="relative flex items-start justify-between">
                  {/* Icon */}
                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.06]
                      text-white
                      backdrop-blur-md
                      transition-all
                      duration-500
                      group-hover:border-blue-400/30
                      group-hover:bg-blue-500
                    "
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </div>

                  {/* Number */}
                  <span
                    className="
                      text-sm
                      font-semibold
                      tracking-[0.15em]
                      text-white/20
                      transition-colors
                      duration-300
                      group-hover:text-blue-400
                    "
                  >
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative mt-10">
                  <h3
                    className="
                      text-2xl
                      font-medium
                      tracking-[-0.025em]
                      text-white
                    "
                  >
                    {step.title}
                  </h3>

                  <p
                    className="
                      mt-4
                      text-sm
                      leading-6
                      text-slate-400
                    "
                  >
                    {step.description}
                  </p>
                </div>

                {/* Bottom line */}
                <div
                  className="
                    relative
                    mt-10
                    h-px
                    w-full
                    bg-white/10
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      absolute
                      inset-y-0
                      left-0
                      w-0
                      bg-blue-500
                      transition-all
                      duration-500
                      group-hover:w-full
                    "
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* =====================================================
            CTA
        ===================================================== */}

        <div
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[30px]
            bg-[#020617]
            px-7
            py-9
            sm:px-10
            sm:py-10
            lg:mt-16
            lg:px-12
            lg:py-12
          "
        >
          {/* CTA glow */}
          <div
            className="
              pointer-events-none
              absolute
              right-[-100px]
              top-[-150px]
              h-[350px]
              w-[350px]
              rounded-full
              bg-blue-500/[0.12]
              blur-[100px]
            "
          />

          {/* Grid pattern */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              opacity-[0.035]
              [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)]
              [background-size:40px_40px]
            "
          />

          <div
            className="
              relative
              flex
              flex-col
              gap-8
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            {/* CTA Text */}
            <div className="max-w-2xl">
              <p
                className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-blue-400
                "
              >
                Start with an audit
              </p>

              <h3
                className="
                  mt-3
                  text-2xl
                  font-medium
                  leading-tight
                  tracking-[-0.03em]
                  text-white
                  sm:text-3xl
                "
              >
                Know exactly where AI can
                <span className="text-slate-400"> move your business forward.</span>
              </h3>

              <p
                className="
                  mt-4
                  max-w-xl
                  text-sm
                  leading-6
                  text-slate-400
                "
              >
                Get a structured assessment of your AI readiness and a
                practical roadmap built around your business.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                onClick={() => setIsAuditDialogOpen(true)}
                className="
                  group
                  rounded-full
                  bg-white
                  px-7
                  py-6
                  text-sm
                  font-semibold
                  text-slate-950
                  transition-all
                  duration-300
                  hover:bg-blue-500
                  hover:text-white
                "
              >
                Request AI Audit

                <ArrowRight
                  className="
                    ml-2
                    h-4
                    w-4
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="
                  rounded-full
                  border-white/15
                  bg-white/[0.04]
                  px-7
                  py-6
                  text-sm
                  font-semibold
                  text-white
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:border-white/30
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          DIALOG
      ===================================================== */}

      <AuditRequestDialog
        open={isAuditDialogOpen}
        onOpenChange={setIsAuditDialogOpen}
      />
    </section>
  );
};

export default AIAuditSection;
