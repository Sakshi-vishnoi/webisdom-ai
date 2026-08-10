"use client";
import { Zap, BarChart3, Shield } from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      icon: <Zap size={18} className="text-[#1e40af]" />,
      title: "Discovery",
      desc: "We dive deep into your current workflows to find AI opportunities.",
    },
    {
      icon: <BarChart3 size={18} className="text-[#1e40af]" />,
      title: "Analysis",
      desc: "Our AI engines process your data to generate actionable insights.",
    },
    {
      icon: <Shield size={18} className="text-[#1e40af]" />,
      title: "Optimization",
      desc: "We implement custom solutions and monitor for peak performance.",
    },
  ];

  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: Heading + Image */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 text-slate-900 leading-tight">
              How It{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
                Works
              </span>
            </h2>

            <div className="relative w-full max-w-md">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000"
                alt="How it works"
                className="w-full aspect-square object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* RIGHT: Curved numbered timeline */}
          <div className="relative">
            {/* Curved connecting line */}
            <svg
              className="hidden sm:block absolute left-6 top-0 h-full w-20"
              viewBox="0 0 80 620"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 55 0 C -10 140, 100 260, 40 320 C -20 380, 90 500, 55 620"
                stroke="#1e40af"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>

            <div className="flex flex-col gap-16 relative z-10">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-6 sm:gap-8">
                  {/* Numbered circle */}
                  <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#1e40af]/40 bg-white flex items-center justify-center text-lg font-semibold text-[#1e40af]">
                    0{i + 1}
                  </div>

                  {/* Text content */}
                  <div className="pt-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                      {step.icon}
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;