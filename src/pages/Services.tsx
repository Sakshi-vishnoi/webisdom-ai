"use client";
import { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  Search,
  MapPin,
  CheckCircle,
  Brain,
  Eye,
  TrendingUp,
  Shield,
  Cpu,
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Clock,
  Share2,
  Zap,
  ArrowUpRight,
  Code2,
  BarChart3,
  Cloud,
  Workflow,
  Lightbulb,
  BrainCircuit
} from "lucide-react";
import { AuditRequestDialog } from "@/components/forms/AuditRequestDialog";
import { DemoRequestDialog } from "@/components/forms/DemoRequestDialog";
import ParticlesBackground from "@/components/visuals/ParticlesBackground";

const Services = () => {
  const [isAuditDialogOpen, setIsAuditDialogOpen] = useState(false);
  const [isDemoDialogOpen, setIsDemoDialogOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (selectedBlog) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (section) {
      setTimeout(() => scrollToSection(section), 100);
    }
  }, [selectedBlog, section]);

  const aiSolutions = [
    {
      title: "Neural Process Automation",
      desc: "Moving beyond RPA into self-learning workflows that adapt to data changes.",
      icon: Zap
    },
    {
      title: "Predictive Analytics",
      desc: "Identify market shifts and operational risks before they impact your bottom line.",
      icon: TrendingUp
    },
    {
      title: "Enterprise LLM Lab",
      desc: "Custom-trained language models hosted on your private, secure infrastructure.",
      icon: Brain
    }
  ];

  const blogs = [
    {
    id: 1,
    category: "Hospitality AI",
    categoryColor: "bg-blue-100 text-blue-900 border-blue-400",
    title: "Stay Easy: Scaling 24/7 Guest Relations with Agentic RAG",
    description: "Transforming guest services with AI-powered concierge automation using RAG architecture for 24/7 support.",
    date: "15 January 2026",
    readTime: "12 MIN",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000",
    toc: [
      { id: "objective", title: "Project Objective" },
      { id: "market-analysis", title: "Mumbai Market Analysis" },
      { id: "tech-stack", title: "The Technical Architecture" },
      { id: "rag-deep-dive", title: "RAG vs. Fine-Tuning" },
      { id: "automation", title: "Zero-Touch Workflows" },
      { id: "security", title: "Data Privacy & Security" },
      { id: "impact", title: "Neural Impact Results" },
      { id: "future", title: "Future Roadmap" }
    ],
    content: `
      <section id="objective" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">1. The Challenge: Fragmented Concierge Services</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          The hospitality industry in Mumbai faces a unique challenge: managing high guest volumes with a 24/7 demand for localized information. Traditional concierge models rely on human staff who, while hospitality-oriented, suffer from fatigue, language barriers, and information retrieval latency.
        </p>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          <strong>Stay Easy</strong> was designed to bridge the gap between "Instant Gratification" and "Accurate Information." When a guest asks about a late-night pharmacy or specific room amenities, they expect an answer in seconds, not after a 10-minute hold with the front desk.
        </p>
      </section>

      <section id="market-analysis" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">2. Mumbai Market Analysis</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          Through extensive research across boutique hotels in Bandra and South Mumbai, we identified that 65% of guest queries are repetitive. These "high-frequency, low-complexity" tasks drain staff resources. Stay Easy automates these interactions while flagging "high-complexity" tasks for human intervention.
        </p>
      </section>

      <section id="tech-stack" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">3. The Architecture: Custom RAG Implementation</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          We moved beyond simple chatbots by building a <strong>Retrieval-Augmented Generation (RAG)</strong> pipeline. This ensures the AI doesn't "hallucinate" (make things up). Instead, it acts as a librarian, searching through a verified collection of property documents before speaking.
        </p>

        <div class="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-sm mb-8 shadow-inner">
          <span class="text-slate-500">// Step 1: Query Embedding generation</span><br/>
          const queryVector = await embeddings.embedQuery(guestInput);<br/><br/>

          <span class="text-slate-500">// Step 2: Semantic search in Pinecone Vector DB</span><br/>
          const contextBlocks = await vectorStore.similaritySearch(queryVector, 3);<br/><br/>

          <span class="text-slate-500">// Step 3: Prompt Engineering with Context Injection</span><br/>
          const finalPrompt = \`Use this context: \${contextBlocks} to answer: \${guestInput}\`;<br/>
          const response = await llm.call(finalPrompt);
        </div>
      </section>



      <section id="rag-deep-dive" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">4. RAG vs. Fine-Tuning: Why We Chose RAG</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          Many developers mistakenly choose fine-tuning for custom data. However, for a hotel, information changes daily (menu prices, room availability, seasonal events). RAG allows us to update the <strong>Vector Database</strong> in seconds without retraining the entire model, making the system highly agile and cost-effective.
        </p>
      </section>

      <section id="automation" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">5. Zero-Touch Workflow Automation</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          Stay Easy isn't just a talker; it's a doer. By integrating <strong>FastAPI</strong> with hotel Property Management Systems (PMS) via webhooks, we enabled "Action-Oriented AI."
        </p>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          If a guest requests a "Late Checkout," the AI checks the current booking density in the database. If occupancy allows, it updates the checkout time in the PMS and sends a confirmation—all without a single human click.
        </p>
      </section>

      <section id="security" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">6. Data Privacy & Security</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          In an era of data breaches, Stay Easy prioritizes guest privacy. We implemented PII (Personally Identifiable Information) masking. Before guest data touches the LLM, names and contact details are tokenized, ensuring that sensitive data never leaves the local secure environment.
        </p>
      </section>

      <section id="impact" class="mb-12 border-l-4 border-red-700 pl-6 bg-slate-50 py-8">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">7. Neural Impact Results</h2>
        <p class="text-slate-600 mb-4 italic">Quantifying the success of the implementation:</p>
        <ul class="list-none text-slate-600 space-y-4">
          <li class="flex items-start gap-2">
            <span class="text-red-700 font-bold">90%</span>
            <span>Reduction in front-desk call volume during peak hours.</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-red-700 font-bold">15+</span>
            <span>Languages supported natively, including Marathi, Hindi, and Spanish.</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-red-700 font-bold">24/7</span>
            <span>Availability with zero downtime during the 6-month pilot phase.</span>
          </li>
        </ul>
      </section>

      <section id="future" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">8. The Future Roadmap</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          The next phase for Stay Easy involves <strong>Predictive Analytics</strong>. By analyzing past guest preferences, the AI will proactively offer personalized dining recommendations or spa packages before the guest even asks, shifting hospitality from reactive to proactive.
        </p>
      </section>
    `
},
  {
    id: 2,
    category: "Food Tech",
    title: "Fifty Shades of Gravy: Transforming Restaurant Operations",
    date: "02 February 2026",
    readTime: "10 MIN",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000",
    toc: [
      { id: "concept", title: "The Hospitality Challenge" },
      { id: "intent", title: "Natural Language Intent Detection" },
      { id: "architecture", title: "Serverless Backend Logic" },
      { id: "integration", title: "Google Sheets as a Database" },
      { id: "ux", title: "Conversational Frictionless UX" },
      { id: "results", title: "Operational Impact" }
    ],
    content: `
      <section id="concept" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">1. The Challenge: Managing Peak-Hour Chaos</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          For a fast-growing restaurant brand like <strong>Fifty Shades of Gravy</strong>, the primary bottleneck wasn't the food—it was the order-taking process. During peak dinner hours, phone lines were busy, and the staff was overwhelmed. The objective was to build an AI agent that could handle the entire order lifecycle: from menu exploration to checkout.
        </p>
      </section>

      <section id="intent" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">2. Advanced Intent Classification</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          We developed a neural intent engine capable of distinguishing between high-level inquiries. Most chatbots fail because they treat every message as a keyword search. Our engine utilizes <strong>NLP (Natural Language Processing)</strong> to categorize customer inputs into three distinct pipelines:
        </p>
        <ul class="list-none text-slate-600 space-y-3 mb-6">
          <li class="flex items-center gap-2 font-bold text-slate-900 uppercase text-xs">
            <span class="w-2 h-2 bg-red-700 rounded-full"></span> Informational: "Is the butter chicken spicy?"
          </li>
          <li class="flex items-center gap-2 font-bold text-slate-900 uppercase text-xs">
            <span class="w-2 h-2 bg-red-700 rounded-full"></span> Transactional: "Add two garlic naans to my cart."
          </li>
          <li class="flex items-center gap-2 font-bold text-slate-900 uppercase text-xs">
            <span class="w-2 h-2 bg-red-700 rounded-full"></span> Logical: "Change my pickup time to 8:30 PM."
          </li>
        </ul>
      </section>



      <section id="architecture" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">3. The Technical Architecture</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          To ensure lightning-fast response times, we deployed a lightweight <strong>Python-based FastAPI</strong> backend. This acts as the brain, processing the user's voice or text input and deciding whether to query the menu data or execute an order logic.
        </p>
        <div class="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-sm mb-8">
          // Intent Routing Logic<br/>
          if (detectedIntent === "ORDER_PLACEMENT") {<br/>
          &nbsp;&nbsp;await updateKitchenDisplay(orderData);<br/>
          &nbsp;&nbsp;return "Order confirmed. Your gravy is on the way!";<br/>
          }
        </div>
      </section>

      <section id="integration" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">4. The Google Sheets Database Solution</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          One of the core innovations for this project was the "Zero-Budget Database." Instead of charging the client for expensive SQL servers, we utilized <strong>Google Sheets as a real-time relational database</strong>.
        </p>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          Using <strong>Google Apps Script Webhooks</strong>, the AI instantly pushes every order into a central spreadsheet. This sheet is mounted on a tablet in the kitchen, serving as a live Order Management System (OMS) that the chefs can update in real-time.
        </p>
      </section>

      <section id="ux" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">5. Conversational Frictionless UX</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          We eliminated the "standard form" experience. The AI remembers context. If a user says, "Actually, make that three," the AI knows the user is talking about the last item added to the cart. This <strong>Contextual Awareness</strong> mimics a human waiter, making the experience feel premium rather than robotic.
        </p>
      </section>

      <section id="results" class="mb-12 border-l-4 border-red-700 pl-6 bg-slate-50 py-8">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">6. Operational Impact</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <span class="text-3xl font-black text-red-700 block">40%</span>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Increase in Order Capacity</span>
          </div>
          <div>
            <span class="text-3xl font-black text-red-700 block">Zero</span>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Human Errors in Data Entry</span>
          </div>
        </div>
        <p class="text-slate-600 mt-6 leading-relaxed">
          By automating the front-of-house interactions, <strong>Fifty Shades of Gravy</strong> was able to focus entirely on culinary quality while the AI handled the logistical heavy lifting.
        </p>
      </section>
    `
},
  {
    id: 3,
    category: "Enterprise AI",
    title: "Sri Sri Tech: The Future of Mumbai's AI Implementation",
    date: "08 March 2026",
    readTime: "15 MIN",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=2000",
    toc: [
      { id: "brand-vision", title: "Corporate Brand Vision" },
      { id: "visuals", title: "Immersive UI Engineering" },
      { id: "seo", title: "Technical SEO Infrastructure" },
      { id: "lead-gen", title: "AI-Driven Lead Capture" },
      { id: "scalability", title: "Multi-Product Architecture" },
      { id: "performance", title: "Core Web Vitals Analysis" }
    ],
    content: `
      <section id="brand-vision" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">1. The Corporate Vision</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          <strong>Sri Sri Tech</strong> was conceived as a high-authority hub for AI implementation in India. The challenge was to communicate complex technical offerings—like AI Hotel Managers and automated lead systems—to non-technical stakeholders through a clear, minimalist, and expert-consultant aesthetic.
        </p>
      </section>

      <section id="visuals" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">2. Immersive UI Engineering</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          We utilized <strong>Framer Motion</strong> and <strong>Tailwind CSS</strong> to build a "Neural Interface." The standout feature is the cursor-responsive robotic mesh that interacts with user movement, creating a sense of immediate technical intelligence.
        </p>
        <div class="bg-slate-900 text-slate-300 p-6 rounded-2xl font-mono text-sm mb-8">
          // Framer Motion Animation Logic<br/>
          const mouseX = useMotionValue(0);<br/>
          const rotateY = useTransform(mouseX, [0, windowWidth], [-15, 15]);<br/>
          &lt;motion.div style={{ rotateY }} /&gt;
        </div>
      </section>

      <section id="seo" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">3. Technical SEO Infrastructure</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          A website is only effective if it's discoverable. We implemented a rigorous technical SEO framework, moving beyond metadata into server-side optimization.
        </p>
        <ul class="list-disc list-inside text-slate-600 mb-6 space-y-2">
          <li><strong>Dynamic Sitemap Generation:</strong> Automated <code>sitemap.xml</code> updates reflecting new AI product listings.</li>
          <li><strong>Robots.txt Optimization:</strong> Precision crawling instructions to ensure Google prioritizes high-value conversion pages.</li>
          <li><strong>Semantic HTML5:</strong> Ensuring clear hierarchy for screen readers and search bots alike.</li>
        </ul>
      </section>



      <section id="lead-gen" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">4. Conversational Lead Capture</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          Instead of static contact forms that see high drop-off rates, Webisdom Tech features a <strong>Conversational Lead Agent</strong>. This AI qualifies leads in real-time by asking about their industry and automation needs before pushing their data to a Google Sheets CRM via <strong>Zapier webhooks</strong>.
        </p>
      </section>

      <section id="scalability" class="mb-12">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">5. Multi-Product Architecture</h2>
        <p class="text-[17px] text-slate-600 mb-6 leading-relaxed">
          The site was built using a <strong>Modular Component Architecture</strong>. This allows the Webisdom Tech team to launch new AI products—such as the "AI Restaurant Manager"—in minutes by simply updating the data configuration without writing new code.
        </p>
      </section>

      <section id="performance" class="mb-12 border-l-4 border-red-700 pl-6 bg-slate-50 py-8">
        <h2 class="text-xl font-black text-slate-900 mb-4 uppercase">6. Core Web Vitals Analysis</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div class="p-4 bg-white rounded-xl shadow-sm">
            <span class="text-2xl font-black text-red-700 block">0.8s</span>
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Largest Contentful Paint</span>
          </div>
          <div class="p-4 bg-white rounded-xl shadow-sm">
            <span class="text-2xl font-black text-red-700 block">100/100</span>
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Lighthouse SEO Score</span>
          </div>
          <div class="p-4 bg-white rounded-xl shadow-sm">
            <span class="text-2xl font-black text-red-700 block">Zero</span>
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Cumulative Layout Shift</span>
          </div>
        </div>
      </section>
    `
}
  ];

  const auditProcess = [
    { icon: Search, title: "Performance Benchmarking", description: "Evaluating AI systems against industry standards.", duration: "1-2 weeks" },
    { icon: Shield, title: "Bias Detection", description: "Advanced analysis to detect algorithmic bias and ensure ethics.", duration: "2-3 weeks" },
    { icon: MapPin, title: "Improvement Roadmap", description: "Strategic plan with technical implementation pathways.", duration: "1 week" },
  ];

  if (selectedBlog) {
    return (
      <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100">
        <Header />
        <main className="pt-32 pb-20 relative z-10">
          <div className="container mx-auto px-4 max-w-4xl">
            <Button variant="ghost" className="mb-8 text-slate-500 hover:text-blue-600" onClick={() => setSelectedBlog(null)}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
            </Button>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Badge className={`mb-4 px-4 py-1.5 text-sm font-bold uppercase tracking-wider shadow-lg border-2 backdrop-blur-md ${selectedBlog.categoryColor}`}>{selectedBlog.category}</Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-slate-900">{selectedBlog.title}</h1>
              <div className="flex items-center gap-6 text-slate-400 mb-10 pb-10 border-b border-slate-100">
                <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> {selectedBlog.readTime}</div>
                <div className="flex items-center gap-2"><Share2 className="h-4 w-4 cursor-pointer hover:text-blue-600" /> Share Analysis</div>
              </div>
              <img src={selectedBlog.image} className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-2xl" alt={selectedBlog.title} />
              <div className="prose prose-slate max-w-none text-xl text-slate-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: selectedBlog.content }} />
            </motion.div>
          </div>
        </main>
        <div className="bg-[#020617] text-white"><Footer /></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-blue-200 relative overflow-x-hidden">
      <Header />
      <main className="relative">

        {/* HERO SECTION */}
<section className="relative min-h-[760px] overflow-hidden bg-[#020617]">

  {/* Particle Background */}
  <div className="absolute inset-0">
    <ParticlesBackground />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(79,70,229,0.18),transparent_35%)]" />

    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.10),transparent_30%)]" />

    {/* Bottom Fade */}
    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f8fafc] to-transparent" />
  </div>


  {/* Main Content */}
  <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl items-center px-5 py-32 sm:px-8 lg:px-12">

    <div className="grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">


      {/* LEFT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-7"
        >
          <Badge
            variant="outline"
            className="border-indigo-400/30 bg-indigo-500/10 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-300 backdrop-blur-xl"
          >
            Webisdom AI Solutions
          </Badge>
        </motion.div>


        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl"
        >
          Building the future with

          <span className="mt-2 block bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Intelligent AI.
          </span>
        </motion.h1>


        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
        >
          Pioneering AI-driven business transformation with
          domain-specific solutions designed to solve real-world
          challenges and create measurable impact.
        </motion.p>


        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >

          <button className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:text-white hover:shadow-xl hover:shadow-indigo-500/20">
            Explore Our Solutions

            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>


          <button className="rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white">
            Discover Our Story
          </button>

        </motion.div>


        {/* Small Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/10 pt-7"
        >

          <div>
            <p className="text-xl font-semibold text-white">
              AI
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Powered
            </p>
          </div>


          <div className="h-8 w-px bg-white/10" />


          <div>
            <p className="text-xl font-semibold text-white">
              03
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Core Industries
            </p>
          </div>


          <div className="h-8 w-px bg-white/10" />


          <div>
            <p className="text-xl font-semibold text-white">
              Impact
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Driven
            </p>
          </div>

        </motion.div>

      </motion.div>


      {/* RIGHT AI VISUAL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative flex min-h-[500px] items-center justify-center"
      >

        {/* Glow */}
        <div className="absolute h-[360px] w-[360px] rounded-full bg-indigo-600/20 blur-[100px]" />

        <div className="relative flex h-[430px] w-[430px] items-center justify-center">


          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[390px] w-[390px] rounded-full border border-indigo-400/10"
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-indigo-400 shadow-[0_0_18px_rgba(129,140,248,0.9)]" />

            <span className="absolute bottom-[18%] right-0 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          </motion.div>


          {/* Middle Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[290px] w-[290px] rounded-full border border-cyan-400/10"
          >
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
          </motion.div>


          {/* Inner Ring */}
          <motion.div
            animate={{
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[190px] w-[190px] rounded-full border border-indigo-400/10 bg-indigo-500/[0.03]"
          />


          {/* AI Core */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 40px rgba(79,70,229,0.15)",
                "0 0 90px rgba(79,70,229,0.3)",
                "0 0 40px rgba(79,70,229,0.15)",
              ],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[36px] border border-white/10 bg-white/[0.07] backdrop-blur-2xl"
          >

            <div className="absolute inset-3 rounded-[28px] border border-white/5" />

            <div className="text-center">

              <span className="block text-5xl font-black tracking-[-0.08em] text-white">
                AI
              </span>

              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.3em] text-indigo-300">
                Intelligence
              </span>

            </div>

          </motion.div>


          {/* Floating Card - Top */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-10 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 shadow-2xl backdrop-blur-xl"
          >

            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Intelligence
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              Adaptive AI
            </p>

          </motion.div>


          {/* Floating Card - Left */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-[40%] rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 shadow-2xl backdrop-blur-xl"
          >

            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Solutions
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              Industry AI
            </p>

          </motion.div>


          {/* Floating Card - Bottom */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 right-10 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 shadow-2xl backdrop-blur-xl"
          >

            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Impact
            </p>

            <p className="mt-1 text-sm font-semibold text-white">
              Measurable
            </p>

          </motion.div>

        </div>

      </motion.div>

    </div>

  </div>

</section>

    {/* AI SOLUTIONS SECTION */}
<section
  id="ai-solutions"
  className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
>
  {/* Soft Background Effects */}
  <div className="pointer-events-none absolute inset-0">

    <div className="absolute left-[-180px] top-[-150px] h-[450px] w-[450px] rounded-full bg-indigo-50 blur-[120px]" />

    <div className="absolute bottom-[-180px] right-[-120px] h-[450px] w-[450px] rounded-full bg-cyan-50 blur-[120px]" />

    <div
      className="absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage:
          "linear-gradient(#64748b 1px, transparent 1px), linear-gradient(90deg, #64748b 1px, transparent 1px)",
        backgroundSize: "70px 70px",
      }}
    />

  </div>


  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
    >

      <div className="max-w-3xl">

        <div className="mb-5 flex items-center gap-3">

          <span className="h-px w-10 bg-cyan-500" />

          <span className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-600">
            AI Capabilities
          </span>

        </div>


        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">

          Intelligence built
          <br />

          <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            around your business.
          </span>

        </h2>

      </div>


      <p className="max-w-md text-sm leading-7 text-slate-500 sm:text-base">
        Explore our technology capabilities designed to help
        organizations automate, understand, build, and scale
        with intelligence.
      </p>

    </motion.div>


    {/* SERVICES MATRIX */}
    <div className="grid overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.06)] lg:grid-cols-[0.85fr_1.15fr]">


      {/* FEATURED SERVICE */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden border-b border-slate-200 bg-slate-50 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12"
      >

        {/* Decorative Glow */}
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-100 blur-[90px]" />

        <div className="relative z-10 flex h-full flex-col">


          {/* TOP */}
          <div className="mb-10 flex items-center justify-between">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-xl shadow-slate-200 transition-all duration-500 hover:bg-indigo-600">

              <BrainCircuit
                className="h-8 w-8"
                strokeWidth={1.5}
              />

            </div>


            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
              01 / 07
            </span>

          </div>


          {/* CONTENT */}
          <div className="flex-1">

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Core Capability
            </p>


            <h3 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Artificial Intelligence
            </h3>


            <p className="mt-5 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Build intelligent systems that understand data,
              automate decisions, and create new possibilities
              for your business.
            </p>


            {/* Tags */}
            <div className="mt-7 flex flex-wrap gap-2">

              {[
                "Generative AI",
                "Machine Learning",
                "AI Applications",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>


          {/* BUTTON */}
          <div className="mt-12">

            <RouterLink
              to="/services/artificial-intelligence"
              className="group inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-600"
            >

              Explore Artificial Intelligence

              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </RouterLink>

          </div>

        </div>

      </motion.div>


      {/* SERVICE LIST */}
      <div className="divide-y divide-slate-200">

        {[
          {
            number: "02",
            icon: Sparkles,
            title: "Customer Experience",
            description:
              "Intelligent experiences across every customer touchpoint.",
            to: "/services/customer-experience",
          },
          {
            number: "03",
            icon: Lightbulb,
            title: "AI Strategy Consulting",
            description:
              "A practical AI roadmap aligned with your business goals.",
            to: "/services/ai-strategy-consulting",
          },
          {
            number: "04",
            icon: Workflow,
            title: "Intelligent Automation",
            description:
              "Automate complex workflows and repetitive processes.",
            to: "/services/intelligent-automation",
          },
          {
            number: "05",
            icon: Cloud,
            title: "Cloud Infrastructure",
            description:
              "Secure and scalable infrastructure for modern workloads.",
            to: "/services/cloud-infrastructure",
          },
          {
            number: "06",
            icon: BarChart3,
            title: "Data Analytics",
            description:
              "Turn complex data into actionable business intelligence.",
            to: "/services/data-analytics",
          },
          {
            number: "07",
            icon: Code2,
            title: "Digital Engineering",
            description:
              "Build modern digital products engineered for scale.",
            to: "/services/digital-engineering",
          },
        ].map((service, index) => {

          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{
                opacity: 0,
                x: 25,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
              }}
            >

              <RouterLink
                to={service.to}
                className="group relative flex min-h-[112px] items-center gap-5 px-6 py-6 transition-all duration-300 hover:bg-slate-50 sm:px-8"
              >

                {/* NUMBER */}
                <span className="w-8 flex-shrink-0 text-xs font-bold tracking-wider text-slate-300 transition-colors duration-300 group-hover:text-cyan-500">
                  {service.number}
                </span>


                {/* ICON */}
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-all duration-300 group-hover:border-cyan-200 group-hover:bg-cyan-50 group-hover:text-cyan-600">

                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.6}
                  />

                </div>


                {/* CONTENT */}
                <div className="min-w-0 flex-1">

                  <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-900 transition-colors duration-300 group-hover:text-indigo-600 sm:text-lg">
                    {service.title}
                  </h3>

                  <p className="mt-1 hidden text-xs leading-5 text-slate-500 sm:block">
                    {service.description}
                  </p>

                </div>


                {/* ARROW */}
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-cyan-200 group-hover:bg-cyan-50 group-hover:text-cyan-600">

                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />

                </div>


                {/* HOVER LINE */}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

              </RouterLink>

            </motion.div>
          );
        })}

      </div>

    </div>


    {/* BOTTOM CTA */}
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
        delay: 0.2,
      }}
      className="mt-6 flex flex-col gap-5 rounded-[24px] border border-slate-200 bg-slate-50 p-6 sm:p-7 md:flex-row md:items-center md:justify-between"
    >

      <div>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          One partner. Multiple capabilities.
        </p>

        <p className="mt-2 text-base font-medium text-slate-700">
          Let's find the right intelligence for your next challenge.
        </p>

      </div>


      <RouterLink
        to="/contact"
        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-indigo-600"
      >

        Talk to Our Experts

        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />

      </RouterLink>

    </motion.div>

  </div>

</section>

        {/* AI AUDIT SECTION */}
        <section className="py-24 relative z-10" id="ai-audit">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Card className="bg-white border-slate-200 rounded-[3rem] shadow-2xl overflow-hidden border-2">
                <CardHeader className="text-center pb-0 pt-16">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <Shield className="h-12 w-12 text-blue-600" />
                    <CardTitle className="text-5xl font-black text-slate-900 tracking-tight">AI Audit as a Service</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-10 md:p-20 space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-8">
                      <h4 className="font-bold text-2xl text-slate-900">The Audit Package</h4>
                      <ul className="space-y-5">
                        {["Performance benchmarking", "Advanced bias detection", "Ethical AI compliance", "ROI projections"].map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-4 text-slate-600">
                            <CheckCircle className="text-blue-600 h-6 w-6 shrink-0 mt-1" />
                            <span className="text-lg font-medium">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-8">
                      <h4 className="font-bold text-2xl text-slate-900">Process Timeline</h4>
                      <div className="space-y-8">
                        {auditProcess.map((step, index) => (
                          <div key={index} className="flex items-start space-x-5">
                            <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-bold flex-shrink-0 text-xl">{index + 1}</div>
                            <div>
                              <h5 className="font-bold text-slate-900 text-lg">{step.title} <span className="text-blue-600 ml-2">({step.duration})</span></h5>
                              <p className="text-slate-500 mt-1">{step.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-center pt-12 border-t border-slate-100">
                    <Button size="lg" className="rounded-full px-16 h-18 bg-slate-900 text-white font-bold hover:bg-blue-600 transition-all shadow-xl" onClick={() => setIsAuditDialogOpen(true)}>
                      Initialize System Audit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CASE STUDIES & BLOG SECTION */}
        <section className="py-24 relative z-10" id="case-studies">
          <div className="container mx-auto px-4" id="blog">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black tracking-tight mb-4 text-slate-900 uppercase">Neural <span className="text-blue-600">Insights</span></h2>
              <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white border border-slate-200 rounded-[2rem] shadow-lg hover:shadow-2xl hover:border-blue-400 transition-all duration-500 overflow-hidden group cursor-pointer" onClick={() => setSelectedBlog(blog)}>
                  <div className="h-64 overflow-hidden relative">
                    <img src={blog.image} className="h-full w-full object-cover group-hover:scale-110 transition-all duration-700" alt={blog.title} />
                    <Badge className={`absolute top-6 left-6 px-4 py-1.5 text-xs font-black uppercase tracking-widest border-2 shadow-2xl z-20 ${blog.categoryColor}`}>
                      {blog.category}
                    </Badge>
                  </div>
                  <div className="p-10 space-y-5">
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">{blog.title}</h3>
                    <p className="text-slate-500 text-base line-clamp-3 leading-relaxed">{blog.description}</p>
                    <div className="pt-6 border-t border-slate-100 flex items-center text-blue-600 text-sm font-bold uppercase tracking-widest gap-2">Full Analysis <ChevronRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LAB CAPABILITIES SECTION */}
        <section className="py-32 relative z-10 bg-slate-50" id="ai-lab-solutions">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-5xl font-black mb-20 text-slate-900 uppercase">Lab <span className="text-blue-600">Capabilities</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[{ icon: Brain, title: "Custom Models" }, { icon: Cpu, title: "Edge Deployment" }, { icon: Eye, title: "Vision Systems" }, { icon: TrendingUp, title: "Strategy Consulting" }].map((s, i) => (
                  <Card key={i} className="bg-white border border-slate-200 p-12 rounded-[2rem] hover:border-blue-500 transition-all shadow-md">
                    <s.icon className="h-14 w-14 text-blue-600 mx-auto mb-8" />
                    <h3 className="font-black text-slate-900 text-xl uppercase tracking-tighter">{s.title}</h3>
                  </Card>
                ))}
              </div>
            </div>
        </section>
      </main>

      <div className="bg-[#020617] text-white"><Footer /></div>
      <AuditRequestDialog open={isAuditDialogOpen} onOpenChange={setIsAuditDialogOpen} />
      <DemoRequestDialog open={isDemoDialogOpen} onOpenChange={setIsDemoDialogOpen} />
    </div>
  );
};

export default Services;