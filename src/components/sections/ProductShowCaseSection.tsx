"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
  Sparkles,
  Zap,
  Activity,
} from "lucide-react";

import products from "@/data/productsData";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const hashString = (str: string) => {
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }

  return Math.abs(hash);
};

const isDarkCard = (slug: string) => {
  return hashString(slug) % 5 === 0;
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const ProductShowcaseSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // -------------------------------------------------------------------------
  // Scroll to specific card
  // -------------------------------------------------------------------------

  const scrollToCard = (index: number) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const targetCard = container.children[index] as HTMLElement | undefined;

    if (!targetCard) return;

    setActiveIndex(index);

    container.scrollTo({
      left: targetCard.offsetLeft,
      behavior: "smooth",
    });
  };

  // -------------------------------------------------------------------------
  // Auto slide
  // -------------------------------------------------------------------------

  useEffect(() => {
    if (products.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex =
          currentIndex + 1 >= products.length
            ? 0
            : currentIndex + 1;

        if (scrollRef.current) {
          const targetCard = scrollRef.current.children[
            nextIndex
          ] as HTMLElement | undefined;

          if (targetCard) {
            scrollRef.current.scrollTo({
              left: targetCard.offsetLeft,
              behavior: "smooth",
            });
          }
        }

        return nextIndex;
      });
    }, 4500);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  // -------------------------------------------------------------------------
  // Track manually scrolling
  // -------------------------------------------------------------------------

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const handleScroll = () => {
      const cards = Array.from(
        container.children
      ) as HTMLElement[];

      if (!cards.length) return;

      const scrollPosition = container.scrollLeft;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const distance = Math.abs(
          card.offsetLeft - scrollPosition
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    container.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <section className="relative overflow-hidden bg-white py-28">
      {/* =====================================================
          AI BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Technical grid */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
            [background-image:linear-gradient(#0f172a_1px,transparent_1px),linear-gradient(90deg,#0f172a_1px,transparent_1px)]
            [background-size:48px_48px]
          "
        />

        {/* Blue glow */}

        <div
          className="
            absolute
            -right-32
            top-20
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-500/10
            blur-[130px]
          "
        />

        {/* Cyan glow */}

        <div
          className="
            absolute
            -left-40
            bottom-0
            h-[420px]
            w-[420px]
            rounded-full
            bg-cyan-400/10
            blur-[120px]
          "
        />

        {/* Neural lines */}

        <div className="absolute left-[8%] top-[30%] h-px w-40 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

        <div className="absolute right-[10%] top-[65%] h-px w-52 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {/* Eyebrow */}

            <div
              className="
                mb-5
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-blue-200
                bg-blue-50
                px-3
                py-1.5
                text-[11px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-blue-700
              "
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
              </span>

              AI Systems Online

              <Sparkles className="h-3.5 w-3.5" />
            </div>

            {/* Heading */}

            <h2
              className="
                text-4xl
                font-bold
                tracking-[-0.04em]
                text-slate-950
                sm:text-5xl
                lg:text-6xl
              "
            >
              AI Products Built
              <br />

              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                For Real Work.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
              Intelligent products that connect data, automate decisions,
              and turn complex business processes into simple AI-powered
              workflows.
            </p>
          </div>

          {/* =================================================
              AI SYSTEM INDICATOR
          ================================================= */}

          <div
            className="
              hidden
              w-[260px]
              rounded-2xl
              border
              border-slate-200
              bg-white/80
              p-4
              shadow-[0_15px_50px_rgba(15,23,42,0.06)]
              backdrop-blur-xl
              lg:block
            "
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950">
                  <Bot className="h-4 w-4 text-white" />
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-900">
                    AI Engine
                  </p>

                  <p className="text-[10px] text-slate-400">
                    Neural infrastructure
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

                <span className="text-[10px] font-semibold text-emerald-600">
                  LIVE
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-slate-50 p-2">
                <Zap className="mb-1 h-3.5 w-3.5 text-blue-600" />

                <p className="text-[9px] text-slate-400">
                  Automation
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-2">
                <Activity className="mb-1 h-3.5 w-3.5 text-indigo-600" />

                <p className="text-[9px] text-slate-400">
                  Analytics
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-2">
                <Bot className="mb-1 h-3.5 w-3.5 text-cyan-600" />

                <p className="text-[9px] text-slate-400">
                  Agents
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            PRODUCT CAROUSEL
        ================================================= */}

        <div className="relative">
          {/* Left fade */}

          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent" />

          {/* Right fade */}

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent" />

          <div
            ref={scrollRef}
            className="
              flex
              gap-6
              overflow-x-auto
              pb-8
              scroll-smooth
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            {products.map((product) => {
              const dark = isDarkCard(product.slug);

              const featureCount = product.features.length;

              const tags = product.useCases.slice(0, 3);

              return (
                <Link
                  to={`/products/${product.slug}`}
                  key={product.slug}
                  className={`
                    group
                    relative
                    flex
                    min-h-[430px]
                    w-[92%]
                    flex-shrink-0
                    flex-col
                    justify-between
                    overflow-hidden
                    rounded-[28px]
                    border
                    p-7
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    sm:w-[58%]
                    md:w-[42%]
                    lg:w-[31%]

                    ${
                      dark
                        ? `
                          border-slate-800
                          bg-[#070b14]
                          text-white
                          shadow-[0_20px_70px_rgba(2,6,23,0.18)]
                        `
                        : `
                          border-slate-200
                          bg-white
                          text-slate-900
                          shadow-[0_15px_50px_rgba(15,23,42,0.07)]
                        `
                    }
                  `}
                >
                  {/* =================================================
                      Animated AI Glow
                  ================================================= */}

                  <div
                    className={`
                      pointer-events-none
                      absolute
                      -right-20
                      -top-20
                      h-48
                      w-48
                      rounded-full
                      blur-[80px]
                      transition-all
                      duration-500
                      group-hover:scale-150
                      ${
                        dark
                          ? "bg-blue-500/20"
                          : "bg-blue-500/10"
                      }
                    `}
                  />

                  {/* Top animated line */}

                  <div
                    className="
                      absolute
                      left-0
                      right-0
                      top-0
                      h-[2px]
                      overflow-hidden
                      bg-gradient-to-r
                      from-transparent
                      via-blue-500
                      to-transparent
                      opacity-60
                    "
                  >
                    <div
                      className="
                        h-full
                        w-1/3
                        animate-[pulse_2s_ease-in-out_infinite]
                        bg-white
                      "
                    />
                  </div>

                  {/* =================================================
                      CARD CONTENT
                  ================================================= */}

                  <div className="relative">
                    {/* Header */}

                    <div className="mb-7 flex items-center justify-between">
                      {/* AI icon */}

                      <div
                        className={`
                          flex
                          h-11
                          w-11
                          items-center
                          justify-center
                          rounded-xl
                          ${
                            dark
                              ? "bg-blue-500/10 text-blue-400"
                              : "bg-blue-50 text-blue-600"
                          }
                        `}
                      >
                        <Bot className="h-5 w-5" />
                      </div>

                      {/* Arrow */}

                      <div
                        className={`
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-full
                          border
                          transition-all
                          duration-300
                          group-hover:rotate-45
                          ${
                            dark
                              ? "border-white/10 text-white/50 group-hover:border-blue-400 group-hover:text-blue-400"
                              : "border-slate-200 text-slate-400 group-hover:border-blue-500 group-hover:text-blue-600"
                          }
                        `}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>

                    {/* Category */}

                    <div className="mb-2">
                      <span
                        className={`
                          text-[10px]
                          font-bold
                          uppercase
                          tracking-[0.18em]
                          ${
                            dark
                              ? "text-blue-400"
                              : "text-blue-600"
                          }
                        `}
                      >
                        {product.category}
                      </span>
                    </div>

                    {/* Number */}

                    <div
                      className={`
                        mb-3
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.15em]
                        ${
                          dark
                            ? "text-slate-600"
                            : "text-slate-400"
                        }
                      `}
                    >
                      PRODUCT {product.number}
                    </div>

                    {/* Title */}

                    <h3
                      className={`
                        text-2xl
                        font-bold
                        leading-tight
                        tracking-[-0.025em]
                        ${
                          dark
                            ? "text-white"
                            : "text-slate-950"
                        }
                      `}
                    >
                      {product.title}
                    </h3>

                    {/* Tagline */}

                    <p
                      className={`
                        mt-2
                        text-sm
                        font-medium
                        ${
                          dark
                            ? "text-slate-400"
                            : "text-slate-500"
                        }
                      `}
                    >
                      {product.tagline}
                    </p>

                    {/* Description */}

                    <p
                      className={`
                        mt-5
                        line-clamp-4
                        text-sm
                        leading-6
                        ${
                          dark
                            ? "text-slate-300"
                            : "text-slate-600"
                        }
                      `}
                    >
                      {product.description}
                    </p>
                  </div>

                  {/* =================================================
                      PRODUCT DATA
                  ================================================= */}

                  <div className="relative mt-8">
                    {/* Stats */}

                    <div className="mb-6 grid grid-cols-2 gap-3">
                      <div
                        className={`
                          rounded-xl
                          border
                          p-3
                          ${
                            dark
                              ? "border-white/10 bg-white/[0.03]"
                              : "border-slate-100 bg-slate-50"
                          }
                        `}
                      >
                        <div
                          className={`
                            text-xl
                            font-extrabold
                            ${
                              dark
                                ? "text-blue-400"
                                : "text-blue-600"
                            }
                          `}
                        >
                          {product.number}
                        </div>

                        <div className="mt-1 text-[10px] leading-4 text-slate-500">
                          Product
                        </div>
                      </div>

                      <div
                        className={`
                          rounded-xl
                          border
                          p-3
                          ${
                            dark
                              ? "border-white/10 bg-white/[0.03]"
                              : "border-slate-100 bg-slate-50"
                          }
                        `}
                      >
                        <div
                          className={`
                            text-xl
                            font-extrabold
                            ${
                              dark
                                ? "text-blue-400"
                                : "text-blue-600"
                            }
                          `}
                        >
                          {featureCount}
                        </div>

                        <div className="mt-1 text-[10px] leading-4 text-slate-500">
                          Capabilities
                        </div>
                      </div>
                    </div>

                    {/* Use cases */}

                    <div className="flex flex-wrap gap-2">
                      {tags.map((useCase, index) => (
                        <span
                          key={`${product.slug}-${index}`}
                          className={`
                            rounded-full
                            border
                            px-3
                            py-1
                            text-[10px]
                            font-semibold
                            ${
                              dark
                                ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
                                : "border-blue-100 bg-blue-50 text-blue-700"
                            }
                          `}
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* =================================================
            CAROUSEL INDICATORS
        ================================================= */}

        <div className="mt-5 flex items-center justify-center gap-2">
          {products.map((product, index) => (
            <button
              key={product.slug}
              type="button"
              aria-label={`Go to ${product.title}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
              onClick={() => scrollToCard(index)}
              className={`
                h-1.5
                rounded-full
                transition-all
                duration-300
                ${
                  activeIndex === index
                    ? "w-8 bg-blue-600"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }
              `}
            />
          ))}
        </div>

        {/* =================================================
            BOTTOM MICRO COPY
        ================================================= */}

        <div className="mt-10 flex items-center justify-center gap-2 text-center">
          <Sparkles className="h-3.5 w-3.5 text-blue-500" />

          <span className="text-xs font-medium text-slate-400">
            Intelligent systems • Automated workflows • Real-time
            insights
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcaseSection;