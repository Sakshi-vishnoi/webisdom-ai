"use client";

import React from "react";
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

          {/* Announcement */}
          <div
            className="
              mb-8
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-white/[0.07]
              px-3
              py-2
              backdrop-blur-md
            "
          >
            <span
              className="
                rounded-full
                bg-white
                px-2
                py-0.5
                text-[10px]
                font-bold
                uppercase
                tracking-wide
                text-black
              "
            >
              New
            </span>

            <span className="text-xs text-white/75 sm:text-sm">
              Latest integration just arrived
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
              max-w-[850px]
              text-5xl
              font-medium
              leading-[1.02]
              tracking-[-0.045em]
              text-white
              sm:text-6xl
              md:text-7xl
              lg:text-[72px]
              xl:text-[84px]
            "
          >
            Transform Your
            <br />
            Workflow with AI
          </h1>

          {/* Description */}
          <p
            className="
              mt-8
              max-w-[620px]
              text-base
              leading-7
              text-white/55
              sm:text-lg
              sm:leading-8
            "
          >
            Transform your workflow with AI by automating tasks. Our system
            streamlines processes and helps you move faster.
          </p>

          {/* CTA */}
          <div className="mt-9">
            <a
              href="#get-started"
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-white/10
                bg-black/80
                px-7
                py-3.5
                text-sm
                font-medium
                text-white
                shadow-[0_0_25px_rgba(255,255,255,0.06)]
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-white
                hover:text-black
              "
            >
              Get Started
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
