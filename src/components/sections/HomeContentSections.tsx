"use client";

import { Link } from "react-router-dom";
import {
  Hotel,
  Landmark,
  HeartPulse,
  Database,
  Workflow,
  ShieldCheck,
  Map,
  Target,
  FileCheck2,
  Lock,
  Package,
  Search,
  PencilRuler,
  Rocket,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// =====================================================
// SMALL HELPERS
// =====================================================

// Page width wrapper used by every section
const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
    {children}
  </div>
);

// Small label above headings
const Eyebrow = ({ text, dark = false }: { text: string; dark?: boolean }) => (
  <p
    className={`mb-4 text-xs font-semibold uppercase tracking-[0.2em] ${
      dark ? "text-blue-300" : "text-blue-600"
    }`}
  >
    {text}
  </p>
);

// =====================================================
// 1. WHY GENERIC AI FALLS SHORT
// =====================================================

export const WhyGenericSection = () => (
  <section className="relative">
    <Container>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow text="The problem" />
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
            Why Generic AI Services Fall Short in Your Industry
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-slate-600 sm:text-lg lg:col-span-7">
          <p>
            Most AI services on the market are built to do a bit of everything.
            That sounds useful until you notice how little they know about any
            one business. A hotel operations team, a hospital and a payments
            company work under different regulations, different workflows and
            very different tolerances for error. Give all three the same
            general-purpose model and you&apos;ve handed the guesswork to
            software that can&apos;t tell a compliance requirement from a
            nice-to-have.
          </p>
          <p>
            We set up Webisdom to fix that. We study the industry first: its
            vocabulary, where regulators are watching and what a normal working
            day looks like. Only then do we move into AI software development.
            The first step takes longer this way. In our experience,
            it&apos;s also what separates AI solutions that people use every
            day from tools that get switched off after the pilot.
          </p>
        </div>
      </div>
    </Container>
  </section>
);

// =====================================================
// 2. DOMAIN-SPECIFIC AI SOLUTIONS
// =====================================================

const industries = [
  {
    title: "AI for Hospitality",
    Icon: Hotel,
    text: "Hotels depend on guest experience, occupancy numbers and thin margins, and a generic chatbot handles none of these well. Our hospitality AI development services, including Hotel AI Chieftain, follow how a property runs, from the first guest message to back-office tasks. Staff deal with less friction, and guests keep the experience that brings them back.",
  },
  {
    title: "AI for Fintech",
    Icon: Landmark,
    text: "Financial services face a level of scrutiny that many AI vendors aren't set up for. Our AI consulting services for fintech treat compliance, data security and accuracy as requirements from day one, rather than fixes added after an incident. That way, automation lowers your risk instead of creating new kinds of it.",
  },
  {
    title: "AI for Healthcare",
    Icon: HeartPulse,
    text: "In healthcare, a model that is roughly right isn't good enough when patient outcomes, privacy and clinical accuracy are involved. As an AI solutions company working with care providers, we plan for these limits from the first conversation. We help teams bring AI into clinical and admin workflows without cutting corners on safety or compliance.",
  },
];

export const DomainSolutionsSection = () => (
  <section id="solutions" className="relative">
    <Container>
      <div className="max-w-3xl">
        <Eyebrow text="Our focus" />
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          Domain-Specific AI Solutions, Built Industry by Industry
        </h2>
        <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
          We work in three sectors, so each of our artificial intelligence
          services is designed around one set of rules and one way of working.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {industries.map(({ title, Icon, text }) => (
          <div
            key={title}
            className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white transition-colors duration-300 group-hover:bg-blue-600">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mb-3 text-xl font-semibold tracking-tight text-slate-950">
              {title}
            </h3>
            <p className="text-[15px] leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// =====================================================
// 3. AI CONSULTING AUDIT (dark section)
// =====================================================

const auditItems = [
  { text: "Data infrastructure readiness", Icon: Database },
  { text: "A review of your current tools and workflows", Icon: Workflow },
  { text: "Compliance considerations for your industry", Icon: ShieldCheck },
  {
    text: "A prioritised roadmap showing where enterprise AI will pay off first",
    Icon: Map,
  },
];

export const AuditSection = () => (
  <section className="relative overflow-hidden bg-[#020617] text-white">
    {/* soft glows, same style as the hero */}
    <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[120px]" />
    <div className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-[120px]" />

    <div className="relative">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow text="Where we start" dark />
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              AI Consulting Services That Start With an Honest Audit
            </h2>
            <p className="mt-6 text-base leading-8 text-white/60 sm:text-lg">
              Most of our client work begins with an audit rather than a large
              build, and we prefer it that way. Our AI consultants review your
              systems, how ready your data is and any AI you&apos;ve already
              tried, then tell you plainly what&apos;s working. You&apos;ll
              hear where AI business solutions could make a real difference,
              where they would add more risk than value, and where your
              business isn&apos;t ready yet. Whatever you spend next is then
              based on evidence, not a vendor&apos;s enthusiasm.
            </p>
          </div>

          <div className="lg:col-span-6">
            <h3 className="mb-6 text-xl font-semibold tracking-tight">
              What the Audit Covers
            </h3>
            <ul className="space-y-4">
              {auditItems.map(({ text, Icon }) => (
                <li
                  key={text}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[15px] leading-6 text-white/80">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  </section>
);

// =====================================================
// 4. WHY CHOOSE WEBISDOM
// =====================================================

const reasons = [
  {
    title: "Deep Domain Specialisation",
    Icon: Target,
    text: "We work in three industries: hospitality, fintech and healthcare. We turn down AI consulting work outside them. Staying narrow is how we keep our knowledge of each sector's rules and operations deep and up to date.",
  },
  {
    title: "Audit-Led Engagement",
    Icon: FileCheck2,
    text: "Every project starts with an audit of what your business needs. We don't arrive with a packaged tool and then look for a problem to fit it to.",
  },
  {
    title: "Compliance Built In From the Start",
    Icon: Lock,
    text: "Regulatory and privacy requirements go into the design of every AI solution before the first line of code is written, so nothing has to be patched in later.",
  },
  {
    title: "Products Made for One Industry",
    Icon: Package,
    text: "Hotel AI Chieftain was built around hotel workflows from the beginning. It's a hospitality product through and through, rather than a general assistant with a new label.",
  },
];

export const WhyChooseSection = () => (
  <section className="relative">
    <Container>
      <div className="max-w-3xl">
        <Eyebrow text="Why Webisdom" />
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          Why Businesses Choose Webisdom as Their AI Development Company
        </h2>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {reasons.map(({ title, Icon, text }) => (
          <div
            key={title}
            className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight text-slate-950">
                {title}
              </h3>
              <p className="text-[15px] leading-7 text-slate-600">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// =====================================================
// 5. PROCESS (4 STEPS)
// =====================================================

const steps = [
  {
    title: "1. Discovery and Audit",
    Icon: Search,
    text: "Our AI consultants look at your systems, data and workflows to find where AI can add measurable value, and where it can't yet.",
  },
  {
    title: "2. Solution Design",
    Icon: PencilRuler,
    text: "Using the audit findings, we design an AI solution around your industry's requirements and your operational limits. Nothing is copied from a template.",
  },
  {
    title: "3. Implementation",
    Icon: Rocket,
    text: "Our team builds the solution and connects it to the systems you already use. We check compliance and data security throughout the build, not just at the end.",
  },
  {
    title: "4. Ongoing Optimisation",
    Icon: RefreshCw,
    text: "After launch, we monitor performance and keep refining it. Enterprise AI has to change as your business changes, or it stops being useful.",
  },
];

export const ProcessStepsSection = () => (
  <section className="relative">
    <Container>
      <div className="max-w-3xl">
        <Eyebrow text="How we work" />
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
          Our AI Development Services Process: From Audit to Implementation
        </h2>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ title, Icon, text }) => (
          <div
            key={title}
            className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mb-3 text-lg font-semibold tracking-tight text-slate-950">
              {title}
            </h3>
            <p className="text-[15px] leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// =====================================================
// 6. FAQ
// =====================================================

const faqs = [
  {
    q: "What does an AI development company do?",
    a: "An AI development company plans, builds and maintains AI software for other businesses. At Webisdom, that covers audits and consulting, custom AI software development, integration with your existing systems and support after launch.",
  },
  {
    q: "Which AI services does Webisdom offer?",
    a: "We offer AI audits, AI consulting, custom AI development and ongoing optimisation for hospitality, fintech and healthcare businesses. We also have industry products such as Hotel AI Chieftain.",
  },
  {
    q: "Is the AI audit really free?",
    a: "Yes. The first AI audit is free. You get an honest assessment of your data, tools and compliance needs, along with a roadmap you can use whether or not you work with us afterwards.",
  },
  {
    q: "Do you work with businesses outside hospitality, fintech and healthcare?",
    a: "Not at the moment. Focusing on three industries is what lets us build AI that fits each one properly. If you're in a nearby field, talk to us and we'll tell you honestly whether we're the right fit.",
  },
  {
    q: "Why do you start with an audit instead of building straight away?",
    a: "Many AI projects fail because the data or workflows weren't ready. An audit finds those gaps early, so your budget goes into work that pays off.",
  },
];

export const FaqSection = () => (
  <section className="relative">
    <Container>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Eyebrow text="FAQ" />
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Frequently Asked Questions About Our AI Services
          </h2>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((item, index) => (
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
);

// =====================================================
// 7. FINAL CTA
// =====================================================

export const FinalCtaSection = () => (
  <section className="relative">
    <div className="mx-auto max-w-7xl px-6 pb-24 sm:px-8 lg:px-12">
      <div className="relative overflow-hidden rounded-[32px] bg-[#020617] px-8 py-16 text-center text-white sm:px-16 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[100px]" />

        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-5xl">
            Ready to Work With AI Consultants Who Know Your Industry?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
            Start with a free AI audit. You&apos;ll get a clear picture of where
            AI can help your business and where it won&apos;t. We&apos;d rather
            give you a straight answer than make a quick sale.
          </p>

          <Link
            to="/contact"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#020617] transition-all duration-300 hover:bg-blue-400 hover:text-white hover:shadow-[0_0_30px_rgba(96,165,250,0.35)]"
          >
            Book Your Free AI Audit
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <p className="mt-6 text-sm text-white/50">
            Have a specific use case in mind?{" "}
            <Link
              to="/contact"
              className="text-blue-300 underline-offset-4 hover:underline"
            >
              Talk to our team directly.
            </Link>
          </p>
        </div>
      </div>
    </div>
  </section>
);
