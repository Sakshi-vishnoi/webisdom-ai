"use client";

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  ChevronRight,
  Database,
  FileSearch,
  Headphones,
  Layers3,
  MessageSquare,
  Network,
  Search,
  Sparkles,
  Users,
  Workflow,
  GraduationCap,
  BarChart3,
  ScanText,
  Bot,
} from "lucide-react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DemoRequestDialog } from "@/components/forms/DemoRequestDialog";
import { products } from "@/data/productsData";

const productConfig = [
  {
    id: "ai-document-intelligence",
    title: "AI Document Intelligence",
    category: "AI & Intelligence",
    icon: FileSearch,
    description:
      "Extract, understand and process complex business documents using intelligent AI-powered document workflows.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "ai-crm",
    title: "AI CRM",
    category: "Customer Experience",
    icon: Users,
    description:
      "Transform customer relationships with AI-powered insights, automation, lead intelligence and personalized engagement.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "ai-voice-agent",
    title: "AI Voice Agent",
    category: "Customer Experience",
    icon: Headphones,
    description:
      "Deploy intelligent voice agents that understand conversations, respond naturally and automate customer interactions.",
    image:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "ai-chat-platform",
    title: "AI Chat Platform",
    category: "Customer Experience",
    icon: MessageSquare,
    description:
      "Build intelligent conversational experiences for customers, employees and business operations.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "ai-knowledge-base",
    title: "AI Knowledge Base",
    category: "AI & Intelligence",
    icon: BrainCircuit,
    description:
      "Turn your organization's knowledge into an intelligent, searchable and conversational AI knowledge system.",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "ocr-platform",
    title: "OCR Platform",
    category: "AI & Intelligence",
    icon: ScanText,
    description:
      "Convert scanned documents and images into structured, usable data with intelligent OCR technology.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "workflow-automation-platform",
    title: "Workflow Automation Platform",
    category: "Automation & Operations",
    icon: Workflow,
    description:
      "Automate repetitive business processes and connect teams, systems and AI agents through intelligent workflows.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "hrms",
    title: "HRMS",
    category: "Automation & Operations",
    icon: Users,
    description:
      "Manage employees, attendance, payroll, recruitment and HR operations through one intelligent platform.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "erp",
    title: "ERP",
    category: "Automation & Operations",
    icon: Building2,
    description:
      "Connect finance, operations, inventory and business processes through a centralized enterprise platform.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "lms",
    title: "LMS",
    category: "Learning & Analytics",
    icon: GraduationCap,
    description:
      "Deliver personalized learning experiences, manage courses and track learner performance with AI.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "customer-support-platform",
    title: "Customer Support Platform",
    category: "Customer Experience",
    icon: Headphones,
    description:
      "Unify support conversations, automate resolutions and give support teams intelligent customer context.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "business-intelligence-dashboard",
    title: "Business Intelligence Dashboard",
    category: "Learning & Analytics",
    icon: BarChart3,
    description:
      "Turn complex business data into real-time dashboards, insights and decisions that drive growth.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "custom-ai-products",
    title: "Custom AI Products",
    category: "AI & Intelligence",
    icon: Bot,
    description:
      "Design and build custom AI products tailored to your organization's unique workflows and business objectives.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
];

const categories = [
  "All",
  "AI & Intelligence",
  "Customer Experience",
  "Automation & Operations",
  "Learning & Analytics",
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProducts = useMemo(() => {
    return productConfig.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const matchesSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const featuredProducts = productConfig.filter((product) => product.featured);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 overflow-x-hidden">
      <Header />

      <main>
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#020617] pt-32 pb-28">
          {/* Background glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/20 rounded-full blur-[140px]" />

            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />

            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />

            <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
          </div>

          <div className="container mx-auto px-4 relative z-10 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <Badge className="mb-7 rounded-full px-5 py-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 hover:bg-blue-500/10">
                <Sparkles className="w-4 h-4 mr-2" />
                Webisdom AI Product Ecosystem
              </Badge>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[0.95]">
                AI Products Built
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  For Real Business
                </span>
              </h1>

              <p className="max-w-2xl mx-auto mt-8 text-lg md:text-xl text-slate-300 leading-relaxed">
                From intelligent documents to enterprise automation, explore
                AI-powered products designed to simplify operations, improve
                customer experiences and accelerate growth.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                <Button
                  size="lg"
                  onClick={() => setIsModalOpen(true)}
                  className="rounded-full px-8 h-14 bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-600/20"
                >
                  Talk to an AI Expert
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-full px-8 h-14 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  <a href="#products">
                    Explore Products
                    <ChevronRight className="ml-1 w-5 h-5" />
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-20"
            >
              {[
                ["13+", "AI Products"],
                ["4", "Business Areas"],
                ["AI-First", "Architecture"],
                ["Custom", "Integrations"],
              ].map(([number, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5 text-center"
                >
                  <div className="text-xl font-bold text-white">{number}</div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* =====================================================
            FEATURED PRODUCTS
        ====================================================== */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                  Featured Solutions
                </span>

                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 tracking-tight">
                  Start with what matters most
                </h2>
              </div>

              <p className="max-w-md text-slate-500 leading-relaxed">
                Explore our most powerful AI solutions built to solve
                high-impact business challenges.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {featuredProducts.slice(0, 4).map((product, index) => {
                const Icon = product.icon;

                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Link to={`/products/${product.id}`}>
                      <Card className="group overflow-hidden rounded-[2rem] border border-slate-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-500">
                        <div className="grid md:grid-cols-2 min-h-[300px]">
                          <div className="relative overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />

                            <div className="absolute left-5 bottom-5 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          <CardContent className="p-8 flex flex-col justify-center">
                            <Badge className="w-fit mb-4 bg-blue-50 text-blue-700 hover:bg-blue-50 border-0">
                              {product.category}
                            </Badge>

                            <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {product.title}
                            </h3>

                            <p className="mt-4 text-slate-500 leading-relaxed">
                              {product.description}
                            </p>

                            <div className="mt-7 flex items-center text-blue-600 font-bold text-sm">
                              Explore Product
                              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </div>
                          </CardContent>
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            PRODUCT CATALOG
        ====================================================== */}
        <section
          id="products"
          className="py-24 bg-[#f8fafc] border-y border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                Complete Product Suite
              </span>

              <h2 className="text-4xl md:text-5xl font-bold mt-3 tracking-tight text-slate-900">
                One ecosystem. Endless possibilities.
              </h2>

              <p className="mt-5 text-lg text-slate-500">
                Discover AI products for customer experience, automation,
                intelligence, learning and enterprise operations.
              </p>
            </div>

            {/* Search */}
            <div className="max-w-xl mx-auto mt-12 relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search AI products..."
                className="w-full h-14 rounded-2xl bg-white border border-slate-200 pl-14 pr-5 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 transition-all"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-3 mt-8 mb-14">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === category
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Count */}
            <div className="flex items-center justify-between mb-7">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-900">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest">
                <Layers3 className="w-4 h-4" />
                AI Product Ecosystem
              </div>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product, index) => {
                const Icon = product.icon;

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Link to={`/products/${product.id}`}>
                      <Card className="group h-full overflow-hidden rounded-[1.75rem] bg-white border-slate-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-500">
                        {/* Image */}
                        <div className="relative h-56 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                          {/* Icon */}
                          <div className="absolute left-5 bottom-5 w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-white" />
                          </div>

                          <div className="absolute top-5 right-5">
                            <Badge className="bg-white/90 text-slate-800 hover:bg-white border-0">
                              AI Powered
                            </Badge>
                          </div>
                        </div>

                        <CardContent className="p-7">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                              {product.category}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {product.title}
                          </h3>

                          <p className="text-slate-500 text-sm leading-relaxed mt-3 line-clamp-3">
                            {product.description}
                          </p>

                          <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-500 group-hover:text-blue-600 transition-colors">
                              Explore Product
                            </span>

                            <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-blue-600 flex items-center justify-center transition-all">
                              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900">
                  No products found
                </h3>
                <p className="text-slate-500 mt-2">
                  Try another search or category.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* =====================================================
            SOLUTION FLOW
        ====================================================== */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                Connected Intelligence
              </span>

              <h2 className="text-4xl md:text-5xl font-bold mt-3">
                Products that work better together
              </h2>

              <p className="mt-5 text-slate-500 text-lg">
                Connect AI, automation, customer experience and business
                intelligence into one intelligent technology ecosystem.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute top-16 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    icon: BrainCircuit,
                    title: "Understand",
                    text: "AI understands your data, documents and knowledge.",
                  },
                  {
                    icon: MessageSquare,
                    title: "Engage",
                    text: "Intelligent agents interact with customers and teams.",
                  },
                  {
                    icon: Workflow,
                    title: "Automate",
                    text: "Workflows execute repetitive business processes.",
                  },
                  {
                    icon: BarChart3,
                    title: "Optimize",
                    text: "Analytics turn operations into actionable insights.",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative text-center"
                    >
                      <div className="relative z-10 mx-auto w-20 h-20 rounded-2xl bg-white border border-blue-100 shadow-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-blue-600" />
                      </div>

                      <h3 className="font-bold text-xl mt-6">{item.title}</h3>

                      <p className="text-sm text-slate-500 leading-relaxed mt-3">
                        {item.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            CTA
        ====================================================== */}
        <section className="py-24 bg-[#020617] relative overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[130px] rounded-full" />

          <div className="container mx-auto px-4 max-w-5xl relative z-10">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-10 md:p-20 text-center">
              <Badge className="bg-blue-500/10 text-blue-300 border border-blue-400/20 mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Build Your AI Advantage
              </Badge>

              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                Don't see exactly what
                <br />
                <span className="text-blue-400">you need?</span>
              </h2>

              <p className="max-w-2xl mx-auto mt-6 text-lg text-slate-400 leading-relaxed">
                Our team can combine these capabilities or build a completely
                custom AI product around your business requirements.
              </p>

              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="mt-10 h-14 px-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-2xl shadow-blue-600/20"
              >
                Build a Custom AI Product
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <DemoRequestDialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />

      <div className="bg-[#020617] text-white border-t border-slate-800">
        <Footer />
      </div>
    </div>
  );
};

export default Products;