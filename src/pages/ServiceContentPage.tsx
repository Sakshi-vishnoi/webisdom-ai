"use client";

import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ServiceContent } from "@/data/serviceContent";

// Page width wrapper used by every section
const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 lg:px-12">
    {children}
  </div>
);

// Section heading (H2)
const SectionTitle = ({
  text,
  dark = false,
}: {
  text: string;
  dark?: boolean;
}) => (
  <h2
    className={`max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl ${
      dark ? "text-white" : "text-slate-950"
    }`}
  >
    {text}
  </h2>
);

const ServiceContentPage = ({ content }: { content: ServiceContent }) => {
  return (
    <>
      <Header />

      <main className="overflow-hidden bg-white text-slate-900">
        {/* =================================================
            HERO
        ================================================= */}
        <section className="relative bg-[#020617] text-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-40 sm:px-8 sm:pt-44 lg:px-12 lg:pb-28">
            <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[64px]">
              {content.h1}
            </h1>

            <p className="mt-6 text-lg font-medium text-blue-300 sm:text-xl">
              {content.tagline}
            </p>

            <p className="mt-6 max-w-3xl text-base leading-8 text-white/60 sm:text-lg">
              {content.intro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-[0_0_30px_rgba(96,165,250,0.35)]"
              >
                {content.primaryCta || "Book a Free AI Audit"}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black"
              >
                {content.secondaryCta || "Talk to Our Team"}
              </Link>
            </div>

            {/* badge */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {content.badge.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium tracking-wide text-white/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            APPROACH
        ================================================= */}
        <section className="bg-white">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionTitle text={content.approach.title} />
              </div>
              <p className="text-base leading-8 text-slate-600 sm:text-lg lg:col-span-7">
                {content.approach.text}
              </p>
            </div>
          </Container>
        </section>

        {/* =================================================
            SERVICES (4 cards)
        ================================================= */}
        <section className="border-y border-slate-100 bg-slate-50">
          <Container>
            <SectionTitle text={content.services.title} />
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              {content.services.intro}
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {content.services.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* =================================================
            PROCESS (dark)
        ================================================= */}
        <section className="relative bg-[#020617] text-white">
          <div className="pointer-events-none absolute -right-32 top-0 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="relative">
            <Container>
              <SectionTitle text={content.process.title} dark />

              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {content.process.steps.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm"
                  >
                    <h3 className="mb-3 text-xl font-semibold tracking-tight text-blue-300">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-white/65">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </Container>
          </div>
        </section>

        {/* =================================================
            OUTCOMES
        ================================================= */}
        <section className="bg-white">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionTitle text={content.outcomes.title} />
                <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
                  {content.outcomes.intro}
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {content.outcomes.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <span className="text-[15px] leading-6 text-slate-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* =================================================
            INDUSTRIES
        ================================================= */}
        <section className="border-y border-slate-100 bg-slate-50">
          <Container>
            <SectionTitle text={content.industries.title} />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {content.industries.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                >
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-7 text-slate-600">
                    {item.text}
                  </p>
                  {item.href && item.linkText && (
                    <Link
                      to={item.href}
                      className="group mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      {item.linkText}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* =================================================
            FAQ
        ================================================= */}
        <section className="bg-white">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl">
                  {content.faq.title}
                </h2>
              </div>

              <div className="lg:col-span-8">
                <Accordion type="single" collapsible className="space-y-3">
                  {content.faq.items.map((item, index) => (
                    <AccordionItem
                      key={item.q}
                      value={`faq-${index}`}
                      className="rounded-2xl border border-slate-200 bg-white px-6 shadow-sm"
                    >
                      <AccordionTrigger className="py-5 text-left text-base font-semibold text-slate-950 hover:no-underline">
                        <h3>{item.q}</h3>
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-[15px] leading-7 text-slate-600">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </Container>
        </section>

        {/* =================================================
            RELATED SERVICES
        ================================================= */}
        <section className="border-t border-slate-100 bg-slate-50">
          <Container>
            <SectionTitle text={content.related.title} />

            <div
              className={`mt-10 grid gap-6 ${
                content.related.items.length === 4
                  ? "md:grid-cols-2 lg:grid-cols-4"
                  : "md:grid-cols-3"
              }`}
            >
              {content.related.items.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <h3 className="mb-2 flex items-center justify-between text-lg font-semibold text-slate-950">
                    {item.name}
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
                  </h3>
                  <p className="text-[15px] leading-7 text-slate-600">
                    {item.text}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* =================================================
            FINAL CTA
        ================================================= */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
            <div className="relative overflow-hidden rounded-[32px] bg-[#020617] px-8 py-16 text-center text-white sm:px-16 sm:py-20">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />

              <div className="relative">
                <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                  {content.cta.title}
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
                  {content.cta.text}
                </p>

                <Link
                  to="/contact"
                  className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#020617] transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-[0_0_30px_rgba(96,165,250,0.35)]"
                >
                  {content.cta.button}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                {content.cta.footerText && (
                  <p className="mt-8 text-sm tracking-wide text-white/45">
                    {content.cta.footerText}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ServiceContentPage;
