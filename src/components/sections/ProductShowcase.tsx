"use client";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "@/data/productsData";

// ---------------------------------------------------------------------------
// Single accent color used across all cards.
// ---------------------------------------------------------------------------

const ACCENT = {
  border: "border-t-[#1e40af]",
  category: "text-[#1e40af]",
  stat: "text-[#1e40af]",
  tagBg: "bg-[#1e40af]/10",
  tagText: "text-[#1e40af]",
  tagBorder: "border-[#1e40af]/30",
};

// Simple stable string hash so the same product always gets the same dark/light variant.
const hashString = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

// ~1 in 5 cards renders as the dark "flagship" variant, deterministic per id.
const isDarkCard = (id: string) => hashString(id) % 5 === 0;

// Attempt to split a stat phrase like "38% Reduction in OpEx" into a bold
// leading metric ("38%") and a trailing label. Falls back gracefully when
// the phrase doesn't start with a number/metric (e.g. "Zero Downtime").
const splitStat = (stat: string): { value: string; label: string } => {
  const match = stat.match(/^([<>]?[\d,.]+[%xX+]?[a-zA-Z]{0,3})\s+(.*)$/);
  if (match) {
    return { value: match[1], label: match[2] };
  }
  return { value: stat, label: "" };
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const ProductShowcase = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (!card) return;
      const cardWidth = card.offsetWidth + 24;
      let newIndex = activeIndex + 1;
      if (newIndex > products.length - 1) newIndex = 0;
      setActiveIndex(newIndex);
      container.scrollTo({
        left: newIndex * cardWidth,
        behavior: "smooth",
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <section className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
              Products
            </span>
          </h2>
          <p className="text-xl text-slate-600/90 max-w-3xl mx-auto">
            Explore our suite of {products.length}+ advanced AI Agents and Platforms driving
            digital transformation.
          </p>
        </div>

        <div className="relative w-[90%] mx-auto">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto hide-scrollbar scroll-smooth space-x-6 pb-4"
          >
            {products.map((product) => {
              const dark = isDarkCard(product.id);
              const stats = (product.stats ?? []).slice(0, 2);
              const tags = (product.technologies ?? []).slice(0, 3);

              return (
                <Link
                  to={`/products/${product.id}`}
                  key={product.id}
                  className={`flex-shrink-0 w-[95%] sm:w-[48%] md:w-[36%] lg:w-[28%] rounded-2xl border-t-4 ${ACCENT.border} p-7 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                    dark
                      ? "bg-slate-950 text-white shadow-lg"
                      : "bg-white text-slate-900 border border-slate-100 shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <p
                        className={`text-xs font-bold uppercase tracking-widest ${ACCENT.category}`}
                      >
                        {product.category}
                      </p>
                      {product.status && (
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            dark
                              ? "bg-white/10 text-white/80"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {product.status}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-xl md:text-2xl font-bold leading-tight mb-2 ${
                        dark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {product.title}
                    </h3>

                    <p
                      className={`text-sm mb-3 ${
                        dark ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {product.subtitle}
                    </p>

                    <p
                      className={`text-[15px] leading-relaxed mb-6 line-clamp-4 ${
                        dark ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {product.description}
                    </p>
                  </div>

                  <div>
                    {stats.length > 0 && (
                      <div className="flex flex-wrap gap-x-8 gap-y-3 mb-5">
                        {stats.map((stat, i) => {
                          const { value, label } = splitStat(stat);
                          return (
                            <div key={i}>
                              <div className={`text-2xl font-extrabold ${ACCENT.stat}`}>
                                {value}
                              </div>
                              {label && (
                                <div
                                  className={`text-xs mt-0.5 ${
                                    dark ? "text-slate-400" : "text-slate-500"
                                  }`}
                                >
                                  {label}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`text-xs font-semibold px-3 py-1 rounded-full border ${ACCENT.tagBg} ${ACCENT.tagText} ${ACCENT.tagBorder}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;