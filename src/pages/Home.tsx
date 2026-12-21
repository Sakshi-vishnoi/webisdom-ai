"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import {
  WhyGenericSection,
  DomainSolutionsSection,
  AuditSection,
  WhyChooseSection,
  ProcessStepsSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/sections/HomeContentSections";

// --- REUSABLE SHAPE COMPONENT ---
const FloatingShape = ({ className, delay = 0, duration = 20 }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0.3, 0.5, 0.3],
      y: [0, -40, 0],
      rotate: [0, 180, 360]
    }}
    transition={{
      duration: duration,
      repeat: Infinity,
      delay: delay,
      ease: "linear"
    }}
    className={`absolute rounded-full mix-blend-multiply filter blur-3xl opacity-30 ${className}`}
  />
);

const fadeInReveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" }
};

const PAGE_TITLE = "AI Development Company & AI Consulting Services | Webisdom";
const PAGE_DESCRIPTION =
  "Webisdom is an AI development company offering AI consulting and AI software development for hospitality, fintech and healthcare. Book a free AI audit.";

const Home = () => {
  // Set the page title and meta description for this page
  useEffect(() => {
    const oldTitle = document.title;
    const tag = document.querySelector('meta[name="description"]');
    const oldDescription = tag?.getAttribute("content") || "";

    document.title = PAGE_TITLE;
    tag?.setAttribute("content", PAGE_DESCRIPTION);

    // put the old values back when leaving the home page
    return () => {
      document.title = oldTitle;
      tag?.setAttribute("content", oldDescription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f1f5f9] relative overflow-x-hidden selection:bg-blue-200">

      {/* --- BACKGROUND DECORATIVE LAYER --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large Blue Blob near Top Right */}
        <FloatingShape className="w-96 h-96 bg-blue-200 top-[-10%] right-[-5%]" duration={25} />

        {/* Indigo Square near Middle Left */}
        <FloatingShape className="w-80 h-80 bg-indigo-200 top-[40%] left-[-10%] rounded-3xl" delay={2} duration={30} />

        {/* Small Cyan Circle Bottom Right */}
        <FloatingShape className="w-64 h-64 bg-cyan-100 bottom-[10%] right-[10%]" delay={5} duration={15} />
      </div>

      <div className="relative z-10">
        <Header />

        <main>
          <section className="bg-[#020617] relative z-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <HeroSection />
            </motion.div>
          </section>

          <div className="relative z-20 text-slate-800">
            {/* Each section "reveals" as you scroll */}
            <motion.div {...fadeInReveal}><WhyGenericSection /></motion.div>
            <motion.div {...fadeInReveal}><DomainSolutionsSection /></motion.div>
            <motion.div {...fadeInReveal}><AuditSection /></motion.div>
            <motion.div {...fadeInReveal}><WhyChooseSection /></motion.div>
            <motion.div {...fadeInReveal}><ProcessStepsSection /></motion.div>
            <motion.div {...fadeInReveal}><FaqSection /></motion.div>
            <motion.div {...fadeInReveal}><FinalCtaSection /></motion.div>
          </div>
        </main>

        <footer className="bg-[#020617] text-white border-t border-slate-800 relative z-30">
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Home;
