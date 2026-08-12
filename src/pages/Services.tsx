"use client";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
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
  Link,
  ArrowUpRight,
  Code2,
  BarChart3,
  Cloud,
  Workflow,
  Lightbulb,
  BrainCircuit,
  Target,
  Users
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
    title: "Stay Easy: Scaling 24/7 Guest Relations with Agentic RAG",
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
  className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
>
  {/* Background decoration */}
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-indigo-50 blur-3xl" />

    <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-cyan-50 blur-3xl" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* SECTION HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-10 bg-cyan-500" />

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
          AI Capabilities
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-end">

        <div>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">
            Intelligence built
            <br />

            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              around your business.
            </span>
          </h2>
        </div>

        <p className="max-w-xl text-base leading-7 text-slate-500 lg:ml-auto">
          Explore our AI capabilities designed to help organizations
          automate, understand, build, and scale with intelligent
          technology.
        </p>

      </div>
    </motion.div>


    {/* MAIN SERVICES CONTAINER */}
    <div className="grid overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.07)] lg:grid-cols-[0.9fr_1.1fr]">


      {/* FEATURED SERVICE */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden border-b border-slate-200 bg-slate-50 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12"
      >

        {/* Decorative circles */}
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-100 blur-3xl" />

        <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-cyan-100 blur-3xl" />


        <div className="relative z-10 flex h-full flex-col">

          {/* Icon + Number */}
          <div className="mb-10 flex items-center justify-between">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-xl shadow-slate-200">
              <Target className="h-8 w-8" />
            </div>

            <span className="text-xs font-bold tracking-[0.2em] text-slate-300">
              01 / 07
            </span>

          </div>


          {/* Content */}
          <div className="flex-1">

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
              Core Capability
            </p>

            <h3 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Artificial Intelligence
            </h3>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
              Build intelligent systems that understand data,
              automate decisions, and create new possibilities
              for your business.
            </p>


            {/* Tags */}
            <div className="mt-7 flex flex-wrap gap-2">

              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Generative AI
              </span>

              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Machine Learning
              </span>

              <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                AI Applications
              </span>

            </div>

          </div>


          {/* BUTTON */}
          <div className="mt-10">

            <a
              href="/artificial-intelligence/"
              className="group inline-flex items-center gap-3 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-100"
            >
              Explore Artificial Intelligence

              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

          </div>

        </div>

      </motion.div>


      {/* OTHER SERVICES */}
      <div className="divide-y divide-slate-200">

        {[
          {
            number: "02",
            title: "Customer Experience",
            description:
              "Create intelligent and personalized customer journeys.",
            href: "/customer-experience/",
            icon: Eye,
          },

          {
            number: "03",
            title: "AI Strategy Consulting",
            description:
              "Build a practical AI roadmap aligned with your business.",
            href: "/ai-strategy-consulting/",
            icon: Target,
          },

          {
            number: "04",
            title: "Intelligent Automation",
            description:
              "Automate workflows and improve operational efficiency.",
            href: "/intelligent-automation/",
            icon: Users,
          },

          {
            number: "05",
            title: "Cloud Infrastructure",
            description:
              "Build secure and scalable cloud environments.",
            href: "/cloud-infrastructure/",
            icon: Target,
          },

          {
            number: "06",
            title: "Data Analytics",
            description:
              "Transform complex data into actionable intelligence.",
            href: "/data-analytics/",
            icon: Eye,
          },

          {
            number: "07",
            title: "Digital Engineering",
            description:
              "Engineer modern digital products built for scale.",
            href: "/digital-engineering/",
            icon: Users,
          },

        ].map((service, index) => {

          const Icon = service.icon;

          return (
            <motion.a
              key={service.title}
              href={service.href}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
              }}
              className="group relative flex min-h-[110px] items-center gap-4 px-6 py-5 transition-all duration-300 hover:bg-slate-50 sm:px-8"
            >

              {/* Number */}
              <span className="w-7 shrink-0 text-xs font-bold tracking-wider text-slate-300 transition-colors duration-300 group-hover:text-cyan-500">
                {service.number}
              </span>


              {/* Icon */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-all duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                <Icon className="h-5 w-5" />
              </div>


              {/* Text */}
              <div className="min-w-0 flex-1">

                <h3 className="text-base font-semibold tracking-[-0.02em] text-slate-900 transition-colors duration-300 group-hover:text-indigo-600 sm:text-lg">
                  {service.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                  {service.description}
                </p>

              </div>


              {/* Arrow */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-cyan-200 group-hover:bg-cyan-50 group-hover:text-cyan-600">

                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

              </div>


              {/* Hover line */}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

            </motion.a>
          );
        })}

      </div>

    </div>


    {/* BOTTOM CTA */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-6 flex flex-col gap-5 rounded-[24px] border border-slate-200 bg-slate-50 p-6 sm:p-7 md:flex-row md:items-center md:justify-between"
    >

      <div>

        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          One partner. Multiple capabilities.
        </p>

        <p className="mt-2 text-base font-medium text-slate-700">
          Let's find the right AI solution for your next challenge.
        </p>

      </div>


      <a
        href="/contact"
        className="group inline-flex w-fit items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-indigo-600"
      >

        Talk to Our Experts

        <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

      </a>

    </motion.div>

  </div>
</section>

{/* AI AUDIT AS A SERVICE */}
<section
  id="ai-audit"
  className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28"
>
  <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
    >
      <div>

        <div className="mb-4 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-cyan-500" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            AI Audit as a Service
          </span>
        </div>

        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">
          Is your business
          <span className="text-slate-400"> AI-ready?</span>
        </h2>

      </div>

      <p className="max-w-md text-sm leading-7 text-slate-500">
        Understand your AI readiness, uncover hidden gaps, and
        discover where intelligent technology can create the
        biggest impact.
      </p>

    </motion.div>


    {/* MAIN AUDIT CARD */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-[30px] bg-slate-950 p-6 shadow-[0_25px_80px_rgba(15,23,42,0.12)] sm:p-8 lg:p-12"
    >

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />


      <div className="relative z-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">


        {/* LEFT — SCORE */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            AI Readiness Check
          </p>


          {/* Score */}
          <div className="relative my-8 flex h-48 w-48 items-center justify-center">

            {/* Rings */}
            <div className="absolute inset-0 rounded-full border border-white/10" />

            <div className="absolute inset-3 rounded-full border border-cyan-400/20" />

            <div className="absolute inset-6 rounded-full border border-indigo-400/20" />


            <div className="relative">

              <div className="text-6xl font-bold tracking-[-0.07em] text-white">
                AI
              </div>

              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Readiness
              </div>

            </div>

          </div>


          <h3 className="text-2xl font-semibold tracking-tight text-white">
            Find out where you stand.
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            A focused assessment of your people, processes,
            technology, data, and AI opportunities.
          </p>


          <a
            href="/contact"
            className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400"
          >
            Start Your AI Audit

            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

        </div>


        {/* RIGHT — AUDIT AREAS */}
        <div className="grid gap-3 sm:grid-cols-2">

          {[
            {
              number: "01",
              title: "AI Readiness",
              text: "Measure your current AI maturity.",
            },
            {
              number: "02",
              title: "Data & Security",
              text: "Identify risks, gaps, and data issues.",
            },
            {
              number: "03",
              title: "Technology",
              text: "Evaluate your existing technology stack.",
            },
            {
              number: "04",
              title: "AI Opportunities",
              text: "Find high-value use cases for AI.",
            },
          ].map((item, index) => (

            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.07]"
            >

              <div className="mb-7 flex items-center justify-between">

                <span className="text-xs font-bold text-cyan-400">
                  {item.number}
                </span>

                <ChevronRight className="h-4 w-4 text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-400" />

              </div>


              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {item.text}
              </p>


              {/* Mini progress */}
              <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/10">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-700 group-hover:w-full"
                  style={{
                    width: `${40 + index * 12}%`,
                  }}
                />

              </div>

            </motion.div>

          ))}

        </div>

      </div>


      {/* BOTTOM */}
      <div className="relative z-10 mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">

          <span>Readiness Assessment</span>

          <span className="text-slate-700">•</span>

          <span>Gap Analysis</span>

          <span className="text-slate-700">•</span>

          <span>Opportunity Mapping</span>

          <span className="text-slate-700">•</span>

          <span>AI Roadmap</span>

        </div>


        <a
          href="/contact"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-cyan-400"
        >
          Get Your AI Roadmap

          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>

      </div>

    </motion.div>

  </div>
</section>


{/* STATS / OUR IMPACT SECTION */}
<section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24 lg:py-28">

  {/* Background Glow */}
  <div className="pointer-events-none absolute inset-0">

    <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-indigo-600/10 blur-[120px]" />

    <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[120px]" />

  </div>


  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* Header */}
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
      }}
      className="mb-14 max-w-3xl"
    >

      <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
        Our Impact
      </p>


      <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
        Numbers that speak
        <span className="block text-white/35">
          for themselves.
        </span>
      </h2>


      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400">
        Our work is measured by the experiences we create,
        the businesses we help grow, and the long-term
        relationships we build with our clients.
      </p>

    </motion.div>


    {/* Stats */}
    <div className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">

      {[
        {
          value: "98%",
          label: "Client Satisfaction",
          description:
            "Businesses trust us to deliver reliable digital experiences.",
        },
        {
          value: "4.9/5",
          label: "Average Rating",
          description:
            "Consistently rated highly for quality, communication, and support.",
        },
        {
          value: "250+",
          label: "Projects Delivered",
          description:
            "From startups to established brands, we've built it all.",
        },
        {
          value: "12+",
          label: "Years of Experience",
          description:
            "A decade of experience creating impactful digital solutions.",
        },
      ].map((stat, index) => (

        <motion.div
          key={stat.label}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.55,
            delay: index * 0.1,
          }}
          className={`
            group relative py-10 lg:py-12
            border-b border-white/10
            sm:px-6
            lg:border-b-0
            lg:border-r lg:border-white/10
            lg:px-8
            ${index === 3 ? "lg:border-r-0" : ""}
          `}
        >

          {/* Number */}
          <div className="mb-6">

            <span className="bg-gradient-to-r from-white via-white to-cyan-300 bg-clip-text text-5xl font-bold tracking-[-0.05em] text-transparent transition-all duration-500 group-hover:from-cyan-300 group-hover:to-indigo-400 sm:text-6xl lg:text-5xl xl:text-6xl">
              {stat.value}
            </span>

          </div>


          {/* Label */}
          <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-white">
            {stat.label}
          </h3>


          {/* Description */}
          <p className="max-w-xs text-sm leading-6 text-slate-500 transition-colors duration-300 group-hover:text-slate-400">
            {stat.description}
          </p>


          {/* Bottom Indicator */}
          <div className="mt-8 flex items-center gap-2">

            <div className="h-px w-8 bg-white/25 transition-all duration-500 group-hover:w-16 group-hover:bg-cyan-400" />

            <div className="h-1 w-1 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-cyan-400" />

          </div>

        </motion.div>

      ))}

    </div>


    {/* Small Bottom Statement */}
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
      className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
    >

      <p className="text-sm text-slate-500">
        Building technology that creates measurable impact.
      </p>


      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">

        <span className="h-2 w-2 rounded-full bg-cyan-400" />

        Trusted. Experienced. Impact-driven.

      </div>

    </motion.div>

  </div>

</section>
     {/* NEURAL INSIGHTS */}
<section
  id="case-studies"
  className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
>
<div className="container mx-auto px-[7rem]">
    {/* HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Neural Insights
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Intelligence that
            <span className="block text-blue-600">
              moves business forward.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500">
            Explore the latest ideas, technologies, strategies and
            innovations shaping the future of intelligent business.
          </p>
        </div>

        <button
          onClick={() => {
            const element = document.getElementById("blog");
            element?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
        >
          Explore All Insights

          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

      </div>
    </motion.div>


    {/* BLOG GRID */}
    <div
      id="blog"
      className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
    >

      {blogs.map((blog, index) => (

        <motion.div
          key={blog.id}
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.55,
            delay: index * 0.1,
          }}
          onClick={() => setSelectedBlog(blog)}
          className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-100/50"
        >

          {/* IMAGE */}
          <div className="relative h-64 overflow-hidden bg-slate-100">

            <img
              src={blog.image}
              alt={blog.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-50" />


            {/* CATEGORY */}
            <div className="absolute left-5 top-5 z-10">
              <Badge
                className={`border-0 px-4 py-2 text-[10px] font-black uppercase tracking-widest shadow-lg ${
                  blog.category === "AI Strategy"
                    ? "bg-indigo-600 text-white"
                    : blog.category === "Food Tech"
                    ? "bg-orange-500 text-white"
                    : "bg-blue-600 text-white"
                }`}
              >
                {blog.category}
              </Badge>
            </div>


            {/* NUMBER */}
            <div className="absolute bottom-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xs font-bold text-white backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </div>

          </div>


          {/* CONTENT */}
          <div className="p-7">

            {/* META */}
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">

              <span>
                {blog.date}
              </span>

              <span className="h-1 w-1 rounded-full bg-slate-300" />

              <span>
                {blog.readTime}
              </span>

            </div>


            {/* TITLE */}
            <h3 className="line-clamp-2 text-xl font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-2xl">
              {blog.title}
            </h3>


            {/* READ MORE */}
            <div className="mt-7 flex items-center justify-between">

              <span className="text-sm font-bold text-slate-500 transition-colors duration-300 group-hover:text-blue-600">
                Read Insight
              </span>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">

                <ChevronRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />

              </span>

            </div>

          </div>

        </motion.div>

      ))}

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
      }}
      className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-6 sm:flex-row"
    >

      <div>
        <p className="text-sm font-bold text-slate-900">
          Stay ahead of what's next.
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Discover more insights from our AI and technology experts.
        </p>
      </div>


      <button
        onClick={() => {
          const element = document.getElementById("blog");
          element?.scrollIntoView({ behavior: "smooth" });
        }}
        className="group flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-600"
      >
        View All Articles

        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

    </motion.div>

  </div>
</section>


        {/* LAB CAPABILITIES SECTION */}
<section
  id="lab-capabilities"
 className="relative overflow-hidden bg-white pt-2 pb-12 sm:pt-4 sm:pb-14 lg:pt-6 lg:pb-14"
>
  {/* Soft background accents */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-blue-50 blur-[100px]" />
    <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-cyan-50 blur-[100px]" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

    {/* HEADER */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-3xl">

        <div className="mb-3 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-cyan-500" />

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Lab Capabilities
          </span>
        </div>

        <h2 className="text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-6xl">
          Built to explore.
          <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Engineered to scale.
          </span>
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Our AI lab combines experimentation, engineering and
          domain expertise to turn emerging technologies into
          practical business solutions.
        </p>

      </div>

      {/* Small status */}
      <div className="flex w-fit items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>

        <span className="text-xs font-semibold text-slate-600">
          Innovation Lab Active
        </span>
      </div>
    </motion.div>


    {/* CAPABILITIES */}
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

      {[
        {
          number: "01",
          title: "AI & Machine Learning",
          description:
            "Build intelligent systems that learn, adapt and continuously improve.",
          icon: BrainCircuit,
          accent: "blue",
        },
        {
          number: "02",
          title: "Generative AI",
          description:
            "Design powerful AI experiences using modern foundation models and LLMs.",
          icon: Sparkles,
          accent: "violet",
        },
        {
          number: "03",
          title: "Intelligent Automation",
          description:
            "Automate complex workflows and eliminate repetitive operational tasks.",
          icon: Workflow,
          accent: "cyan",
        },
        {
          number: "04",
          title: "Data & Analytics",
          description:
            "Transform complex data into insights that support smarter decisions.",
          icon: BarChart3,
          accent: "emerald",
        },
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50"
          >

            {/* Top line */}
            <div
              className={`absolute left-0 top-0 h-1 w-0 transition-all duration-500 group-hover:w-full ${
                item.accent === "blue"
                  ? "bg-blue-500"
                  : item.accent === "violet"
                  ? "bg-violet-500"
                  : item.accent === "cyan"
                  ? "bg-cyan-500"
                  : "bg-emerald-500"
              }`}
            />

            {/* Header */}
            <div className="flex items-center justify-between">

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  item.accent === "blue"
                    ? "bg-blue-50 text-blue-600"
                    : item.accent === "violet"
                    ? "bg-violet-50 text-violet-600"
                    : item.accent === "cyan"
                    ? "bg-cyan-50 text-cyan-600"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <span className="text-xs font-bold text-slate-300 transition-colors group-hover:text-slate-500">
                {item.number}
              </span>

            </div>


            {/* Content */}
            <div className="mt-7">

              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {item.description}
              </p>

            </div>


            {/* Arrow */}
            <div className="mt-6 flex items-center justify-between">

              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Explore capability
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>

            </div>

          </motion.div>
        );
      })}

    </div>


    {/* BOTTOM STRIP */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-4 grid gap-4 md:grid-cols-3"
    >

      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Research
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-800">
          Experiment with emerging technologies
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Prototype
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-800">
          Validate ideas through rapid innovation
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Scale
        </p>

        <p className="mt-1 text-sm font-semibold text-slate-800">
          Move successful solutions into production
        </p>
      </div>

    </motion.div>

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