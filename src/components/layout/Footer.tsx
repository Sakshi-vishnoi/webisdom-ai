"use client";

import { Link } from "react-router-dom";
import {
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

// =====================================================
// FOOTER DATA (links match the header menus)
// =====================================================

const linkColumns = [
  {
    title: "Solutions",
    viewAll: "/products",
    items: [
      { name: "AI Knowledge Base", href: "/products/ai-knowledge-base" },
      { name: "OCR Platform", href: "/products/ocr-platform" },
      { name: "Workflow Automation Platform", href: "/products/workflow-automation-platform" },
      { name: "Customer Support Platform", href: "/products/customer-support-platform" },
      { name: "Business Intelligence Dashboard", href: "/products/business-intelligence-dashboard" },
      { name: "AI Audit Service", href: "/services?section=ai-audit" },
    ],
  },
  {
    title: "Services",
    viewAll: "/services",
    items: [
      { name: "Artificial Intelligence", href: "/services/artificial-intelligence" },
      { name: "Intelligent Automation", href: "/services/intelligent-automation" },
      { name: "Data & Analytics", href: "/services/data-analytics" },
      { name: "Customer Experience", href: "/services/customer-experience" },
      { name: "Cloud & Infrastructure", href: "/services/cloud-infrastructure" },
      { name: "Digital Engineering", href: "/services/digital-engineering" },
    ],
  },
  {
    title: "Products",
    viewAll: "/products",
    items: [
      { name: "AI Document Intelligence", href: "/products/ai-document-intelligence" },
      { name: "AI CRM", href: "/products/ai-crm" },
      { name: "AI Voice Agent", href: "/products/ai-voice-agent" },
      { name: "AI Chat Platform", href: "/products/ai-chat-platform" },
      { name: "HRMS", href: "/products/hrms" },
      { name: "Custom AI Products", href: "/products/custom-ai-products" },
    ],
  },
  {
    title: "Technology",
    viewAll: "/technology",
    items: [
      { name: "AI", href: "/technology/ai" },
      { name: "Machine Learning", href: "/technology/machine-learning" },
      { name: "Generative AI", href: "/technology/generative-ai" },
      { name: "Cloud", href: "/technology/cloud" },
      { name: "Data Engineering", href: "/technology/data-engineering" },
      { name: "Cybersecurity", href: "/technology/cybersecurity" },
    ],
  },
  {
    title: "Industries",
    viewAll: "/industries",
    items: [
      { name: "BFSI", href: "/industry/bfsi" },
      { name: "Healthcare", href: "/industry/healthcare" },
      { name: "Retail", href: "/industry/retail" },
      { name: "Automotive", href: "/industry/automotive" },
      { name: "Education", href: "/industry/education" },
      { name: "Hospitality", href: "/industry/hospitality" },
    ],
  },
];

const exploreLinks = [
  { name: "About Us", href: "/about" },
  { name: "Consulting", href: "/consulting" },
  { name: "AI Digital Transformation", href: "/ai-digital-transformation" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/webisdom",
    Icon: Linkedin,
    external: true,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/Webisdom",
    Icon: Twitter,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:contact@webisdom.ai",
    Icon: Mail,
    external: false,
  },
];

const contactItems = [
  {
    label: "Email",
    value: "contact@webisdom.ai",
    href: "mailto:contact@webisdom.ai",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 9569394675",
    href: "tel:+919569394675",
    Icon: Phone,
  },
  {
    label: "Office",
    value: "First Floor, 8/78, Janpath, Connaught Place, New Delhi, 110001",
    href: undefined,
    Icon: MapPin,
  },
];

// =====================================================
// FOOTER
// =====================================================

const Footer = () => {
  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative w-full overflow-hidden bg-[#020617] text-white">
      {/* ---------- background glow + grid (same language as the hero) ---------- */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/[0.09] blur-[120px]" />
        <div className="absolute -left-40 bottom-10 h-[360px] w-[360px] rounded-full bg-indigo-500/[0.07] blur-[120px]" />
        <div className="absolute left-1/2 top-1/3 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-cyan-400/[0.04] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:50px_50px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* =================================================
            CTA PANEL
        ================================================= */}
        <div className="pt-16 sm:pt-20">
          {/* gradient border wrapper */}
          <div className="rounded-[28px] bg-gradient-to-br from-blue-400/40 via-white/10 to-cyan-300/30 p-px">
            <div className="relative overflow-hidden rounded-[27px] bg-[#050b1f] px-8 py-10 sm:px-12 sm:py-12">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />

              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    Ready to put AI to work
                    <span className="text-white/40"> in your business?</span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                    Tell us the problem you want to solve. Our team will come
                    back with a clear plan, timeline and measurable outcomes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#020617] transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-[0_0_30px_rgba(96,165,250,0.35)]"
                  >
                    Let's talk
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white/80 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    Explore products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            MAIN GRID
        ================================================= */}
        <div className="grid grid-cols-1 gap-14 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* ---------- brand + contact ---------- */}
          <div className="sm:col-span-2 lg:col-span-3">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
                alt="Webisdom AI Solutions"
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              We build domain-specific AI products and services that turn
              complex business challenges into measurable results.
            </p>

            {/* contact list */}
            <ul className="mt-8 space-y-4">
              {contactItems.map(({ label, value, href, Icon }) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-300 transition-colors duration-300 group-hover:border-blue-400/40 group-hover:bg-blue-400/10">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-white/35">
                        {label}
                      </span>
                      <span className="block text-sm leading-6 text-white/75 transition-colors group-hover:text-white">
                        {value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="group flex items-start gap-3.5">
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex items-start gap-3.5">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ---------- link columns ---------- */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:col-span-2 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
            {linkColumns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-5 text-sm font-semibold text-white">
                  {col.title}
                </h3>

                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="inline-block text-[13px] leading-5 text-white/50 transition-all duration-200 hover:translate-x-1 hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  to={col.viewAll}
                  className="group mt-5 inline-flex items-center gap-1 text-[13px] font-medium text-blue-300 transition-colors hover:text-blue-200"
                >
                  View all
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* =================================================
            EXPLORE PILLS + SOCIAL
        ================================================= */}
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Company" className="flex flex-wrap gap-2.5">
            {exploreLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-white/65 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-400/10 hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {/* =================================================
            BOTTOM BAR
        ================================================= */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} Webisdom AI Solutions. All rights
            reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-xs text-white/40 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs text-white/40 transition-colors hover:text-white"
            >
              Terms of Service
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
