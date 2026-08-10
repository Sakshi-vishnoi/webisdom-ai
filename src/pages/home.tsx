"use client";

import { motion } from "framer-motion";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

import HeroSection from "@/components/sections/herosection";
import ProductShowcase from "@/components/sections/productshowcase";
import IndustriesSection from "@/components/sections/industriessection";
import AIAuditSection from "@/components/sections/aiauditsection";
import StatsSection from "@/components/sections/StatsSection";
import CounterSection from "@/components/sections/CounterSection";
import FeaturesSection from "@/components/sections/featuressection";
import ProcessSection from "@/components/sections/processsection";
import NewsletterSection from "@/components/sections/newslettersection";

// -----------------------------------------------------
// SECTION REVEAL
// -----------------------------------------------------

const sectionReveal = {
  initial: {
    opacity: 0,
    y: 35,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: true,
    margin: "-80px",
  },

  transition: {
    duration: 0.7,
    ease: "easeOut",
  },
};

// -----------------------------------------------------
// HOME
// -----------------------------------------------------

const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white selection:bg-blue-200">
      {/* =====================================================
          HEADER + HERO
          Full-width dark visual section
      ====================================================== */}

      <section className="relative min-h-screen w-full overflow-hidden bg-[#020617]">
        {/* Hero background */}
        <div className="absolute inset-0 z-0">
          {/* Base */}
          <div className="absolute inset-0 bg-[#020617]" />

          {/* Background image */}
          <div
            className="
              absolute
              inset-0
              bg-cover
              bg-center
              bg-no-repeat
            "
            style={{
              backgroundImage: "url('/images/hero-bg.jpg')",
            }}
          />

          {/* Left readability gradient */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-black
              via-black/70
              to-black/10
            "
          />

          {/* Bottom fade */}
          <div
            className="
              absolute
              inset-x-0
              bottom-0
              h-[35%]
              bg-gradient-to-t
              from-black
              via-black/40
              to-transparent
            "
          />

          {/* Blue ambient glow */}
          <div
            className="
              absolute
              right-[8%]
              top-[15%]
              h-[420px]
              w-[420px]
              rounded-full
              bg-blue-400/10
              blur-[120px]
            "
          />
        </div>

        {/* Header */}
        <div className="relative z-30 w-full">
          <Header />
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="relative z-10"
        >
          <HeroSection />
        </motion.div>
      </section>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="relative bg-white text-slate-900">

        {/* =================================================
            01 — PRODUCTS
            What do we actually offer?
        ================================================= */}

        <motion.section {...sectionReveal}>
          <ProductShowcase />
        </motion.section>

        {/* =================================================
            02 — INDUSTRIES
            Who are the solutions built for?
        ================================================= */}

        <motion.section {...sectionReveal}>
          <IndustriesSection />
        </motion.section>

        {/* =================================================
            03 — AI AUDIT
            Establish expertise + entry point
        ================================================= */}

        <motion.section {...sectionReveal}>
          <AIAuditSection />
        </motion.section>

        {/* =================================================
            04 — STATS
            Social proof / measurable impact
        ================================================= */}

        <motion.section {...sectionReveal}>
          <StatsSection />
        </motion.section>

        {/* =================================================
            05 — COUNTERS
            Reinforce scale and credibility
        ================================================= */}

        <motion.section {...sectionReveal}>
          <CounterSection />
        </motion.section>

        {/* =================================================
            06 — FEATURES
            Why choose the platform / solutions?
        ================================================= */}

        <motion.section {...sectionReveal}>
          <FeaturesSection />
        </motion.section>

        {/* =================================================
            07 — PROCESS
            How does implementation work?
        ================================================= */}

        <motion.section {...sectionReveal}>
          <ProcessSection />
        </motion.section>

        {/* =================================================
            08 — NEWSLETTER / CTA
            Final conversion point
        ================================================= */}

        <motion.section {...sectionReveal}>
          <NewsletterSection />
        </motion.section>
      </main>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer
        className="
          relative
          z-30
          border-t
          border-slate-800
          bg-[#020617]
          text-white
        "
      >
        <Footer />
      </footer>
    </div>
  );
};

export default Home;
