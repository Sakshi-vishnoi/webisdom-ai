"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowUpRight,
  Building2,
  Heart,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const IndustriesSection = () => {
  const navigate = useNavigate();

  const industries = [
    {
      number: "01",
      icon: Building2,
      name: "Hospitality",
      description:
        "AI-powered solutions that help hotels, restaurants, and travel businesses deliver exceptional guest experiences while improving operational efficiency.",
      features: [
        "Guest Experience",
        "Revenue Optimization",
        "Smart Operations",
      ],
    },
    {
      number: "02",
      icon: Heart,
      name: "Healthcare",
      description:
        "Intelligent healthcare solutions designed to improve patient experiences, support better decisions, and unlock predictive insights.",
      features: [
        "Patient Intelligence",
        "Decision Support",
        "Predictive Health",
      ],
    },
    {
      number: "03",
      icon: TrendingUp,
      name: "Fintech",
      description:
        "Advanced AI for financial services, helping organizations manage risk, detect fraud, understand customers, and make faster decisions.",
      features: [
        "Risk Intelligence",
        "Fraud Detection",
        "Customer Analytics",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      {/* =====================================================
          BACKGROUND DECORATION
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Large watermark */}
        <div
          className="
            absolute
            -right-20
            top-10
            select-none
            text-[100px]
            font-black
            uppercase
            leading-none
            tracking-[-0.06em]
            text-slate-50
            sm:text-[150px]
            lg:text-[210px]
          "
        >
          Industries
        </div>

        {/* Blue glow */}
        <div
          className="
            absolute
            left-[-120px]
            top-[35%]
            h-[350px]
            w-[350px]
            rounded-full
            bg-blue-500/[0.04]
            blur-[100px]
          "
        />

        {/* Indigo glow */}
        <div
          className="
            absolute
            bottom-[-150px]
            right-[-100px]
            h-[400px]
            w-[400px]
            rounded-full
            bg-indigo-500/[0.05]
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
              Industries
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
            AI built around
            <br />

            <span className="text-slate-400">
              how your industry works.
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
            We combine domain expertise with intelligent technology to build
            AI solutions that solve real operational challenges and create
            measurable business impact.
          </p>
        </div>

        {/* =====================================================
            INDUSTRY CARDS
        ===================================================== */}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Card
                key={industry.name}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white
                  shadow-[0_10px_40px_rgba(15,23,42,0.04)]
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-slate-300
                  hover:shadow-[0_25px_70px_rgba(15,23,42,0.10)]
                "
              >
                {/* Hover glow */}
                <div
                  className="
                    pointer-events-none
                    absolute
                    -right-20
                    -top-20
                    h-48
                    w-48
                    rounded-full
                    bg-blue-500/[0.07]
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <CardContent className="relative flex min-h-[390px] flex-col p-7 sm:p-8">
                  {/* Top row */}
                  <div className="mb-10 flex items-start justify-between">
                    {/* Icon */}
                    <div
                      className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-[#020617]
                        text-white
                        shadow-[0_10px_30px_rgba(2,6,23,0.18)]
                        transition-all
                        duration-500
                        group-hover:scale-105
                        group-hover:bg-blue-600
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
                        text-slate-300
                        transition-colors
                        duration-300
                        group-hover:text-blue-500
                      "
                    >
                      {industry.number}
                    </span>
                  </div>

                  {/* Industry */}
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Industry Focus
                    </p>

                    <h3
                      className="
                        text-2xl
                        font-semibold
                        tracking-[-0.03em]
                        text-slate-950
                        transition-colors
                        duration-300
                        group-hover:text-blue-600
                      "
                    >
                      {industry.name}
                    </h3>

                    <p
                      className="
                        mt-4
                        text-sm
                        leading-6
                        text-slate-500
                      "
                    >
                      {industry.description}
                    </p>
                  </div>

                  {/* Bottom */}
                  <div className="mt-auto pt-8">
                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {industry.features.map((feature) => (
                        <span
                          key={feature}
                          className="
                            rounded-full
                            border
                            border-slate-200
                            bg-slate-50
                            px-3
                            py-1.5
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            transition-colors
                            duration-300
                            group-hover:border-blue-100
                            group-hover:bg-blue-50
                            group-hover:text-blue-600
                          "
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Explore */}
                    <div
                      className="
                        mt-7
                        flex
                        items-center
                        gap-2
                        text-sm
                        font-semibold
                        text-slate-900
                        transition-colors
                        duration-300
                        group-hover:text-blue-600
                      "
                    >
                      Explore industry

                      <span
                        className="
                          flex
                          h-8
                          w-8
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-slate-200
                          transition-all
                          duration-300
                          group-hover:border-blue-200
                          group-hover:bg-blue-50
                        "
                      >
                        <ArrowUpRight
                          className="
                            h-4
                            w-4
                            transition-transform
                            duration-300
                            group-hover:translate-x-0.5
                            group-hover:-translate-y-0.5
                          "
                        />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM CTA
        ===================================================== */}

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#020617] p-7 sm:p-9 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              More industries
            </p>

            <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
              Explore how AI can transform your industry.
            </h3>
          </div>

          <button
            onClick={() => navigate("/industries")}
            className="
              group
              inline-flex
              shrink-0
              items-center
              gap-3
              rounded-full
              bg-white
              px-6
              py-3.5
              text-sm
              font-semibold
              text-slate-950
              transition-all
              duration-300
              hover:bg-blue-500
              hover:text-white
            "
          >
            View all industries

            <span
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
