"use client";

import React from "react";
import { Link } from "react-router-dom";
import ParticlesBackground from "@/components/visuals/ParticlesBackground";

const HeroSection = () => {
  return (
    <section className="relative min-h-[calc(100vh-100px)] overflow-hidden">

      {/* =====================================================
          PARTICLE BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 z-0">
        <ParticlesBackground />

        {/* Keep particles subtle */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* =====================================================
          BACKGROUND GLOWS
      ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          right-[5%]
          top-[15%]
          z-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-indigo-500/[0.05]
          blur-[140px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-[-15%]
          left-[5%]
          z-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-blue-500/[0.04]
          blur-[140px]
        "
      />

      {/* =====================================================
          HERO CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10
          flex
          min-h-[calc(100vh-100px)]
          items-center
        "
      >
        <div
          className="
            w-full
            px-8
            pb-20
            pt-36
            sm:px-12
            sm:pt-40
            md:px-16
            md:pt-44
            lg:px-12
            lg:pt-48
            xl:px-14
          "
        >

          {/* Eyebrow tag */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span className="text-xs text-white/75 sm:text-sm">
              Domain-specific AI for hospitality, fintech and healthcare
            </span>
          </div>

          {/* Heading (H1) */}
          <h1 className="max-w-[1000px] text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]">
            AI Development Company Building AI That Understands Your Industry
          </h1>

          {/* Subheadline */}
          <p className="mt-8 max-w-[760px] text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
            We've sat through plenty of AI pitches, and most of them sound
            alike. They also tend to break down once they meet a real business
            with messy data and strict rules. Webisdom is an AI development
            company that learns your industry first and writes code second. Our
            AI consultants study how your operation runs before anyone proposes
            a model.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-[0_0_30px_rgba(96,165,250,0.35)]"
            >
              Book a Free AI Audit
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black"
            >
              Explore Our AI Solutions
            </Link>
          </div>

          {/* Trust strip */}
          <p className="mt-10 text-sm tracking-wide text-white/45">
            Built for Hospitality &bull; Fintech &bull; Healthcare
          </p>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
