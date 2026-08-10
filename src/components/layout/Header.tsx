"use client";
import { useState } from "react";
import { Menu, X, ChevronRight, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// --- MEGA MENU DATA ---
const navigationData = {
  services: [
    {
      category: "Services",
      items: [
        { name: "Artificial Intelligence", href: "/services/artificial-intelligence" },
        { name: "Intelligent Automation", href: "/services/intelligent-automation" },
        { name: "Data & Analytics", href: "/services/data-analytics" },
        { name: "Customer Experience", href: "/services/customer-experience" },
        { name: "Cloud & Infrastructure", href: "/services/cloud-infrastructure" },
        { name: "Digital Engineering", href: "/services/digital-engineering" },
        { name: "AI Strategy Consulting", href: "/services/ai-strategy-consulting" }
      ]
    }
  ],

  products: [
    {
      category: "Products",
      items: [
        { name: "AI Document Intelligence", href: "/products/ai-document-intelligence" },
        { name: "AI CRM", href: "/products/ai-crm" },
        { name: "AI Voice Agent", href: "/products/ai-voice-agent" },
        { name: "AI Chat Platform", href: "/products/ai-chat-platform" },
        { name: "AI Knowledge Base", href: "/products/ai-knowledge-base" },
        { name: "OCR Platform", href: "/products/ocr-platform" },
        { name: "Workflow Automation Platform", href: "/products/workflow-automation-platform" },
        { name: "HRMS", href: "/products/hrms" },
        { name: "LMS", href: "/products/lms" },
        { name: "Customer Support Platform", href: "/products/customer-support-platform" },
        { name: "Business Intelligence Dashboard", href: "/products/business-intelligence-dashboard" },
        { name: "Custom AI Products", href: "/products/custom-ai-products" }
      ]
    }
  ],

  technology: [
    {
      category: "Technology",
      items: [
        { name: "AI", href: "/technology/ai" },
        { name: "Machine Learning", href: "/technology/machine-learning" },
        { name: "Generative AI", href: "/technology/generative-ai" },
        { name: "Cloud", href: "/technology/cloud" },
        { name: "Data Engineering", href: "/technology/data-engineering" },
        { name: "Blockchain", href: "/technology/blockchain" },
        { name: "Cybersecurity", href: "/technology/cybersecurity" },
        { name: "DevOps", href: "/technology/devops" },
        { name: "API Integration", href: "/technology/api-integration" }
      ]
    }
  ],

  consulting: [
    {
      category: "Consulting",
      items: [
        { name: "Digital Transformation", href: "/consulting/digital-transformation" },
        { name: "AI", href: "/consulting/ai" },
        { name: "Technology", href: "/consulting/technology" },
        { name: "Data", href: "/consulting/data" },
        { name: "Cloud", href: "/consulting/cloud" },
        { name: "Process Automation", href: "/consulting/process-automation" },
        { name: "Enterprise Architecture", href: "/consulting/enterprise-architecture" },
        { name: "Managed IT Services", href: "/consulting/managed-it-services" }
      ]
    }
  ],

  transformation: [
    {
      category: "AI Digital Transformation",
      items: [
        { name: "AI Strategy", href: "/ai-digital-transformation/ai-strategy" },
        { name: "Enterprise AI", href: "/ai-digital-transformation/enterprise-ai" },
        { name: "Intelligent Automation", href: "/ai-digital-transformation/intelligent-automation" },
        { name: "Digital Workplace", href: "/ai-digital-transformation/digital-workplace" },
        { name: "Smart Operations", href: "/ai-digital-transformation/smart-operations" },
        { name: "AI Governance", href: "/ai-digital-transformation/ai-governance" },
        { name: "AI Security", href: "/ai-digital-transformation/ai-security" },
        { name: "Modernization", href: "/ai-digital-transformation/modernization" }
      ]
    }
  ],

  industries: [
    {
      category: "Industries",
      items: [
        { name: "BFSI", href: "/industries/bfsi" },
        { name: "Healthcare", href: "/industries/healthcare" },
        { name: "Retail", href: "/industries/retail" },
        { name: "Automotive", href: "/industries/automotive" },
        { name: "Education", href: "/industries/education" },
        { name: "Government", href: "/industries/government" },
        { name: "Real Estate", href: "/industries/real-estate" },
        { name: "Hospitality", href: "/industries/hospitality" },
        { name: "Startups", href: "/industries/startups" }
      ]
    }
  ]
};

// Top-level order for the dropdown/mega-menu items in the nav bar
const megaMenuOrder = ["services", "products", "technology", "consulting", "transformation", "industries"];

// "View All" destination per menu (label vs. route don't always match, e.g. transformation)
const megaMenuViewAllHref = {
  services: "/services",
  products: "/products",
  technology: "/technology",
  consulting: "/consulting",
  transformation: "/ai-digital-transformation",
  industries: "/industries"
};

// Display label per menu key (label differs from key for transformation)
const megaMenuLabel = {
  services: "Services",
  products: "Products",
  technology: "Technology",
  consulting: "Consulting",
  transformation: "AI Digital Transformation",
  industries: "Industries"
};

// Short blurb shown in the intro column of the mega menu panel
const megaMenuDescription = {
  services: "End-to-end AI and digital services built to move your business forward.",
  products: "Ready-to-deploy AI products that plug straight into your workflows.",
  technology: "The technology stack and engineering capabilities behind everything we build.",
  consulting: "Strategic guidance to help you plan, prioritize, and execute with confidence.",
  transformation: "A structured path to becoming an AI-first, digitally mature organization.",
  industries: "Domain expertise tailored to the way your industry actually works."
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [openMobileMenus, setOpenMobileMenus] = useState({});
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleMouseEnter = (menuName) => setActiveMenu(menuName);
  const handleMouseLeave = () => setActiveMenu(null);

  const toggleMobileMenu = (key) =>
    setOpenMobileMenus((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4">
            <img
              src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
              alt="Webisdom AI Solutions"
              className="h-14 w-auto"
              style={{ filter: "invert(1)" }}
            />
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden md:flex items-center space-x-8 h-full" onMouseLeave={handleMouseLeave}>

            <Link
              to="/about"
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive("/about") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              About Us
            </Link>

            {megaMenuOrder.map((menuKey) => (
              <div
                key={menuKey}
                className="relative h-full flex items-center"
                onMouseEnter={() => handleMouseEnter(menuKey)}
              >
                <Link
                  to={megaMenuViewAllHref[menuKey]}
                  className={`flex items-center text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive(megaMenuViewAllHref[menuKey]) || activeMenu === menuKey
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {megaMenuLabel[menuKey]}{" "}
                  <ChevronDown
                    className={`ml-1 w-4 h-4 transition-transform ${
                      activeMenu === menuKey ? "rotate-180" : ""
                    }`}
                  />
                </Link>
              </div>
            ))}

            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive("/contact") ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Contact
            </Link>

          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* --- MEGA MENU PANEL --- */}
      {activeMenu && (
        <div
          className="hidden md:block absolute top-16 left-0 w-full bg-background/95 backdrop-blur-xl border-t border-b border-border shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200"
          onMouseEnter={() => setActiveMenu(activeMenu)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-12 gap-10">

              {/* Intro column */}
              <div className="col-span-3 border-r border-border pr-8">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {megaMenuLabel[activeMenu]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {megaMenuDescription[activeMenu]}
                </p>
                <Link
                  to={megaMenuViewAllHref[activeMenu]}
                  className="inline-flex items-center text-sm font-bold text-primary hover:underline"
                  onClick={() => setActiveMenu(null)}
                >
                  View All {megaMenuLabel[activeMenu]} <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>

              {/* Items grid */}
              <div className="col-span-9">
                <div className="grid grid-cols-3 gap-x-6 gap-y-1">
                  {navigationData[activeMenu][0].items.map((item, itemIdx) => (
                    <Link
                      key={itemIdx}
                      to={item.href}
                      className="group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
                      onClick={() => setActiveMenu(null)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors flex-shrink-0" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- MOBILE MENU --- */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border/50 z-40 h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="px-4 py-6 space-y-4">

            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block text-base font-medium text-foreground py-2 border-b border-border/50"
            >
              About Us
            </Link>

            {megaMenuOrder.map((menuKey) => (
              <div key={menuKey} className="py-2 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleMobileMenu(menuKey)}
                    className="flex items-center justify-between flex-1 text-left text-sm text-muted-foreground font-semibold uppercase py-1"
                  >
                    {megaMenuLabel[menuKey]}
                    <ChevronDown
                      className={`ml-2 w-4 h-4 transition-transform ${
                        openMobileMenus[menuKey] ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <Link
                    to={megaMenuViewAllHref[menuKey]}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xs text-primary font-bold flex items-center ml-3 whitespace-nowrap"
                  >
                    View All <ChevronRight className="ml-1 w-3 h-3" />
                  </Link>
                </div>

                {openMobileMenus[menuKey] && (
                  <div className="mt-3">
                    {navigationData[menuKey].map((g) => (
                      <div key={g.category} className="mb-4 mt-3">
                        {g.items.map((i) => (
                          <Link
                            key={i.name}
                            to={i.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="block py-2 pl-4 text-sm text-foreground/80 hover:text-primary transition-colors"
                          >
                            {i.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-foreground py-2 border-b border-border/50">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;