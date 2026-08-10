"use client";
import React from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Eye, Users, ChevronRight } from "lucide-react";
import ParticlesBackground from "@/components/visuals/ParticlesBackground";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "Building domain-specific AI solutions that deliver measurable impact across Hospitality, Fintech, and Healthcare industries."
    },
    {
      icon: Eye,
      title: "Vision", 
      description: "To be the trusted AI partner for enterprises, transforming industries through intelligent, scalable, and future-ready solutions."
    },
    {
      icon: Users,
      title: "Values",
      description: "Innovation, integrity, and impact drive everything we do. We believe in creating AI that serves humanity and enhances business outcomes."
    }
  ];

  const teamMembers = [
    {
      name: "Amardeep Bajpai",
      role: "FOUNDER, IIM-A ALUMNUS",
      image: "/lovable-uploads/aa6bc937-0bd0-4524-a16f-7dc9e29851c4.png",
      description: "Mr. Amardeep Bajpai did his management education from the prestigious Indian Institute of Management, Ahmedabad."
    },
    {
      name: "Gourav Singh",
      role: "Sr. Vice President, BD & Client Servicing",
      image: "/lovable-uploads/2ca69ba8-ceb5-425d-92d5-52e9066faf81.png",
      description: "Accomplishes project objectives by planning and evaluating project activities."
    },
    {
      name: "Atharv Kumar",
      role: "AI LEAD, IIT MANDI ALUMNUS",
      image: "/lovable-uploads/506b0336-44ee-4e68-8cea-73e6a5f369ca.png",
      description: "As the AI Lead at Webisdom AI Solutions, driving innovation across Hospitality, Fintech, and Healthcare."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-800 flex flex-col selection:bg-indigo-200 overflow-x-hidden">
      <Header />
      
      <main className="flex-grow relative">
        {/* HERO SECTION WITH PARTICLES */}
        <section className="relative pt-48 pb-44 text-center overflow-hidden min-h-[70vh] flex items-center bg-[#020617]">
          {/* Visual Layers */}
          <div className="absolute inset-0 z-0">
             <ParticlesBackground />
             <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/50 via-transparent to-[#f1f5f9]" />
          </div>

          <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="mb-8 border-indigo-400/40 text-indigo-300 uppercase tracking-widest py-2 px-8 bg-indigo-500/10 backdrop-blur-xl">
                Our Identity
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter text-white">
                About <span className="text-indigo-500">Webisdom AI</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Pioneering the future of AI-driven business transformation, one industry at a time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="py-24 relative z-10 -mt-24 container mx-auto px-4">
          <div className="bg-white border border-slate-200 py-20 px-10 rounded-[3rem] shadow-xl">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <h2 className="text-4xl sm:text-5xl font-black mb-8 leading-tight">
                    Transforming Industries with <span className="text-indigo-600">Intelligent AI</span>
                  </h2>
                  <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                    <p>
                      At Webisdom AI Solutions, we believe that artificial intelligence should be more than just a buzzword—it should be a powerful tool that creates real, measurable impact for businesses.
                    </p>
                    <p>
                      Founded with the vision of democratizing AI across key industries, we specialize in building domain-specific solutions that understand the unique challenges and opportunities within Hospitality, Fintech, and Healthcare sectors.
                    </p>
                    <p>
                      Our flagship product, Hotel AI Chieftain, is already transforming hospitality operations worldwide. As we expand into Fintech and Healthcare, we remain committed to delivering solutions that are practically valuable.
                    </p>
                  </div>
                </div>
                
                <div className="order-1 lg:order-2 relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <div className="relative overflow-hidden rounded-[2rem] shadow-2xl border border-slate-200 bg-slate-900 h-[450px] md:h-[550px]">
                    <img 
                      src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=2070&auto=format&fit=crop" 
                      alt="Neural AI Brain Concept"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                      <p className="text-white font-bold text-2xl italic border-l-4 border-indigo-500 pl-6 drop-shadow-xl">
                        "Building the future of AI-driven business solutions"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6 text-slate-900">
                Our <span className="text-indigo-600">Foundation</span>
              </h2>
              <p className="text-xl text-slate-500 max-w-3xl mx-auto">
                The principles that guide our innovation and drive our commitment to excellence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.title} className="bg-white hover:shadow-2xl transition-all duration-500 text-center border-none rounded-[2.5rem] overflow-hidden group">
                    <CardContent className="p-10">
                      <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                        <Icon className="h-10 w-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-black mb-4 text-slate-900">{value.title}</h3>
                      <p className="text-slate-500 leading-relaxed text-lg">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black mb-6">
                Meet Our <span className="text-indigo-600">Core Team</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {teamMembers.map((member) => (
                <Card key={member.name} className="bg-white hover:shadow-2xl transition-all duration-500 text-center border-slate-100 rounded-[3rem] overflow-hidden border-2 border-transparent hover:border-indigo-100">
                  <CardContent className="p-10">
                    <div className="w-40 h-40 mx-auto mb-8 overflow-hidden rounded-full border-8 border-slate-50 shadow-inner">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-black mb-2 text-slate-900">{member.name}</h3>
                    <p className="text-indigo-600 font-bold mb-6 text-sm tracking-widest uppercase">{member.role}</p>
                    <p className="text-slate-500 text-base leading-relaxed">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 -z-10"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black mb-6 text-white">
                Industries We <span className="text-indigo-500">Transform</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {["Hospitality", "Fintech", "Healthcare"].map((industry, index) => (
                <Card key={industry} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 text-center backdrop-blur-md rounded-[2.5rem]">
                  <CardContent className="p-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                      <span className="text-2xl font-black text-white">{index + 1}</span>
                    </div>
                    <h3 className="text-2xl font-black mb-4 text-white">{industry}</h3>
                    <p className="text-slate-400 text-lg">
                      {industry === "Hospitality" && "Revolutionizing guest experiences and operational efficiency with our Hotel AI Chieftain platform."}
                      {industry === "Fintech" && "Next-generation financial intelligence for risk management and customer insights. Coming soon."}
                      {industry === "Healthcare" && "Intelligent healthcare solutions for patient care optimization. Coming soon."}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div className="bg-slate-950">
        <Footer />
      </div>
    </div>
  );
};

export default About;
