"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import {
  Link,
  useLocation,
} from "react-router-dom";

// =====================================================
// MEGA MENU DATA
// =====================================================

const navigationData = {
  services: [
    {
      category: "Services",
      items: [
        {
          name: "Artificial Intelligence",
          href: "/services/artificial-intelligence",
        },
        {
          name: "Intelligent Automation",
          href: "/services/intelligent-automation",
        },
        {
          name: "Data & Analytics",
          href: "/services/data-analytics",
        },
        {
          name: "Customer Experience",
          href: "/services/customer-experience",
        },
        {
          name: "Cloud & Infrastructure",
          href: "/services/cloud-infrastructure",
        },
        {
          name: "Digital Engineering",
          href: "/services/digital-engineering",
        },
        {
          name: "AI Strategy Consulting",
          href: "/services/ai-strategy-consulting",
        },
      ],
    },
  ],

  products: [
    {
      category: "Products",
      items: [
        {
          name: "AI Document Intelligence",
          href: "/products/ai-document-intelligence",
        },
        {
          name: "AI CRM",
          href: "/products/ai-crm",
        },
        {
          name: "AI Voice Agent",
          href: "/products/ai-voice-agent",
        },
        {
          name: "AI Chat Platform",
          href: "/products/ai-chat-platform",
        },
        {
          name: "AI Knowledge Base",
          href: "/products/ai-knowledge-base",
        },
        {
          name: "OCR Platform",
          href: "/products/ocr-platform",
        },
        {
          name: "Workflow Automation Platform",
          href: "/products/workflow-automation-platform",
        },
        {
          name: "HRMS",
          href: "/products/hrms",
        },
        {
          name: "LMS",
          href: "/products/lms",
        },
        {
          name: "Customer Support Platform",
          href: "/products/customer-support-platform",
        },
        {
          name: "Business Intelligence Dashboard",
          href: "/products/business-intelligence-dashboard",
        },
        {
          name: "Custom AI Products",
          href: "/products/custom-ai-products",
        },
      ],
    },
  ],

  technology: [
    {
      category: "Technology",
      items: [
        {
          name: "AI",
          href: "/technology/ai",
        },
        {
          name: "Machine Learning",
          href: "/technology/machine-learning",
        },
        {
          name: "Generative AI",
          href: "/technology/generative-ai",
        },
        {
          name: "Cloud",
          href: "/technology/cloud",
        },
        {
          name: "Data Engineering",
          href: "/technology/data-engineering",
        },
        {
          name: "Blockchain",
          href: "/technology/blockchain",
        },
        {
          name: "Cybersecurity",
          href: "/technology/cybersecurity",
        },
        {
          name: "DevOps",
          href: "/technology/devops",
        },
        {
          name: "API Integration",
          href: "/technology/api-integration",
        },
      ],
    },
  ],

  consulting: [
    {
      category: "Consulting",
      items: [
        {
          name: "Digital Transformation",
          href: "/consulting/digital-transformation",
        },
        {
          name: "AI",
          href: "/consulting/ai",
        },
        {
          name: "Technology",
          href: "/consulting/technology",
        },
        {
          name: "Data",
          href: "/consulting/data",
        },
        {
          name: "Cloud",
          href: "/consulting/cloud",
        },
        {
          name: "Process Automation",
          href: "/consulting/process-automation",
        },
        {
          name: "Enterprise Architecture",
          href: "/consulting/enterprise-architecture",
        },
        {
          name: "Managed IT Services",
          href: "/consulting/managed-it-services",
        },
      ],
    },
  ],

  transformation: [
    {
      category: "AI Digital Transformation",
      items: [
        {
          name: "AI Strategy",
          href: "/ai-digital-transformation/ai-strategy",
        },
        {
          name: "Enterprise AI",
          href: "/ai-digital-transformation/enterprise-ai",
        },
        {
          name: "Intelligent Automation",
          href: "/ai-digital-transformation/intelligent-automation",
        },
        {
          name: "Digital Workplace",
          href: "/ai-digital-transformation/digital-workplace",
        },
        {
          name: "Smart Operations",
          href: "/ai-digital-transformation/smart-operations",
        },
        {
          name: "AI Governance",
          href: "/ai-digital-transformation/ai-governance",
        },
        {
          name: "AI Security",
          href: "/ai-digital-transformation/ai-security",
        },
        {
          name: "Modernization",
          href: "/ai-digital-transformation/modernization",
        },
      ],
    },
  ],

  industries: [
    {
      category: "Industries",
      items: [
        {
          name: "BFSI",
          href: "/industry/bfsi",
        },
        {
          name: "Healthcare",
          href: "/industry/healthcare",
        },
        {
          name: "Retail",
          href: "/industry/retail",
        },
        {
          name: "Automotive",
          href: "/industry/automotive",
        },
        {
          name: "Education",
          href: "/industry/education",
        },
        {
          name: "Government",
          href: "/industry/government",
        },
        {
          name: "Real Estate",
          href: "/industry/real-estate",
        },
        {
          name: "Hospitality",
          href: "/industry/hospitality",
        },
        {
          name: "Startups",
          href: "/industry/startups",
        },
      ],
    },
  ],
};

// =====================================================
// MENU CONFIG
// =====================================================

const megaMenuOrder = [
  "services",
  "products",
  "technology",
  "consulting",
  "transformation",
  "industries",
];

const megaMenuViewAllHref = {
  services: "/services",
  products: "/products",
  technology: "/technology",
  consulting: "/consulting",
  transformation: "/ai-digital-transformation",
  industries: "/industries",
};

const megaMenuLabel = {
  services: "Services",
  products: "Products",
  technology: "Technology",
  consulting: "Consulting",
  transformation: "AI Digital Transformation",
  industries: "Industries",
};

const megaMenuDescription = {
  services:
    "End-to-end AI and digital services built to move your business forward.",

  products:
    "Ready-to-deploy AI products that plug straight into your workflows.",

  technology:
    "The technology stack and engineering capabilities behind everything we build.",

  consulting:
    "Strategic guidance to help you plan, prioritize, and execute with confidence.",

  transformation:
    "A structured path to becoming an AI-first, digitally mature organization.",

  industries:
    "Domain expertise tailored to the way your industry actually works.",
};

// =====================================================
// TYPES
// =====================================================

type MenuKey = keyof typeof navigationData;

// =====================================================
// HEADER
// =====================================================

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);

  const [openMobileMenus, setOpenMobileMenus] = useState<
    Record<string, boolean>
  >({});

  const location = useLocation();
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  // ===================================================
  // HIDE HEADER WHEN FOOTER IS VISIBLE
  // ===================================================

  useEffect(() => {
    const footer = document.querySelector("footer");

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsFooterVisible(visible);

        // Close open menus when the footer is reached
        if (visible) {
          setActiveMenu(null);
          setIsMenuOpen(false);
          setOpenMobileMenus({});
        }
      },
      {
        threshold: 0.01,
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, [location.pathname]);

  // ===================================================
  // ROUTE CHECK
  // ===================================================

  const isActive = (path: string) => {
    // industry pages live at /industry/<name>, so keep "Industries" lit
    if (path === "/industries" && location.pathname.startsWith("/industry/")) {
      return true;
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  // ===================================================
  // DESKTOP MENU
  // ===================================================

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  // Open right away and cancel any close that was waiting
  const handleMouseEnter = (menuName: MenuKey) => {
    cancelClose();
    setActiveMenu(menuName);
  };

  // Close after a short delay so the mouse can travel to the panel
  const handleMouseLeave = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setActiveMenu(null), 150);
  };

  // Close at once (used when hovering plain links or clicking)
  const closeNow = () => {
    cancelClose();
    setActiveMenu(null);
  };

  // Close menu after a page change and on Escape
  useEffect(() => {
    closeNow();
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNow();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelClose();
    };
  }, []);

  // ===================================================
  // MOBILE MENU
  // ===================================================

  const toggleMobileMenu = (key: string) => {
    setOpenMobileMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileMenus({});
    setActiveMenu(null);
  };

  // ===================================================
  // CLOSE DESKTOP MENU
  // ===================================================

  const closeDesktopMenu = () => {
    setActiveMenu(null);
  };

  return (
    <header
      className={`
        fixed
        left-0
        right-0
        top-0
        z-50
        w-full
        px-4
        pt-4
        sm:px-6
        sm:pt-5
        md:px-8
        lg:px-10
        xl:px-12
        transition-all
        duration-500
        ease-in-out
        ${
          isFooterVisible
            ? "-translate-y-[120%] opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }
      `}
      onMouseLeave={handleMouseLeave}
    >
      {/* =================================================
          FLOATING HEADER BAR
      ================================================== */}

      <div
        className="
          relative
          mx-auto
          flex
          max-w-[1600px]
          items-center
          justify-between
          rounded-2xl
          border
          border-white/10
          bg-[#020617]/75
          px-4
          py-3
          shadow-[0_10px_40px_rgba(0,0,0,0.25)]
          backdrop-blur-2xl
          sm:px-5
          lg:px-6
        "
      >
        {/* =================================================
            LOGO
        ================================================== */}

        <Link
          to="/"
          aria-label="Webisdom AI Solutions"
          onClick={closeMobileMenu}
          className="
            flex
            h-9
            shrink-0
            items-center
            transition-opacity
            duration-300
            hover:opacity-80
            sm:h-10
          "
        >
          {/* <img
            src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
            alt="Webisdom AI Solutions"
            className="h-9 w-auto sm:h-10"
            style={{ filter: "invert(1)" }}
          /> */}
          <img
                src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
                alt="Webisdom AI Solutions"
                className="h-12 w-auto brightness-0 invert"
              />
        </Link>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================== */}

        <nav
          className="
            hidden
            items-center
            gap-5
            md:flex
            lg:gap-6
            xl:gap-7
          "
        >
          {/* ABOUT */}
          <Link
            to="/about"
            onMouseEnter={closeNow}
            className={`
              relative
              py-2
              whitespace-nowrap
              text-[13px]
              font-medium
              transition-colors
              duration-200
              ${
                isActive("/about")
                  ? "text-white"
                  : "text-white/65 hover:text-white"
              }
            `}
          >
            About Us
          </Link>

          {/* MEGA MENU LINKS */}
          {megaMenuOrder.map((menuKey) => {
            const key = menuKey as MenuKey;

            const isOpen = activeMenu === key;

            const isRouteActive = isActive(
              megaMenuViewAllHref[key]
            );

            return (
              <div
                key={key}
                className="relative flex items-center"
                onMouseEnter={() =>
                  handleMouseEnter(key)
                }
              >
                <Link
                  to={megaMenuViewAllHref[key]}
                  onFocus={() => handleMouseEnter(key)}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  className={`
                    flex
                    items-center
                    py-2
                    whitespace-nowrap
                    text-[13px]
                    font-medium
                    transition-colors
                    duration-200
                    ${
                      isOpen || isRouteActive
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                    }
                  `}
                >
                  {megaMenuLabel[key]}

                  <ChevronDown
                    className={`
                      ml-1
                      h-3.5
                      w-3.5
                      transition-transform
                      duration-200
                      ${
                        isOpen
                          ? "rotate-180 text-white"
                          : "text-white/50"
                      }
                    `}
                  />
                </Link>
              </div>
            );
          })}

          {/* CONTACT */}
          <Link
            to="/contact"
            onMouseEnter={closeNow}
            className={`
              relative
              py-2
              whitespace-nowrap
              text-[13px]
              font-medium
              transition-colors
              duration-200
              ${
                isActive("/contact")
                  ? "text-white"
                  : "text-white/65 hover:text-white"
              }
            `}
          >
            Contact
          </Link>
        </nav>

        {/* =================================================
            MOBILE MENU BUTTON
        ================================================== */}

        <div className="flex items-center">
          <button
            type="button"
            aria-label={
              isMenuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={isMenuOpen}
            onClick={() =>
              setIsMenuOpen((prev) => !prev)
            }
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/15
              bg-white/[0.05]
              text-white
              backdrop-blur-xl
              transition-all
              duration-200
              hover:bg-white/10
              md:hidden
            "
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* =================================================
            DESKTOP MEGA MENU
        ================================================== */}

        {activeMenu && (
          <div
            className="absolute left-0 right-0 top-full hidden pt-3 md:block"
            onMouseEnter={cancelClose}
            onMouseLeave={handleMouseLeave}
          >
          <div
            className="
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-[#020617]/95
              shadow-[0_30px_80px_rgba(0,0,0,0.5)]
              backdrop-blur-2xl
              animate-in
              fade-in
              slide-in-from-top-1
              duration-200
            "
          >
            <div className="px-6 py-8 sm:px-8 lg:px-10">
              <div className="grid grid-cols-12 gap-8">
                {/* MENU INTRO */}

                <div className="col-span-3 border-r border-white/10 pr-8">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                    Explore
                  </p>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {megaMenuLabel[activeMenu]}
                  </h3>

                  <p className="mb-6 text-sm leading-6 text-white/50">
                    {
                      megaMenuDescription[
                        activeMenu
                      ]
                    }
                  </p>

                  <Link
                    to={
                      megaMenuViewAllHref[
                        activeMenu
                      ]
                    }
                    onClick={closeNow}
                    className="
                      inline-flex
                      items-center
                      text-sm
                      font-semibold
                      text-white
                      transition-colors
                      hover:text-blue-300
                    "
                  >
                    View All{" "}
                    {megaMenuLabel[activeMenu]}

                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>

                {/* MENU ITEMS */}

                <div className="col-span-9">
                  <div className="grid grid-cols-3 gap-x-5 gap-y-1">
                    {navigationData[
                      activeMenu
                    ][0].items.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={closeNow}
                        className="
                          group
                          flex
                          items-center
                          gap-2.5
                          rounded-lg
                          px-3
                          py-2.5
                          text-sm
                          font-medium
                          text-white/60
                          transition-all
                          duration-200
                          hover:bg-white/[0.06]
                          hover:text-white
                        "
                      >
                        <span
                          className="
                            h-1.5
                            w-1.5
                            shrink-0
                            rounded-full
                            bg-white/20
                            transition-all
                            duration-200
                            group-hover:bg-blue-400
                            group-hover:shadow-[0_0_8px_rgba(96,165,250,0.8)]
                          "
                        />

                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        )}
      </div>

      {/* =================================================
          MOBILE MENU
      ================================================== */}

      {isMenuOpen && (
        <div
          className="
            absolute
            left-4
            right-4
            top-[76px]
            max-h-[calc(100vh-92px)]
            overflow-y-auto
            rounded-2xl
            border
            border-white/10
            bg-[#020617]/95
            shadow-[0_30px_80px_rgba(0,0,0,0.55)]
            backdrop-blur-2xl
            md:hidden
          "
        >
          <nav className="px-5 py-5">
            {/* ABOUT */}

            <Link
              to="/about"
              onClick={closeMobileMenu}
              className="
                block
                border-b
                border-white/10
                py-4
                text-base
                font-medium
                text-white/80
                transition-colors
                hover:text-white
              "
            >
              About Us
            </Link>

            {/* MEGA MENU SECTIONS */}

            {megaMenuOrder.map((menuKey) => {
              const key = menuKey as MenuKey;

              const isOpen =
                openMobileMenus[key];

              return (
                <div
                  key={key}
                  className="border-b border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        toggleMobileMenu(key)
                      }
                      className="
                        flex
                        flex-1
                        items-center
                        justify-between
                        py-4
                        text-left
                        text-sm
                        font-semibold
                        text-white/75
                        transition-colors
                        hover:text-white
                      "
                    >
                      {megaMenuLabel[key]}

                      <ChevronDown
                        className={`
                          h-4
                          w-4
                          transition-transform
                          duration-200
                          ${
                            isOpen
                              ? "rotate-180 text-white"
                              : "text-white/40"
                          }
                        `}
                      />
                    </button>

                    <Link
                      to={
                        megaMenuViewAllHref[key]
                      }
                      onClick={closeMobileMenu}
                      className="
                        ml-3
                        flex
                        items-center
                        whitespace-nowrap
                        text-xs
                        font-semibold
                        text-white/40
                        transition-colors
                        hover:text-white
                      "
                    >
                      View All

                      <ChevronRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {isOpen && (
                    <div className="pb-4">
                      {navigationData[
                        key
                      ][0].items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={closeMobileMenu}
                          className="
                            group
                            flex
                            items-center
                            gap-2
                            py-2
                            pl-3
                            text-sm
                            text-white/45
                            transition-colors
                            hover:text-white
                          "
                        >
                          <span className="h-1 w-1 rounded-full bg-white/20 transition-colors group-hover:bg-blue-400" />

                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* CONTACT */}

            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="
                block
                py-4
                text-base
                font-medium
                text-white/80
                transition-colors
                hover:text-white
              "
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
