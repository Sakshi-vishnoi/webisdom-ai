"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ParticlesBackground from "@/components/visuals/ParticlesBackground";
import { Calendar, ChevronRight, ArrowRight, Clock, Trophy, Sparkles, Briefcase } from "lucide-react";

// Importing your new Case Studies data
import { caseStudies } from "@/data/caseStudiesData";

const CaseStudies = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState("");

  const isDetailView = Boolean(id);
  
  const selectedCase = useMemo(() => {
    if (!id) return null;
    return caseStudies.find((c) => String(c.id) === String(id));
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!isDetailView || !selectedCase) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: "-20% 0% -60% 0%", threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    }, 300);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [isDetailView, selectedCase]);

  // --- RENDER 1: THE GRID (All Case Studies) ---
  if (!isDetailView) {
    return (
      <div className="min-h-screen bg-[#f1f5f9] flex flex-col relative overflow-x-hidden">
        <Header />
        <section className="relative pt-48 pb-32 text-center overflow-hidden bg-[#020617]">
          <div className="absolute inset-0 z-0">
             <motion.div 
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.4 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-center bg-cover"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000')` }}
             />
             <div className="absolute inset-0 pointer-events-none opacity-50">
                <ParticlesBackground />
             </div>
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,6,23,0.2)_0%,rgba(2,6,23,0.8)_100%)]" />
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#f1f5f9]" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-flex items-center gap-2 mb-6 border border-red-500/30 text-red-500 uppercase tracking-[0.3em] text-[10px] font-black py-2 px-6 bg-red-500/10 backdrop-blur-md rounded-full">
                <Sparkles size={12} /> Success Stories
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-tight drop-shadow-2xl">
                Neural <span className="text-transparent" style={{ WebkitTextStroke: '1.5px white' }}>Impact</span>
              </h1>
            </motion.div>
          </div>
        </section>

        <main className="flex-grow py-20 container mx-auto px-4 max-w-7xl relative z-10 -mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <motion.div 
                key={study.id} 
                whileHover={{ y: -5 }}
                onClick={() => navigate(`/case-studies/${study.id}`)} 
                className="group cursor-pointer bg-white flex flex-col h-full border-2 border-slate-100 p-5 rounded-[2rem] hover:shadow-2xl hover:border-red-700/20 transition-all duration-500"
              >
                <div className="relative overflow-hidden mb-6 aspect-video bg-slate-100 rounded-[1.5rem]">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trophy size={16} className="text-red-700" />
                  </div>
                </div>
                <h2 className="text-xl font-black text-slate-900 uppercase leading-tight mb-4 group-hover:text-red-700">
                  {study.title}
                </h2>
                <div className="mt-auto pt-5 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-red-700 tracking-widest">{study.category}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
        <div className="bg-[#020617]">
            <Footer />
        </div>
      </div>
    );
  }

  // --- RENDER 2: THE CASE STUDY DETAIL ---
  if (!selectedCase) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center py-20">
          <h2 className="text-2xl font-black uppercase">Study Not Found</h2>
          <button onClick={() => navigate('/case-studies')} className="mt-4 bg-red-700 text-white px-6 py-2 font-bold uppercase text-xs">Return to Case Studies</button>
        </div>
        <div className="bg-[#020617]">
            <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col relative">
      <Header />
      
      <div className="pt-28 pb-4 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-7xl flex items-center text-[9px] font-black text-slate-400 uppercase tracking-widest">
          <span className="hover:text-red-700 cursor-pointer" onClick={() => navigate("/case-studies")}>Impact</span>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-slate-900 truncate">{selectedCase.title}</span>
        </div>
      </div>

      <main className="flex-grow py-12 lg:py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* LEFT: Analysis roadmap */}
            <aside className="lg:w-1/4 hidden lg:block sticky top-32 self-start">
              <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-[0.15em] mb-6 pb-3 border-b-2 border-red-700 inline-block">Analysis Roadmap</h3>
              <nav className="flex flex-col space-y-1">
                {selectedCase.toc.map(item => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`} 
                    className={`block py-3 px-4 text-[11px] font-black uppercase transition-all border-l-2 ${
                      activeId === item.id 
                        ? "text-red-700 bg-red-50 border-red-700 shadow-sm" 
                        : "text-slate-400 border-slate-100 hover:text-slate-900 hover:border-slate-300"
                    }`}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </aside>

            {/* MIDDLE: Content */}
            <article className="lg:w-1/2 overflow-visible">
              <header className="mb-10">
                <span className="text-red-700 text-[10px] font-black uppercase tracking-widest mb-4 block">{selectedCase.category}</span>
                <h1 className="text-3xl lg:text-5xl font-black text-slate-900 uppercase leading-none tracking-tighter mb-6">
                  {selectedCase.title}
                </h1>
                <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {selectedCase.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {selectedCase.readTime || '15 MIN'} READ</span>
                </div>
              </header>

              <img src={selectedCase.image} className="w-full aspect-video object-cover mb-12 shadow-xl rounded-[2rem]" alt="Hero" />

              <div 
                className="prose prose-slate max-w-none 
                  prose-h2:text-xl prose-h2:font-black prose-h2:uppercase prose-h2:text-slate-900 prose-h2:mt-12 prose-h2:mb-4 prose-h2:scroll-mt-40
                  prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-6 prose-p:text-base
                  prose-strong:text-slate-900" 
                dangerouslySetInnerHTML={{ __html: selectedCase.content }} 
              />
            </article>

            {/* RIGHT: Recent Case Studies */}
            <aside className="lg:w-1/4 sticky top-32 self-start hidden lg:block">
              <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-[0.15em] mb-8 flex items-center gap-2">
                <Briefcase size={16} className="text-red-700" /> Neural impact
              </h3>
              <div className="space-y-8">
                {caseStudies
                  .filter((c) => String(c.id) !== String(id))
                  .slice(0, 4)
                  .map((study) => (
                    <div 
                      key={study.id} 
                      onClick={() => navigate(`/case-studies/${study.id}`)}
                      className="group cursor-pointer border-b border-slate-100 pb-6 last:border-0"
                    >
                      <span className="text-[9px] font-black text-red-700 uppercase tracking-widest block mb-2">{study.category}</span>
                      <h4 className="text-sm font-black text-slate-900 uppercase leading-tight group-hover:text-red-700 transition-colors">
                        {study.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-3 text-[9px] font-bold text-slate-400 uppercase">
                        <span className="flex items-center gap-1"><Calendar size={10} /> {study.date}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </aside>

          </div>
        </div>
      </main>

      <div className="bg-[#020617]">
          <Footer />
      </div>
    </div>
  );
};

export default CaseStudies;