import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

// =====================================================
// MAIN PAGES
// =====================================================

import Index from "./pages/Index";
import Services from "./pages/Services";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";

import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";

import Technology from "./pages/technology";
import Consulting from "./pages/Consulting";

import AIDigitalTransformation from "./pages/AIDigitalTransformation";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

// =====================================================
// BLOG & CASE STUDIES
// =====================================================

import Blog from "./pages/Blog";
import CaseStudies from "./pages/CaseStudies";

// =====================================================
// FLOATING COMPONENTS
// =====================================================

import FloatingChatbot from "./pages/FloatingChatBox";
import FloatingContactBtn from "./components/FloatingContactBtn";

// =====================================================
// QUERY CLIENT
// =====================================================

const queryClient = new QueryClient();

// =====================================================
// SCROLL TO TOP
// =====================================================

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

// =====================================================
// APP
// =====================================================

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>

        {/* Toast Notifications */}
        <Toaster />
        <Sonner />

        <BrowserRouter>

          {/* Scroll page to top whenever route changes */}
          <ScrollToTop />

          <Routes>

            {/* =================================================
                HOME
            ================================================= */}

            <Route
              path="/"
              element={<Index />}
            />

            {/* =================================================
                SERVICES
            ================================================= */}

            <Route
              path="/services"
              element={<Services />}
            />

            {/* Individual service pages */}
            <Route
              path="/services/:id"
              element={<Services />}
            />

            {/* =================================================
                PRODUCTS
            ================================================= */}

            <Route
              path="/products"
              element={<Products />}
            />

            {/* Product detail pages */}
            <Route
              path="/products/:id"
              element={<ProductDetail />}
            />

            {/* =================================================
                TECHNOLOGY
            ================================================= */}

            <Route
              path="/technology"
              element={<Technology />}
            />

            {/* Technology detail pages */}
            <Route
              path="/technology/:id"
              element={<Technology />}
            />

            {/* =================================================
                CONSULTING
            ================================================= */}

            <Route
              path="/consulting"
              element={<Consulting />}
            />

            {/* Consulting detail pages */}
            <Route
              path="/consulting/:id"
              element={<Consulting />}
            />

            {/* =================================================
                AI DIGITAL TRANSFORMATION
            ================================================= */}

            {/* Main AI Digital Transformation page */}

            <Route
              path="/ai-digital-transformation"
              element={<AIDigitalTransformation />}
            />

            {/* AI Digital Transformation sub-pages */}

            <Route
              path="/ai-digital-transformation/:id"
              element={<AIDigitalTransformation />}
            />

            {/* =================================================
                INDUSTRIES
            ================================================= */}

            <Route
              path="/industries"
              element={<Industries />}
            />

            {/* Industry detail pages */}

            <Route
              path="/industry/:id"
              element={<IndustryDetail />}
            />

            {/* Also support /industries/:id */}
            <Route
              path="/industries/:id"
              element={<IndustryDetail />}
            />

            {/* =================================================
                CASE STUDIES
            ================================================= */}

            <Route
              path="/case-studies"
              element={<CaseStudies />}
            />

            <Route
              path="/case-studies/:id"
              element={<CaseStudies />}
            />

            {/* =================================================
                BLOG
            ================================================= */}

            <Route
              path="/blog"
              element={<Blog />}
            />

            <Route
              path="/blog/:id"
              element={<Blog />}
            />

            {/* =================================================
                ABOUT
            ================================================= */}

            <Route
              path="/about"
              element={<About />}
            />

            {/* =================================================
                CONTACT
            ================================================= */}

            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* =================================================
                ADMIN
            ================================================= */}

            <Route
              path="/admin"
              element={<Admin />}
            />

            {/* =================================================
                404
            ================================================= */}

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

          {/* =================================================
              FLOATING COMPONENTS
          ================================================= */}

          <FloatingContactBtn />
          <FloatingChatbot />

        </BrowserRouter>

      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;