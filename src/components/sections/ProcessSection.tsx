"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  BarChart3,
  Shield,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
  Database,
  Sparkles,
  Activity,
} from "lucide-react";

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: Zap,
      title: "Discovery",
      short: "Find opportunities",
      desc: "We map your existing workflows, systems, and repetitive tasks to identify where AI can create the biggest impact.",
      metric: "42+",
      metricLabel: "AI opportunities identified",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: BarChart3,
      title: "Analysis",
      short: "Turn data into insight",
      desc: "Our AI engines analyze your processes and data to prioritize high-value opportunities based on impact, cost, and feasibility.",
      metric: "3.8×",
      metricLabel: "Average efficiency potential",
      color: "from-indigo-500 to-blue-600",
    },
    {
      icon: Shield,
      title: "Optimization",
      short: "Deploy & improve",
      desc: "We implement the solution, connect it with your existing stack, and continuously monitor performance for long-term results.",
      metric: "24/7",
      metricLabel: "Continuous AI monitoring",
      color: "from-cyan-500 to-blue-600",
    },
  ];

  const currentStep = steps[activeStep];
  const CurrentIcon = currentStep.icon;

  return (
    <section className="relative overflow-hidden bg-transparent py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-[-180px] top-1/3 h-[400px] w-[400px] rounded-full bg-blue-200/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-150px] bottom-0 h-[350px] w-[350px] rounded-full bg-cyan-200/20 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mb-20 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              AI Transformation Process
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            From idea to
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              intelligent execution.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
            A practical AI transformation framework designed to move from
            identifying opportunities to deploying measurable business
            intelligence.
          </p>
        </div>

        {/* MAIN WORKFLOW */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* =====================================================
              LEFT — AI VISUALIZATION
          ====================================================== */}
          <div className="relative">
            <div className="relative mx-auto aspect-square max-w-[520px]">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-4 rounded-full border border-dashed border-blue-200"
              />

              {/* Second orbit */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-14 rounded-full border border-blue-100"
              />

              {/* Main image */}
              <div className="absolute inset-10 overflow-hidden rounded-[2.5rem] border border-white bg-slate-950 shadow-[0_30px_100px_rgba(30,64,175,0.18)]">
                <img
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000"
                  alt="AI transformation"
                  className="h-full w-full object-cover opacity-55"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-slate-950/60 to-cyan-950/80" />

                {/* Animated scanning line */}
                <motion.div
                  animate={{
                    y: ["0%", "100%", "0%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute left-0 right-0 top-0 h-px bg-cyan-300 shadow-[0_0_20px_5px_rgba(103,232,249,0.4)]"
                />

                {/* Center AI Core */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      boxShadow: [
                        "0 0 20px rgba(59,130,246,0.2)",
                        "0 0 60px rgba(59,130,246,0.5)",
                        "0 0 20px rgba(59,130,246,0.2)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-blue-500/20 backdrop-blur-xl"
                  >
                    <BrainCircuit className="h-12 w-12 text-cyan-300" />

                    {/* Orbit dot */}
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-[-12px] rounded-full border border-cyan-400/30"
                    />
                  </motion.div>
                </div>

                {/* Floating data nodes */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute left-6 top-8 rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-md"
                >
                  <Database className="h-5 w-5 text-cyan-300" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                  }}
                  className="absolute bottom-8 right-6 rounded-xl border border-white/10 bg-white/10 p-3 backdrop-blur-md"
                >
                  <Activity className="h-5 w-5 text-blue-300" />
                </motion.div>
              </div>

              {/* Status card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute bottom-4 left-0 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:left-[-20px]"
              >
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-50">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      AI Engine Active
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Processing workflow
                    </p>
                  </div>
                </div>

                <div className="h-1.5 w-36 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    animate={{ width: ["20%", "85%", "45%", "92%"] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                  />
                </div>
              </motion.div>

              {/* Metric card */}
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-0 top-8 rounded-2xl border border-slate-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur-xl sm:right-[-25px]"
              >
                <p className="text-2xl font-black text-slate-950">
                  {currentStep.metric}
                </p>

                <p className="mt-1 max-w-[130px] text-[10px] font-medium leading-4 text-slate-400">
                  {currentStep.metricLabel}
                </p>
              </motion.div>
            </div>
          </div>

          {/* =====================================================
              RIGHT — INTERACTIVE PROCESS
          ====================================================== */}
          <div>
            {/* Progress */}
            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  Workflow
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Step {String(activeStep + 1).padStart(2, "0")} of 03
                </p>
              </div>

              <div className="w-32">
                <div className="mb-2 flex justify-between text-[10px] font-bold text-slate-400">
                  <span>Progress</span>
                  <span>{Math.round(((activeStep + 1) / 3) * 100)}%</span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    animate={{
                      width: `${((activeStep + 1) / 3) * 100}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* Steps */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[27px] top-7 bottom-7 hidden w-px bg-slate-200 sm:block" />

              <motion.div
                animate={{
                  height: `${(activeStep / 2) * 100}%`,
                }}
                className="absolute left-[27px] top-7 hidden w-px bg-gradient-to-b from-blue-600 to-cyan-400 sm:block"
              />

              <div className="space-y-5">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep === index;
                  const isComplete = activeStep > index;

                  return (
                    <motion.button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      whileHover={{ x: 5 }}
                      className={`relative flex w-full items-start gap-5 rounded-2xl p-4 text-left transition-all duration-300 ${
                        isActive
                          ? "border border-blue-100 bg-white shadow-[0_15px_40px_rgba(30,64,175,0.08)]"
                          : "border border-transparent hover:bg-white/60"
                      }`}
                    >
                      {/* Number */}
                      <div
                        className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                            : isComplete
                              ? "border-blue-200 bg-blue-50 text-blue-600"
                              : "border-slate-200 bg-white text-slate-400"
                        }`}
                      >
                        {isComplete ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <Icon className="h-5 w-5" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                              0{index + 1}
                            </span>

                            <h3
                              className={`mt-1 text-xl font-bold ${
                                isActive
                                  ? "text-slate-950"
                                  : "text-slate-700"
                              }`}
                            >
                              {step.title}
                            </h3>
                          </div>

                          {isActive && (
                            <span className="hidden items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:flex">
                              <Sparkles className="h-3 w-3" />
                              Active
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-sm font-medium text-blue-600">
                          {step.short}
                        </p>

                        <AnimatePresence mode="wait">
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 max-w-lg overflow-hidden text-sm leading-6 text-slate-500"
                            >
                              {step.desc}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {isActive && (
                        <ArrowRight className="mt-5 hidden h-5 w-5 shrink-0 text-blue-500 sm:block" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Bottom info */}
            <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
                <Sparkles className="h-4 w-4 text-blue-600" />
              </div>

              <p className="text-xs leading-5 text-slate-500">
                Every transformation is tailored around your{" "}
                <span className="font-semibold text-slate-800">
                  data, workflows, and business objectives.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
