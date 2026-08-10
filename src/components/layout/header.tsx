// // "use client";

// // import React from "react";

// // const Header = () => {
// //   return (
// //     <header className="relative z-50 w-full px-6 pt-6 sm:px-8 md:px-10 lg:px-12 xl:px-16">
// //       <div className="flex items-center justify-between">

// //         {/* =================================================
// //             LOGO
// //         ================================================== */}

// //         <a
// //           href="/"
// //           aria-label="Home"
// //           className="
// //             flex
// //             h-10
// //             w-10
// //             items-center
// //             justify-center
// //             text-white
// //             transition-opacity
// //             duration-300
// //             hover:opacity-70
// //           "
// //         >
// //           <svg
// //             viewBox="0 0 40 40"
// //             className="h-8 w-8"
// //             fill="currentColor"
// //           >
// //             <path d="M14 3h12v8h11v12h-8v-5h-7v7h7v12H17v-8h-7v8H3V25h7v-7H3V11h11V3Z" />
// //           </svg>
// //         </a>

// //         {/* =================================================
// //             DESKTOP NAVIGATION
// //         ================================================== */}

// //         <nav
// //           className="
// //             hidden
// //             items-center
// //             gap-7
// //             rounded-full
// //             border
// //             border-white/15
// //             bg-white/[0.05]
// //             px-7
// //             py-3
// //             backdrop-blur-xl
// //             md:flex
// //           "
// //         >
// //           <NavItem label="Features" dropdown />
// //           <NavItem label="Developers" />
// //           <NavItem label="Company" dropdown />
// //           <NavItem label="Blog" />
// //           <NavItem label="Changelog" />
// //         </nav>

// //         {/* =================================================
// //             RIGHT SIDE
// //         ================================================== */}

// //         <div className="flex items-center gap-3">

// //           {/* CTA */}
// //           <a
// //             href="#waitlist"
// //             className="
// //               rounded-full
// //               border
// //               border-white/10
// //               bg-black/80
// //               px-6
// //               py-3
// //               text-sm
// //               font-medium
// //               text-white
// //               shadow-[0_0_25px_rgba(0,0,0,0.35)]
// //               backdrop-blur-xl
// //               transition-all
// //               duration-300
// //               hover:bg-white
// //               hover:text-black
// //             "
// //           >
// //             Join waitlist
// //           </a>

// //           {/* Mobile menu */}
// //           <button
// //             type="button"
// //             aria-label="Open menu"
// //             className="
// //               flex
// //               h-11
// //               w-11
// //               items-center
// //               justify-center
// //               rounded-full
// //               border
// //               border-white/15
// //               bg-white/[0.05]
// //               text-white
// //               backdrop-blur-xl
// //               md:hidden
// //             "
// //           >
// //             <div className="flex w-4 flex-col gap-1.5">
// //               <span className="h-px w-full bg-white" />
// //               <span className="h-px w-full bg-white" />
// //             </div>
// //           </button>

// //         </div>
// //       </div>
// //     </header>
// //   );
// // };

// // const NavItem = ({
// //   label,
// //   dropdown = false,
// // }: {
// //   label: string;
// //   dropdown?: boolean;
// // }) => {
// //   return (
// //     <a
// //       href="#"
// //       className="
// //         flex
// //         items-center
// //         gap-1
// //         whitespace-nowrap
// //         text-[13px]
// //         font-medium
// //         text-white/65
// //         transition-colors
// //         duration-200
// //         hover:text-white
// //       "
// //     >
// //       {label}

// //       {dropdown && (
// //         <svg
// //           width="13"
// //           height="13"
// //           viewBox="0 0 20 20"
// //           fill="none"
// //           className="opacity-60"
// //         >
// //           <path
// //             d="M5 7.5L10 12.5L15 7.5"
// //             stroke="currentColor"
// //             strokeWidth="1.5"
// //             strokeLinecap="round"
// //             strokeLinejoin="round"
// //           />
// //         </svg>
// //       )}
// //     </a>
// //   );
// // };

// // export default Header;
// "use client";

// import { useState } from "react";
// import {
//   Menu,
//   X,
//   ChevronRight,
//   ChevronDown,
// } from "lucide-react";
// import {
//   Link,
//   useLocation,
// } from "react-router-dom";

// // =====================================================
// // MEGA MENU DATA
// // =====================================================

// const navigationData = {
//   services: [
//     {
//       category: "Services",
//       items: [
//         {
//           name: "Artificial Intelligence",
//           href: "/services/artificial-intelligence",
//         },
//         {
//           name: "Intelligent Automation",
//           href: "/services/intelligent-automation",
//         },
//         {
//           name: "Data & Analytics",
//           href: "/services/data-analytics",
//         },
//         {
//           name: "Customer Experience",
//           href: "/services/customer-experience",
//         },
//         {
//           name: "Cloud & Infrastructure",
//           href: "/services/cloud-infrastructure",
//         },
//         {
//           name: "Digital Engineering",
//           href: "/services/digital-engineering",
//         },
//         {
//           name: "AI Strategy Consulting",
//           href: "/services/ai-strategy-consulting",
//         },
//       ],
//     },
//   ],

//   products: [
//     {
//       category: "Products",
//       items: [
//         {
//           name: "AI Document Intelligence",
//           href: "/products/ai-document-intelligence",
//         },
//         {
//           name: "AI CRM",
//           href: "/products/ai-crm",
//         },
//         {
//           name: "AI Voice Agent",
//           href: "/products/ai-voice-agent",
//         },
//         {
//           name: "AI Chat Platform",
//           href: "/products/ai-chat-platform",
//         },
//         {
//           name: "AI Knowledge Base",
//           href: "/products/ai-knowledge-base",
//         },
//         {
//           name: "OCR Platform",
//           href: "/products/ocr-platform",
//         },
//         {
//           name: "Workflow Automation Platform",
//           href: "/products/workflow-automation-platform",
//         },
//         {
//           name: "HRMS",
//           href: "/products/hrms",
//         },
//         {
//           name: "LMS",
//           href: "/products/lms",
//         },
//         {
//           name: "Customer Support Platform",
//           href: "/products/customer-support-platform",
//         },
//         {
//           name: "Business Intelligence Dashboard",
//           href: "/products/business-intelligence-dashboard",
//         },
//         {
//           name: "Custom AI Products",
//           href: "/products/custom-ai-products",
//         },
//       ],
//     },
//   ],

//   technology: [
//     {
//       category: "Technology",
//       items: [
//         {
//           name: "AI",
//           href: "/technology/ai",
//         },
//         {
//           name: "Machine Learning",
//           href: "/technology/machine-learning",
//         },
//         {
//           name: "Generative AI",
//           href: "/technology/generative-ai",
//         },
//         {
//           name: "Cloud",
//           href: "/technology/cloud",
//         },
//         {
//           name: "Data Engineering",
//           href: "/technology/data-engineering",
//         },
//         {
//           name: "Blockchain",
//           href: "/technology/blockchain",
//         },
//         {
//           name: "Cybersecurity",
//           href: "/technology/cybersecurity",
//         },
//         {
//           name: "DevOps",
//           href: "/technology/devops",
//         },
//         {
//           name: "API Integration",
//           href: "/technology/api-integration",
//         },
//       ],
//     },
//   ],

//   consulting: [
//     {
//       category: "Consulting",
//       items: [
//         {
//           name: "Digital Transformation",
//           href: "/consulting/digital-transformation",
//         },
//         {
//           name: "AI",
//           href: "/consulting/ai",
//         },
//         {
//           name: "Technology",
//           href: "/consulting/technology",
//         },
//         {
//           name: "Data",
//           href: "/consulting/data",
//         },
//         {
//           name: "Cloud",
//           href: "/consulting/cloud",
//         },
//         {
//           name: "Process Automation",
//           href: "/consulting/process-automation",
//         },
//         {
//           name: "Enterprise Architecture",
//           href: "/consulting/enterprise-architecture",
//         },
//         {
//           name: "Managed IT Services",
//           href: "/consulting/managed-it-services",
//         },
//       ],
//     },
//   ],

//   transformation: [
//     {
//       category: "AI Digital Transformation",
//       items: [
//         {
//           name: "AI Strategy",
//           href: "/ai-digital-transformation/ai-strategy",
//         },
//         {
//           name: "Enterprise AI",
//           href: "/ai-digital-transformation/enterprise-ai",
//         },
//         {
//           name: "Intelligent Automation",
//           href: "/ai-digital-transformation/intelligent-automation",
//         },
//         {
//           name: "Digital Workplace",
//           href: "/ai-digital-transformation/digital-workplace",
//         },
//         {
//           name: "Smart Operations",
//           href: "/ai-digital-transformation/smart-operations",
//         },
//         {
//           name: "AI Governance",
//           href: "/ai-digital-transformation/ai-governance",
//         },
//         {
//           name: "AI Security",
//           href: "/ai-digital-transformation/ai-security",
//         },
//         {
//           name: "Modernization",
//           href: "/ai-digital-transformation/modernization",
//         },
//       ],
//     },
//   ],

//   industries: [
//     {
//       category: "Industries",
//       items: [
//         {
//           name: "BFSI",
//           href: "/industries/bfsi",
//         },
//         {
//           name: "Healthcare",
//           href: "/industries/healthcare",
//         },
//         {
//           name: "Retail",
//           href: "/industries/retail",
//         },
//         {
//           name: "Automotive",
//           href: "/industries/automotive",
//         },
//         {
//           name: "Education",
//           href: "/industries/education",
//         },
//         {
//           name: "Government",
//           href: "/industries/government",
//         },
//         {
//           name: "Real Estate",
//           href: "/industries/real-estate",
//         },
//         {
//           name: "Hospitality",
//           href: "/industries/hospitality",
//         },
//         {
//           name: "Startups",
//           href: "/industries/startups",
//         },
//       ],
//     },
//   ],
// };

// // =====================================================
// // MENU CONFIG
// // =====================================================

// const megaMenuOrder = [
//   "services",
//   "products",
//   "technology",
//   "consulting",
//   "transformation",
//   "industries",
// ];

// const megaMenuViewAllHref = {
//   services: "/services",
//   products: "/products",
//   technology: "/technology",
//   consulting: "/consulting",
//   transformation: "/ai-digital-transformation",
//   industries: "/industries",
// };

// const megaMenuLabel = {
//   services: "Services",
//   products: "Products",
//   technology: "Technology",
//   consulting: "Consulting",
//   transformation: "AI Digital Transformation",
//   industries: "Industries",
// };

// const megaMenuDescription = {
//   services:
//     "End-to-end AI and digital services built to move your business forward.",

//   products:
//     "Ready-to-deploy AI products that plug straight into your workflows.",

//   technology:
//     "The technology stack and engineering capabilities behind everything we build.",

//   consulting:
//     "Strategic guidance to help you plan, prioritize, and execute with confidence.",

//   transformation:
//     "A structured path to becoming an AI-first, digitally mature organization.",

//   industries:
//     "Domain expertise tailored to the way your industry actually works.",
// };

// // =====================================================
// // TYPES
// // =====================================================

// type MenuKey = keyof typeof navigationData;

// // =====================================================
// // HEADER
// // =====================================================

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
//   const [openMobileMenus, setOpenMobileMenus] = useState<
//     Record<string, boolean>
//   >({});

//   const location = useLocation();

//   const isActive = (path: string) => {
//     return (
//       location.pathname === path ||
//       location.pathname.startsWith(`${path}/`)
//     );
//   };

//   const handleMouseEnter = (menuName: MenuKey) => {
//     setActiveMenu(menuName);
//   };

//   const handleMouseLeave = () => {
//     setActiveMenu(null);
//   };

//   const toggleMobileMenu = (key: string) => {
//     setOpenMobileMenus((prev) => ({
//       ...prev,
//       [key]: !prev[key],
//     }));
//   };

//   const closeMobileMenu = () => {
//     setIsMenuOpen(false);
//     setOpenMobileMenus({});
//   };

//   return (
//     <header
//       className="
//         absolute
//         left-0
//         right-0
//         top-0
//         z-50
//         w-full
//         px-6
//         pt-6
//         sm:px-8
//         md:px-10
//         lg:px-12
//         xl:px-16
//       "
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* =================================================
//           HEADER BAR
//       ================================================== */}

//       <div className="flex items-center justify-between">

//         {/* =================================================
//             LOGO
//         ================================================== */}

//         <Link
//           to="/"
//           aria-label="Webisdom AI Solutions"
//           className="
//             flex
//             h-10
//             items-center
//             transition-opacity
//             duration-300
//             hover:opacity-80
//           "
//         >
//           <img
//             src="/lovable-uploads/261cb841-1550-43b8-927d-f30d8e8fb3c7.png"
//             alt="Webisdom AI Solutions"
//             className="h-10 w-auto sm:h-11"
//             style={{ filter: "invert(1)" }}
//           />
//         </Link>

//         {/* =================================================
//             DESKTOP NAVIGATION
//         ================================================== */}

//         <nav
//           className="
//             hidden
//             items-center
//             gap-6
//             rounded-full
//             border
//             border-white/15
//             bg-white/[0.05]
//             px-6
//             py-3
//             backdrop-blur-xl
//             md:flex
//             lg:gap-7
//             lg:px-7
//           "
//         >
//           {/* About */}
//           <Link
//             to="/about"
//             className={`
//               whitespace-nowrap
//               text-[13px]
//               font-medium
//               transition-colors
//               duration-200
//               ${
//                 isActive("/about")
//                   ? "text-white"
//                   : "text-white/65 hover:text-white"
//               }
//             `}
//           >
//             About Us
//           </Link>

//           {/* Mega menu links */}
//           {megaMenuOrder.map((menuKey) => {
//             const key = menuKey as MenuKey;
//             const isOpen = activeMenu === key;
//             const isRouteActive = isActive(
//               megaMenuViewAllHref[key]
//             );

//             return (
//               <div
//                 key={key}
//                 className="relative flex h-full items-center"
//                 onMouseEnter={() => handleMouseEnter(key)}
//               >
//                 <Link
//                   to={megaMenuViewAllHref[key]}
//                   className={`
//                     flex
//                     items-center
//                     whitespace-nowrap
//                     text-[13px]
//                     font-medium
//                     transition-colors
//                     duration-200
//                     ${
//                       isOpen || isRouteActive
//                         ? "text-white"
//                         : "text-white/65 hover:text-white"
//                     }
//                   `}
//                 >
//                   {megaMenuLabel[key]}

//                   <ChevronDown
//                     className={`
//                       ml-1
//                       h-3.5
//                       w-3.5
//                       transition-transform
//                       duration-200
//                       ${
//                         isOpen
//                           ? "rotate-180 text-white"
//                           : "text-white/50"
//                       }
//                     `}
//                   />
//                 </Link>
//               </div>
//             );
//           })}

//           {/* Contact */}
//           <Link
//             to="/contact"
//             className={`
//               whitespace-nowrap
//               text-[13px]
//               font-medium
//               transition-colors
//               duration-200
//               ${
//                 isActive("/contact")
//                   ? "text-white"
//                   : "text-white/65 hover:text-white"
//               }
//             `}
//           >
//             Contact
//           </Link>
//         </nav>

//         {/* =================================================
//             RIGHT SIDE
//         ================================================== */}

//         <div className="flex items-center gap-3">
//           {/* Mobile menu */}
//           <button
//             type="button"
//             aria-label={
//               isMenuOpen ? "Close menu" : "Open menu"
//             }
//             onClick={() => setIsMenuOpen((prev) => !prev)}
//             className="
//               flex
//               h-11
//               w-11
//               items-center
//               justify-center
//               rounded-full
//               border
//               border-white/15
//               bg-white/[0.05]
//               text-white
//               backdrop-blur-xl
//               transition-colors
//               hover:bg-white/10
//               md:hidden
//             "
//           >
//             {isMenuOpen ? (
//               <X className="h-5 w-5" />
//             ) : (
//               <Menu className="h-5 w-5" />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* =================================================
//           DESKTOP MEGA MENU
//       ================================================== */}

//       {activeMenu && (
//         <div
//           className="
//             absolute
//             left-0
//             right-0
//             top-[78px]
//             hidden
//             overflow-hidden
//             rounded-2xl
//             border
//             border-white/10
//             bg-[#020617]/95
//             shadow-[0_30px_80px_rgba(0,0,0,0.45)]
//             backdrop-blur-2xl
//             md:block
//           "
//           onMouseEnter={() => setActiveMenu(activeMenu)}
//           onMouseLeave={handleMouseLeave}
//         >
//           <div className="px-6 py-8 sm:px-8 lg:px-10">

//             <div className="grid grid-cols-12 gap-8">

//               {/* Intro */}
//               <div className="col-span-3 border-r border-white/10 pr-8">

//                 <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
//                   Explore
//                 </p>

//                 <h3 className="mb-3 text-lg font-semibold text-white">
//                   {megaMenuLabel[activeMenu]}
//                 </h3>

//                 <p className="mb-6 text-sm leading-6 text-white/50">
//                   {megaMenuDescription[activeMenu]}
//                 </p>

//                 <Link
//                   to={megaMenuViewAllHref[activeMenu]}
//                   onClick={() => setActiveMenu(null)}
//                   className="
//                     inline-flex
//                     items-center
//                     text-sm
//                     font-semibold
//                     text-white
//                     transition-colors
//                     hover:text-white/70
//                   "
//                 >
//                   View All {megaMenuLabel[activeMenu]}

//                   <ChevronRight className="ml-1 h-4 w-4" />
//                 </Link>
//               </div>

//               {/* Items */}
//               <div className="col-span-9">

//                 <div className="grid grid-cols-3 gap-x-5 gap-y-1">

//                   {navigationData[activeMenu][0].items.map(
//                     (item) => (
//                       <Link
//                         key={item.name}
//                         to={item.href}
//                         onClick={() => setActiveMenu(null)}
//                         className="
//                           group
//                           flex
//                           items-center
//                           gap-2.5
//                           rounded-lg
//                           px-3
//                           py-2.5
//                           text-sm
//                           font-medium
//                           text-white/65
//                           transition-all
//                           duration-200
//                           hover:bg-white/[0.06]
//                           hover:text-white
//                         "
//                       >
//                         <span
//                           className="
//                             h-1.5
//                             w-1.5
//                             shrink-0
//                             rounded-full
//                             bg-white/25
//                             transition-colors
//                             group-hover:bg-white
//                           "
//                         />

//                         {item.name}
//                       </Link>
//                     )
//                   )}

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* =================================================
//           MOBILE MENU
//       ================================================== */}

//       {isMenuOpen && (
//         <div
//           className="
//             absolute
//             left-0
//             right-0
//             top-[76px]
//             max-h-[calc(100vh-90px)]
//             overflow-y-auto
//             rounded-2xl
//             border
//             border-white/10
//             bg-[#020617]/95
//             shadow-[0_30px_80px_rgba(0,0,0,0.5)]
//             backdrop-blur-2xl
//             md:hidden
//           "
//         >
//           <nav className="px-5 py-5">

//             {/* About */}
//             <Link
//               to="/about"
//               onClick={closeMobileMenu}
//               className="
//                 block
//                 border-b
//                 border-white/10
//                 py-4
//                 text-base
//                 font-medium
//                 text-white/80
//                 hover:text-white
//               "
//             >
//               About Us
//             </Link>

//             {/* Mega menu sections */}
//             {megaMenuOrder.map((menuKey) => {
//               const key = menuKey as MenuKey;
//               const isOpen = openMobileMenus[key];

//               return (
//                 <div
//                   key={key}
//                   className="border-b border-white/10"
//                 >
//                   <div className="flex items-center justify-between">

//                     <button
//                       type="button"
//                       onClick={() =>
//                         toggleMobileMenu(key)
//                       }
//                       className="
//                         flex
//                         flex-1
//                         items-center
//                         justify-between
//                         py-4
//                         text-left
//                         text-sm
//                         font-semibold
//                         text-white/75
//                         hover:text-white
//                       "
//                     >
//                       {megaMenuLabel[key]}

//                       <ChevronDown
//                         className={`
//                           h-4
//                           w-4
//                           transition-transform
//                           ${
//                             isOpen
//                               ? "rotate-180"
//                               : ""
//                           }
//                         `}
//                       />
//                     </button>

//                     <Link
//                       to={megaMenuViewAllHref[key]}
//                       onClick={closeMobileMenu}
//                       className="
//                         ml-3
//                         flex
//                         items-center
//                         whitespace-nowrap
//                         text-xs
//                         font-semibold
//                         text-white/50
//                         hover:text-white
//                       "
//                     >
//                       View All

//                       <ChevronRight className="ml-1 h-3.5 w-3.5" />
//                     </Link>
//                   </div>

//                   {/* Mobile items */}
//                   {isOpen && (
//                     <div className="pb-4">

//                       {navigationData[key][0].items.map(
//                         (item) => (
//                           <Link
//                             key={item.name}
//                             to={item.href}
//                             onClick={closeMobileMenu}
//                             className="
//                               block
//                               py-2
//                               pl-3
//                               text-sm
//                               text-white/50
//                               transition-colors
//                               hover:text-white
//                             "
//                           >
//                             {item.name}
//                           </Link>
//                         )
//                       )}

//                     </div>
//                   )}
//                 </div>
//               );
//             })}

//             {/* Contact */}
//             <Link
//               to="/contact"
//               onClick={closeMobileMenu}
//               className="
//                 block
//                 py-4
//                 text-base
//                 font-medium
//                 text-white/80
//                 hover:text-white
//               "
//             >
//               Contact
//             </Link>

//             {/* Mobile CTA */}
//             <Link
//               to="/contact"
//               onClick={closeMobileMenu}
//               className="
//                 mt-4
//                 flex
//                 w-full
//                 items-center
//                 justify-center
//                 rounded-full
//                 bg-white
//                 px-6
//                 py-3.5
//                 text-sm
//                 font-semibold
//                 text-black
//                 transition-colors
//                 hover:bg-white/90
//               "
//             >
//               Join waitlist
//             </Link>

//           </nav>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Header;
"use client";

import { useState } from "react";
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
          href: "/industries/bfsi",
        },
        {
          name: "Healthcare",
          href: "/industries/healthcare",
        },
        {
          name: "Retail",
          href: "/industries/retail",
        },
        {
          name: "Automotive",
          href: "/industries/automotive",
        },
        {
          name: "Education",
          href: "/industries/education",
        },
        {
          name: "Government",
          href: "/industries/government",
        },
        {
          name: "Real Estate",
          href: "/industries/real-estate",
        },
        {
          name: "Hospitality",
          href: "/industries/hospitality",
        },
        {
          name: "Startups",
          href: "/industries/startups",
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

  // ===================================================
  // ROUTE CHECK
  // ===================================================

  const isActive = (path: string) => {
    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  // ===================================================
  // DESKTOP MENU
  // ===================================================

  const handleMouseEnter = (menuName: MenuKey) => {
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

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
      className="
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
      "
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
            className={`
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
                  className={`
                    flex
                    items-center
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
            className={`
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
            className="
              absolute
              left-0
              right-0
              top-[calc(100%+10px)]
              hidden
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-[#020617]/95
              shadow-[0_30px_80px_rgba(0,0,0,0.5)]
              backdrop-blur-2xl
              md:block
            "
            onMouseEnter={() =>
              setActiveMenu(activeMenu)
            }
            onMouseLeave={handleMouseLeave}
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
                    onClick={closeDesktopMenu}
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
                        onClick={closeDesktopMenu}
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
