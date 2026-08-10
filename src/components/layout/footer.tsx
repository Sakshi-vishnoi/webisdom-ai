"use client";

import { Link } from "react-router-dom";
import {
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-[#020617] text-white">

      {/* =====================================================
          BACKGROUND GLOW
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            -right-32
            -top-32
            h-[420px]
            w-[420px]
            rounded-full
            bg-blue-500/[0.08]
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            -left-40
            bottom-0
            h-[360px]
            w-[360px]
            rounded-full
            bg-indigo-500/[0.06]
            blur-[120px]
          "
        />

        {/* subtle grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)]
            [background-size:50px_50px]
          "
        />
      </div>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* =================================================
            TOP CTA
        ================================================= */}

        <div className="border-b border-white/10 py-16 sm:py-20">

          <div
            className="
              flex
              flex-col
              gap-8
              rounded-[28px]
              border
              border-white/10
              bg-white/[0.035]
              p-8
              backdrop-blur-xl
              sm:p-10
              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >

            {/* Text */}
            <div className="max-w-2xl">

              <div
                className="
                  mb-4
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-blue-400/20
                  bg-blue-400/[0.06]
                  px-3
                  py-1.5
                "
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-300">
                  AI Solutions
                </span>
              </div>

              <h2
                className="
                  max-w-xl
                  text-3xl
                  font-medium
                  leading-tight
                  tracking-[-0.035em]
                  text-white
                  sm:text-4xl
                "
              >
                Build what's next
                <span className="text-white/35"> with AI.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-6 text-white/45 sm:text-base">
                Turn complex business challenges into intelligent,
                scalable solutions designed for measurable impact.
              </p>
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="
                group
                inline-flex
                w-fit
                shrink-0
                items-center
                gap-2
                rounded-full
                border
                border-white/10
                bg-white
                px-6
                py-3.5
                text-sm
                font-medium
                text-black
                transition-all
                duration-300
                hover:bg-blue-400
                hover:text-white
                hover:shadow-[0_0_30px_rgba(96,165,250,0.2)]
              "
            >
              Let's talk

              <ArrowUpRight
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            </Link>
          </div>
        </div>

        {/* =================================================
            MAIN FOOTER
        ================================================= */}

        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* =================================================
              BRAND
          ================================================= */}

          <div className="lg:col-span-4">

            <Link
              to="/"
              className="inline-flex items-center"
            >
              <img
                src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
                alt="Webisdom AI Solutions"
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-6 text-white/45">
              Building domain-specific AI solutions that create measurable
              impact across Hospitality, Fintech, Healthcare, and beyond.
            </p>

            {/* Socials */}

            <div className="mt-7 flex items-center gap-2">

              <a
                href="https://www.linkedin.com/company/webisdom"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.04]
                  text-white/50
                  transition-all
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-400/10
                  hover:text-blue-300
                "
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href="https://x.com/Webisdom"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.04]
                  text-white/50
                  transition-all
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-400/10
                  hover:text-blue-300
                "
              >
                <Twitter className="h-4 w-4" />
              </a>

              <a
                href="mailto:contact@webisdom.ai"
                aria-label="Email"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.04]
                  text-white/50
                  transition-all
                  duration-300
                  hover:border-blue-400/30
                  hover:bg-blue-400/10
                  hover:text-blue-300
                "
              >
                <Mail className="h-4 w-4" />
              </a>

            </div>
          </div>

          {/* =================================================
              QUICK LINKS
          ================================================= */}

          <FooterColumn
            title="Explore"
            links={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Products", path: "/products" },
              { name: "Services", path: "/services" },
              { name: "Industries", path: "/industries" },
              { name: "Contact", path: "/contact" },
            ]}
          />

          {/* =================================================
              SOLUTIONS
          ================================================= */}

          <FooterColumn
            title="Solutions"
            links={[
              {
                name: "AI Chieftain",
                path: "/products/ai-chieftain",
              },
              {
                name: "AI PMS",
                path: "/products/ai-pms",
              },
              {
                name: "Restaurant AI Agent",
                path: "/products/restaurant-agent",
              },
              {
                name: "AI Audit Service",
                path: "/services?section=ai-audit",
              },
              {
                name: "Loan Processing AI",
                path: "/products/loan-agent",
              },
              {
                name: "Voice-Xperience",
                path: "/products/voice-xperience",
              },
            ]}
          />

          {/* =================================================
              CONTACT
          ================================================= */}

          <div className="lg:col-span-3">

            <p
              className="
                mb-5
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-white/35
              "
            >
              Get in touch
            </p>

            <div className="space-y-4">

              {/* Email */}
              <a
                href="mailto:contact@webisdom.ai"
                className="group flex items-start gap-3"
              >
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.04]
                  "
                >
                  <Mail className="h-4 w-4 text-blue-300" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/30">
                    Email
                  </p>

                  <p className="mt-1 text-sm text-white/55 transition-colors group-hover:text-white">
                    contact@webisdom.ai
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+919569394675"
                className="group flex items-start gap-3"
              >
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.04]
                  "
                >
                  <Phone className="h-4 w-4 text-blue-300" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/30">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-white/55 transition-colors group-hover:text-white">
                    +91 9569394675
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-3">

                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/10
                    bg-white/[0.04]
                  "
                >
                  <MapPin className="h-4 w-4 text-blue-300" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/30">
                    Office
                  </p>

                  <p className="mt-1 text-sm leading-5 text-white/45">
                    First Floor, 8/78, Janpath,
                    <br />
                    Connaught Place, New Delhi,
                    <br />
                    110001
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM BAR
        ================================================= */}

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/25">
            © {new Date().getFullYear()} Webisdom AI Solutions
          </p>

          <div className="flex items-center gap-6">

            <Link
              to="/privacy"
              className="text-[10px] uppercase tracking-wider text-white/30 transition-colors hover:text-white/70"
            >
              Privacy
            </Link>

            <Link
              to="/terms"
              className="text-[10px] uppercase tracking-wider text-white/30 transition-colors hover:text-white/70"
            >
              Terms
            </Link>

            <span className="hidden h-1 w-1 rounded-full bg-blue-400/50 sm:block" />

            <span className="text-[10px] uppercase tracking-wider text-blue-300/50">
              AI · Automation · Intelligence
            </span>

          </div>
        </div>

      </div>
    </footer>
  );
};

/* =========================================================
   FOOTER COLUMN
========================================================= */

interface FooterColumnProps {
  title: string;
  links: {
    name: string;
    path: string;
  }[];
}

const FooterColumn = ({ title, links }: FooterColumnProps) => {
  return (
    <div>
      <p
        className="
          mb-5
          text-[10px]
          font-semibold
          uppercase
          tracking-[0.18em]
          text-white/35
        "
      >
        {title}
      </p>

      <ul className="space-y-3">

        {links.map((link) => (
          <li key={link.name}>
            <Link
              to={link.path}
              className="
                group
                inline-flex
                items-center
                gap-1
                text-sm
                text-white/45
                transition-colors
                duration-200
                hover:text-white
              "
            >
              {link.name}

              <ArrowUpRight
                className="
                  h-3
                  w-3
                  opacity-0
                  -translate-x-1
                  translate-y-1
                  transition-all
                  duration-200
                  group-hover:translate-x-0
                  group-hover:translate-y-0
                  group-hover:opacity-60
                "
              />
            </Link>
          </li>
        ))}

      </ul>
    </div>
  );
};

export default Footer;
