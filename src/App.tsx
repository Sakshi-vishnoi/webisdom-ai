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

/* =========================================================
   MAIN PAGES
========================================================= */

import Index from "./pages/Index";

import Services from "./pages/Services";
import ServicePage from "./pages/ServicePage";

import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";

import Technology from "./pages/Technology";
import TechnologyDetail from "./pages/TechnologyDetail";

import Consulting from "./pages/Consulting";
import ConsultingDetail from "./pages/ConsultingDetail";

import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";

import AIDigitalTransformation from "./pages/AIDigitalTransformation";
import AIDigitalTransformationDetail from "./pages/AIDigitalTransformationDetail";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

/* =========================================================
   BLOG & CASE STUDIES
========================================================= */

import Blog from "./pages/Blog";
import CaseStudies from "./pages/CaseStudies";

/* =========================================================
   FLOATING COMPONENTS
========================================================= */

import FloatingChatbot from "./pages/FloatingChatBox";
import FloatingContactBtn from "./components/FloatingContactBtn";

/* =========================================================
   QUERY CLIENT
========================================================= */

const queryClient = new QueryClient();

/* =========================================================
   SCROLL TO TOP
========================================================= */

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

/* =========================================================
   APP
========================================================= */

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>

      <TooltipProvider>

        <Toaster />

        <Sonner />

        <BrowserRouter>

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

            <Route
              path="/services/:serviceSlug"
              element={<ServicePage />}
            />

            {/* =================================================
                PRODUCTS
            ================================================= */}

            <Route
              path="/products"
              element={<Products />}
            />
<Route
  path="/products/:productSlug"
  element={<ProductDetail />}
/>

            {/* =================================================
                TECHNOLOGY
            ================================================= */}

            <Route
              path="/technology"
              element={<Technology />}
            />

            <Route
              path="/technology/:id"
              element={<TechnologyDetail />}
            />

            {/* =================================================
                CONSULTING
            ================================================= */}

            <Route
              path="/consulting"
              element={<Consulting />}
            />

            <Route
              path="/consulting/:id"
              element={<ConsultingDetail />}
            />

            {/* =================================================
                AI DIGITAL TRANSFORMATION
            ================================================= */}

            <Route
              path="/ai-digital-transformation"
              element={<AIDigitalTransformation />}
            />

            <Route
              path="/ai-digital-transformation/:id"
              element={<AIDigitalTransformationDetail />}
            />

            {/* =================================================
                INDUSTRIES
            ================================================= */}

            <Route
              path="/industries"
              element={<Industries />}
            />

            {/* Main industry detail URL */}

            <Route
              path="/industries/:id"
              element={<IndustryDetail />}
            />

            {/* Backward-compatible singular URL */}

            <Route
              path="/industry/:id"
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
