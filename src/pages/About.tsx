"use client";
import React from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Eye, Users, ChevronRight, TrendingUp, Building2, Heart, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import ParticlesBackground from "@/components/visuals/ParticlesBackground";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "Building domain-specific AI solutions that deliver measurable impact across Hospitality, Fintech, and Healthcare industries."
    },
    {
      icon: Eye,
      title: "Vision",
      description: "To be the trusted AI partner for enterprises, transforming industries through intelligent, scalable, and future-ready solutions."
    },
    {
      icon: Users,
      title: "Values",
      description: "Innovation, integrity, and impact drive everything we do. We believe in creating AI that serves humanity and enhances business outcomes."
    }
  ];

  const teamMembers = [
    {
      name: "Amardeep Bajpai",
      role: "FOUNDER, IIM-A ALUMNUS",
      image: "/lovable-uploads/aa6bc937-0bd0-4524-a16f-7dc9e29851c4.png",
      description: "Mr. Amardeep Bajpai did his management education from the prestigious Indian Institute of Management, Ahmedabad."
    },
    {
      name: "Gourav Singh",
      role: "Sr. Vice President, BD & Client Servicing",
      image: "/lovable-uploads/2ca69ba8-ceb5-425d-92d5-52e9066faf81.png",
      description: "Accomplishes project objectives by planning and evaluating project activities."
    },
    {
      name: "Atharv Kumar",
      role: "AI LEAD, IIT MANDI ALUMNUS",
      image: "/lovable-uploads/506b0336-44ee-4e68-8cea-73e6a5f369ca.png",
      description: "As the AI Lead at Webisdom AI Solutions, driving innovation across Hospitality, Fintech, and Healthcare."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 flex flex-col selection:bg-indigo-200 overflow-x-hidden">
      <Header />

      <main className="flex-grow relative">
        {/* HERO SECTION WITH PARTICLES */}
        <section className="relative pt-48 pb-44 text-center overflow-hidden min-h-[70vh] flex items-center bg-[#020617]">
          {/* Visual Layers */}
          <div className="absolute inset-0 z-0">
             <ParticlesBackground />
             <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/50 via-transparent to-[#f1f5f9]" />
          </div>

          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="mb-8 border-indigo-400/40 text-indigo-300 uppercase tracking-widest py-2 px-8 bg-indigo-500/10 backdrop-blur-xl">
                Our Identity
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter text-white">
                About <span className="text-indigo-500">Webisdom AI</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Pioneering the future of AI-driven business transformation, one industry at a time.
              </p>
            </motion.div>
          </div>
        </section>

{/* Company Story Section */}
<section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

  {/* Background */}
  <div className="pointer-events-none absolute inset-0">

    <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-indigo-50 blur-[110px]" />

    <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-50 blur-[110px]" />

    {/* Decorative grid */}
    <div
      className="absolute inset-0 opacity-[0.025]"
      style={{
        backgroundImage:
          "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)",
        backgroundSize: "70px 70px",
      }}
    />

  </div>


  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-16 max-w-4xl"
    >

      <div className="mb-5 flex items-center gap-3">

        <span className="h-px w-10 bg-indigo-600" />

        <span className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-600">
          Our Story
        </span>

      </div>


      <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">

        From digital beginnings
        <br />

        <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
          to intelligent innovation.
        </span>

      </h2>


      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
        Our journey has always been about using technology to solve
        meaningful problems, create better experiences, and help
        organizations move forward.
      </p>

    </motion.div>


    {/* Story Layout */}
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
{/* Left Story Visual */}
<motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8 }}
  className="relative h-full"
>
  <div className="sticky top-24 h-full">

    <div className="relative min-h-[650px] overflow-hidden rounded-[32px] bg-slate-950">

      {/* Background Glow */}
      <div className="absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-indigo-600/20 blur-[100px]" />

      <div className="absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-cyan-500/15 blur-[100px]" />


      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />


      {/* Main Content */}
      <div className="relative z-10 flex min-h-[650px] flex-col p-7 sm:p-9 lg:p-10">

        {/* Top Label */}
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.8)]" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
              Our Journey
            </span>

          </div>

          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-600">
            Webisdom AI
          </span>

        </div>


        {/* Main Visual */}
        <div className="relative flex flex-1 items-center justify-center">

          {/* Large Rotating Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[280px] w-[280px] rounded-full border border-indigo-400/10"
          >

            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.9)]" />

          </motion.div>


          {/* Second Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[210px] w-[210px] rounded-full border border-cyan-400/10"
          >

            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />

          </motion.div>


          {/* Central AI Core */}
          <motion.div
            animate={{
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex h-36 w-36 items-center justify-center rounded-[38px] border border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 shadow-[0_0_80px_rgba(79,70,229,0.18)] backdrop-blur-xl"
          >

            <div className="absolute inset-3 rounded-[30px] border border-white/5" />

            <div className="text-center">

              <span className="block text-5xl font-black tracking-[-0.08em] text-white">
                AI
              </span>

              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.3em] text-indigo-300">
                Intelligence
              </span>

            </div>

          </motion.div>


          {/* Floating Cards */}

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-[25%] rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-xl"
          >

            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
              Foundation
            </p>

            <p className="mt-1 text-xs font-semibold text-white">
              Purpose
            </p>

          </motion.div>


          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-[38%] rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-xl"
          >

            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
              Evolution
            </p>

            <p className="mt-1 text-xs font-semibold text-white">
              Intelligence
            </p>

          </motion.div>


          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[24%] left-[8%] rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-xl"
          >

            <p className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
              Future
            </p>

            <p className="mt-1 text-xs font-semibold text-white">
              Impact
            </p>

          </motion.div>

        </div>


        {/* Bottom Story Statement */}
        <div className="relative">

          <div className="mb-5 h-px w-full bg-white/10" />

          <p className="max-w-md text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-3xl">
            Technology evolves.
            <br />
            <span className="text-indigo-400">
              So do we.
            </span>
          </p>

          <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
            From digital experiences to intelligent systems,
            our journey continues to shape what comes next.
          </p>

        </div>

      </div>

    </div>

  </div>
</motion.div>

      {/* Story Content */}
      <div className="relative">

        {/* Timeline Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "top" }}
          className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-indigo-500 via-indigo-200 to-cyan-300"
        />


        {/* Story Point 01 */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative pl-10 pb-12"
        >

          <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-indigo-600 shadow-lg shadow-indigo-200" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
            The Beginning
          </span>

          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl">
            Technology with a purpose.
          </h3>

          <p className="mt-4 text-base leading-8 text-slate-500">
            We started with a simple belief: technology should do more
            than automate tasks. It should solve real problems, simplify
            complexity, and create meaningful value for people and
            organizations.
          </p>

        </motion.div>


        {/* Story Point 02 */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative pl-10 pb-12"
        >

          <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-indigo-500 shadow-lg shadow-indigo-200" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
            The Evolution
          </span>

          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl">
            From digital solutions to intelligent systems.
          </h3>

          <p className="mt-4 text-base leading-8 text-slate-500">
            As technology evolved, so did we. Our focus expanded from
            building digital experiences to creating intelligent systems
            that can understand data, recognize patterns, and support
            smarter decisions.
          </p>

        </motion.div>


        {/* Story Point 03 */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative pl-10"
        >

          <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-cyan-500 shadow-lg shadow-cyan-200" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
            The Future
          </span>

          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl">
            Making AI useful, accessible, and impactful.
          </h3>

          <p className="mt-4 text-base leading-8 text-slate-500">
            Today, we are building intelligent AI solutions that help
            businesses work smarter, respond faster, and unlock new
            opportunities — while keeping technology practical and
            human-centered.
          </p>

        </motion.div>

      </div>

    </div>

  </div>

</section>

{/* Our Foundation */}
<section className="relative py-20 sm:py-24 bg-white overflow-hidden">

  {/* Background Glow */}
  <div className="absolute inset-0 pointer-events-none">
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.4, 0.6, 0.4],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute top-10 right-0 w-80 h-80 bg-indigo-50 rounded-full blur-3xl"
    />

    <motion.div
      animate={{
        scale: [1.1, 1, 1.1],
        opacity: [0.3, 0.5, 0.3],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-10 left-0 w-72 h-72 bg-cyan-50 rounded-full blur-3xl"
    />
  </div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="max-w-3xl mb-16"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 mb-5"
      >
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-[2px] bg-indigo-600"
        />

        <span className="text-sm font-bold tracking-[0.2em] uppercase text-indigo-600">
          What Drives Us
        </span>
      </motion.div>

      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900">
        Our{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
          Foundation
        </span>
      </h2>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-5 text-lg text-slate-500 max-w-2xl leading-relaxed"
      >
        The principles that shape our thinking, guide our decisions,
        and define the impact we aim to create.
      </motion.p>
    </motion.div>


    {/* Foundation Timeline */}
    <div className="max-w-6xl mx-auto relative">

      {/* Animated Timeline */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "top" }}
        className="absolute left-[31px] top-8 bottom-8 w-px bg-gradient-to-b from-indigo-500 via-indigo-300 to-cyan-300 hidden sm:block"
      />

      {values.map((value, index) => {
        const Icon = value.icon;

        return (
          <motion.div
            key={value.title}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -50 : 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative group"
          >

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pb-12 last:pb-0">

              {/* Icon / Number */}
              <div className="relative z-10 flex-shrink-0">

                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  whileInView={{
                    scale: 1,
                    rotate: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 12,
                    delay: index * 0.15 + 0.15,
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200 group-hover:bg-indigo-600 transition-colors duration-500"
                >
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Number Badge */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    delay: index * 0.15 + 0.3,
                  }}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center border-4 border-white"
                >
                  {index + 1}
                </motion.span>

              </div>


              {/* Content */}
              <div className="flex-1 pb-2">

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">

                  {/* Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.15 + 0.2,
                    }}
                    className="max-w-md"
                  >
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-500 mb-2">
                      0{index + 1} / Foundation
                    </p>

                    <h3 className="text-3xl sm:text-4xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors duration-300">
                      {value.title}
                    </h3>
                  </motion.div>


                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15 + 0.35,
                    }}
                    className="max-w-xl"
                  >
                    <p className="text-base sm:text-lg text-slate-500 leading-8">
                      {value.description}
                    </p>
                  </motion.div>

                </div>


                {/* Animated Divider */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15 + 0.45,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: "left" }}
                  className="mt-8 h-px bg-slate-200"
                />

              </div>

            </div>
          </motion.div>
        );
      })}

    </div>
  </div>
</section>

{/* Core Team Section */}
<section className="relative py-16 sm:py-20 bg-slate-950 text-white overflow-hidden">

  {/* Background Glow */}
  <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
  <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

    {/* Section Heading */}
    <div className="text-center mb-12 sm:mb-14">
      <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full bg-white/5 border border-white/10">
        <span className="w-2 h-2 rounded-full bg-indigo-400" />
        <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-indigo-300">
          The People Behind Our Vision
        </span>
      </div>

      <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
        Meet Our{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
          Core Team
        </span>
      </h2>

      <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
        A team of passionate leaders and innovators building intelligent
        solutions for the future.
      </p>
    </div>

    {/* Team Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {teamMembers.map((member, index) => (
        <motion.div
          key={member.name}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.12 }}
          className="group"
        >
          <Card className="relative h-full bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.07] hover:border-indigo-400/30 hover:shadow-[0_20px_50px_-20px_rgba(99,102,241,0.35)]">

            {/* Gradient Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

            <CardContent className="p-7 sm:p-8 text-center">

              {/* Profile Image */}
              <div className="relative w-32 h-32 mx-auto mb-6">

                {/* Glow */}
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-indigo-500/30 to-cyan-400/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative w-full h-full overflow-hidden rounded-full border-4 border-white/10 group-hover:border-indigo-400/50 transition-all duration-500">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Name */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-indigo-400 font-semibold mb-5 text-xs tracking-widest uppercase">
                {member.role}
              </p>

              {/* Description */}
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {member.description}
              </p>

              {/* Bottom Indicator */}
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-px bg-gradient-to-r from-indigo-500 to-cyan-400 group-hover:w-16 transition-all duration-500" />
              </div>

            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>

  </div>
</section>

{/* Intelligent AI Solutions Section */}
<section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

  {/* Background Glow */}
  <div className="pointer-events-none absolute inset-0">

    <div className="absolute left-[-180px] top-20 h-[400px] w-[400px] rounded-full bg-cyan-100/60 blur-[120px]" />

    <div className="absolute bottom-[-180px] right-[-100px] h-[450px] w-[450px] rounded-full bg-indigo-100/50 blur-[130px]" />

  </div>


  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">


      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="max-w-xl"
      >

        {/* Label */}
        <div className="mb-6 flex items-center gap-3">

          <span className="h-px w-10 bg-cyan-500" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
            Intelligent Solutions
          </span>

        </div>


        {/* Heading */}
        <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">

          You focus on your
          <br />

          <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            business,
          </span>

          <br />

          we make it intelligent.

        </h2>


        {/* Description */}
        <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
          Turn complex business challenges into intelligent opportunities.
          Our AI solutions help you automate processes, understand your
          data, and make smarter decisions with confidence.
        </p>


        {/* CTA */}
        <motion.button
          whileHover={{
            y: -2,
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-950 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition-all duration-300 hover:bg-cyan-500"
        >

          Explore AI Solutions

          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />

        </motion.button>

      </motion.div>


      {/* RIGHT FEATURES */}
      <div className="relative">

        {/* Feature 01 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="group relative flex items-start gap-5 pb-8"
        >

          {/* Icon */}
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: 4,
            }}
            className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-500 transition-all duration-300 group-hover:bg-cyan-500 group-hover:text-white"
          >

            <Sparkles
              className="h-6 w-6"
              strokeWidth={1.8}
            />

          </motion.div>


          <div className="pt-1">

            <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-900">
              Intelligent Automation
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-slate-500">
              Automate repetitive workflows and free your teams to focus
              on work that creates real value.
            </p>

          </div>

        </motion.div>


        {/* Feature 02 - Highlighted */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: 0.25,
          }}
          whileHover={{
            y: -4,
          }}
          className="group relative mb-8 rounded-[24px] border border-slate-200 bg-slate-50 p-6 shadow-sm transition-all duration-500 hover:border-cyan-200 hover:shadow-xl hover:shadow-slate-200/60 sm:p-7"
        >

          <div className="flex items-start gap-5">

            {/* Icon */}
            <motion.div
              whileHover={{
                scale: 1.08,
                rotate: -4,
              }}
              className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-cyan-500 text-white shadow-lg shadow-cyan-100"
            >

              <ShieldCheck
                className="h-6 w-6"
                strokeWidth={1.8}
              />

            </motion.div>


            <div className="pt-1">

              <div className="flex items-center gap-3">

                <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-900">
                  Secure by Design
                </h3>

                <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-cyan-600">
                  Trusted
                </span>

              </div>


              <p className="mt-2 max-w-md text-sm leading-7 text-slate-500">
                Build intelligent systems with security, reliability,
                and responsible AI at the core of every solution.
              </p>

            </div>

          </div>

        </motion.div>


        {/* Feature 03 */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
          }}
          className="group relative flex items-start gap-5"
        >

          {/* Icon */}
          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: -4,
            }}
            className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 transition-all duration-300 group-hover:bg-indigo-500 group-hover:text-white"
          >

            <TrendingUp
              className="h-6 w-6"
              strokeWidth={1.8}
            />

          </motion.div>


          <div className="pt-1">

            <h3 className="text-xl font-semibold tracking-[-0.02em] text-slate-900">
              Decisions Powered by Data
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-slate-500">
              Transform your data into actionable intelligence that
              helps your business respond faster and grow smarter.
            </p>

          </div>

        </motion.div>


        {/* Decorative Connection */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "72%" }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.3,
          }}
          className="absolute left-[27px] top-[62px] -z-10 hidden w-px bg-gradient-to-b from-cyan-200 via-cyan-100 to-transparent sm:block"
        />

      </div>

    </div>


    {/* Bottom Stats */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: 0.3,
      }}
      className="mt-16 border-t border-slate-200 pt-8"
    >

      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">

        <div>
          <p className="text-2xl font-bold tracking-tight text-slate-950">
            AI
          </p>

          <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
            Powered
          </p>
        </div>


        <div>
          <p className="text-2xl font-bold tracking-tight text-slate-950">
            Data
          </p>

          <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
            Driven
          </p>
        </div>


        <div>
          <p className="text-2xl font-bold tracking-tight text-slate-950">
            Smart
          </p>

          <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
            Automation
          </p>
        </div>


        <div>
          <p className="text-2xl font-bold tracking-tight text-slate-950">
            Secure
          </p>

          <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
            By Design
          </p>
        </div>

      </div>

    </motion.div>

  </div>

</section>
{/* Industries We Transform */}
<section className="relative overflow-hidden bg-white py-20 sm:py-24">

  {/* Background */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -right-32 top-0 text-[140px] sm:text-[200px] lg:text-[260px] font-black tracking-[-0.08em] text-slate-50 select-none">
      AI
    </div>

    <div className="absolute left-[-150px] top-[40%] h-[400px] w-[400px] rounded-full bg-blue-500/[0.04] blur-[120px]" />

    <div className="absolute bottom-[-150px] right-[-100px] h-[400px] w-[400px] rounded-full bg-indigo-500/[0.05] blur-[120px]" />
  </div>


  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14 max-w-3xl"
    >

      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-indigo-600" />

        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
          Industries We Transform
        </span>
      </div>

      <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
        AI designed around
        <br />
        <span className="text-slate-400">
          your industry's reality.
        </span>
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
        We combine deep industry understanding with intelligent technology
        to build AI solutions that solve complex operational challenges
        and create measurable business impact.
      </p>

    </motion.div>


    {/* Industry Profiles */}
    <div className="space-y-5">

      {[
        {
          number: "01",
          icon: Building2,
          name: "Hospitality",
          tagline: "Intelligence for every guest interaction.",
          description:
            "Transform hotel and hospitality operations with AI that understands guests, optimizes revenue, and improves operational efficiency.",
          features: [
            "Guest Experience",
            "Revenue Optimization",
            "Smart Operations",
          ],
        },
        {
          number: "02",
          icon: TrendingUp,
          name: "Fintech",
          tagline: "Smarter decisions. Stronger financial intelligence.",
          description:
            "AI-powered intelligence for financial organizations to identify risk, detect fraud, understand customers, and accelerate decision-making.",
          features: [
            "Risk Intelligence",
            "Fraud Detection",
            "Customer Analytics",
          ],
        },
        {
          number: "03",
          icon: Heart,
          name: "Healthcare",
          tagline: "Intelligence that puts patients first.",
          description:
            "Build smarter healthcare experiences with AI-driven insights that support better decisions, improve patient journeys, and unlock predictive intelligence.",
          features: [
            "Patient Intelligence",
            "Decision Support",
            "Predictive Health",
          ],
        },
      ].map((industry, index) => {
        const Icon = industry.icon;

        return (
          <motion.div
            key={industry.name}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.12,
            }}
            className="group"
          >

            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_25px_70px_rgba(15,23,42,0.10)]">

              {/* Hover Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/[0.08] blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />


              <div className="relative grid grid-cols-1 lg:grid-cols-[120px_1fr_280px] gap-8 p-7 sm:p-9 lg:p-10">

                {/* Number */}
                <div className="flex items-start">
                  <div>
                    <span className="text-5xl sm:text-6xl font-black tracking-[-0.05em] text-slate-100 transition-colors duration-500 group-hover:text-indigo-100">
                      {industry.number}
                    </span>

                    <div className="mt-4 h-1 w-8 bg-indigo-600 transition-all duration-500 group-hover:w-14" />
                  </div>
                </div>


                {/* Main Content */}
                <div>

                  <div className="mb-5 flex items-center gap-4">

                    <motion.div
                      whileHover={{
                        scale: 1.08,
                        rotate: 4,
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-white transition-colors duration-500 group-hover:bg-indigo-600"
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </motion.div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Industry Focus
                      </p>

                      <h3 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-slate-950 transition-colors duration-300 group-hover:text-indigo-600">
                        {industry.name}
                      </h3>
                    </div>

                  </div>


                  <h4 className="mb-3 text-lg font-medium text-slate-800">
                    {industry.tagline}
                  </h4>

                  <p className="max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                    {industry.description}
                  </p>


                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {industry.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 transition-all duration-300 group-hover:border-indigo-100 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                </div>


                {/* Industry Visual Panel */}
                <div className="hidden lg:flex items-center justify-center">

                  <div className="relative h-full min-h-[190px] w-full overflow-hidden rounded-2xl bg-slate-950">

                    {/* Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-cyan-500/10" />

                    {/* Decorative circles */}
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/10" />
                    <div className="absolute -right-2 top-0 h-20 w-20 rounded-full border border-white/10" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center">

                      <motion.div
                        animate={{
                          y: [0, -6, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md"
                      >
                        <Icon className="h-8 w-8" />
                      </motion.div>

                      <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                        AI Solutions
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>
        );
      })}

    </div>


    {/* Bottom CTA */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-slate-950 p-7 sm:p-9 md:flex-row md:items-center"
    >

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">
          Beyond these industries
        </p>

        <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
          Explore how AI can transform your business.
        </h3>
      </div>

      <button
        className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
      >
        Explore Industries

        <span className="transition-transform duration-300 group-hover:translate-x-1">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>

    </motion.div>

  </div>
</section>
      </main>

      <div className="bg-slate-950">
        <Footer />
      </div>
    </div>
  );
};

export default About;
