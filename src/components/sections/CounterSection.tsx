import React from "react";

const stats = [
  { value: "120", label: "Sample headline" },
  { value: "90", label: "Sample headline" },
  { value: "50", label: "Sample headline" },
  { value: "100", label: "Sample headline" },
];

export default function CounterSection() {
  return (
    <section className="relative w-full bg-white overflow-hidden py-20">
      {/* Background watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="whitespace-nowrap font-black uppercase text-gray-100"
          style={{
            fontSize: "clamp(6rem, 16vw, 14rem)",
            letterSpacing: "0.02em",
            lineHeight: 1,
          }}
        >
          Webisdom
        </span>
      </div>

      {/* Foreground stats */}
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-start px-4">
              <span className="font-black text-black leading-none text-6xl sm:text-7xl">
                {stat.value}
              </span>
              <span className="mt-3 text-sm font-semibold tracking-wide text-black uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}