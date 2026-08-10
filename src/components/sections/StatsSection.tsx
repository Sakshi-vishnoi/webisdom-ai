import React from "react";

const stats = [
  {
    value: "98%",
    label: "Client Satisfaction",
    description: "Businesses trust us to deliver reliable digital experiences.",
  },
  {
    value: "4.9/5",
    label: "Average Rating",
    description: "Consistently rated highly for quality, communication, and support.",
  },
  {
    value: "250+",
    label: "Projects Delivered",
    description: "From startups to established brands, we've built it all.",
  },
  {
    value: "12+",
    label: "Years of Experience",
    description: "A decade of experience creating impactful digital solutions.",
  },
];

export default function StatsSection() {
  return (
    <section className="relative w-full bg-black text-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
            Our Impact
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Numbers that speak
            <span className="text-white/40"> for themselves.</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`
                group py-10 lg:py-12
                border-b border-white/15
                lg:border-b-0
                lg:border-r lg:border-white/15
                ${index === stats.length - 1 ? "lg:border-r-0" : ""}
                ${index % 2 === 0 ? "sm:pr-8" : "sm:pl-8"}
                lg:px-8
              `}
            >
              {/* Number */}
              <div className="text-5xl sm:text-6xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6">
                {stat.value}
              </div>

              {/* Label */}
              <h3 className="text-base font-semibold uppercase tracking-wide mb-3">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-sm leading-6 text-white/50 max-w-xs">
                {stat.description}
              </p>

              {/* Bottom indicator */}
              <div className="mt-8 h-px w-8 bg-white/30 transition-all duration-300 group-hover:w-16 group-hover:bg-white" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}