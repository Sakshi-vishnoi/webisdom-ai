"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Heart, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const IndustriesSection = () => {
  const navigate = useNavigate();
  const industries = [
    {
      icon: Building2,
      name: "Hospitality",
      description:
        "AI-powered solutions for hotels, restaurants, and travel companies to enhance guest experiences and optimize operations.",
      features: [
        "Guest Experience",
        "Revenue Optimization",
        "Operational Intel",
      ],
      hoverBg: "hover:bg-orange-50",
      iconBg: "bg-gradient-to-br from-blue-600 to-blue-800",
    },
    {
      icon: Heart,
      name: "Healthcare",
      description:
        "Intelligent healthcare solutions for patient care optimization, medical decision support, and predictive analytics.",
      features: [
        "Patient Intel",
        "Decision Support",
        "Predictive Health",
      ],
      hoverBg: "hover:bg-slate-100",
      iconBg: "bg-gradient-to-br from-slate-600 to-slate-800",
    },
    {
      icon: TrendingUp,
      name: "Fintech",
      description:
        "Advanced financial intelligence for risk management, fraud detection, and customer insights in financial services.",
      features: ["Risk AI", "Fraud Detection", "Customer Analytics"],
      hoverBg: "hover:bg-orange-50",
      iconBg: "bg-gradient-to-br from-blue-600 to-blue-800",
    },
  ];

  return (
    /* Section remains bg-transparent to sit on the Home wrapper's dull white background */
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          {/* HEADING: Switched to Slate-900 with a Blue-800 Gradient */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
            Industries We{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
              Serve
            </span>
          </h2>
          <p className="text-xl text-slate-600/90 max-w-3xl mx-auto">
            Specialized AI solutions tailored for specific industry needs,
            delivering targeted results and sector-specific expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <Card
                key={industry.name}
                className={`bg-white border border-slate-100 shadow-sm hover:shadow-lg ${industry.hoverBg} transition-all duration-300 group rounded-3xl overflow-hidden`}
              >
                <CardContent className="p-8 flex flex-col items-start">
                  {/* Circular icon avatar, matches the reference's top circular image */}
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform duration-300 ${industry.iconBg}`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Eyebrow label, mirrors the "Case Study" tag in the reference */}
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Industry Focus
                  </span>

                  <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-blue-600 transition-colors">
                    {industry.name}
                  </h3>

                  <p className="text-slate-600 mb-5 leading-relaxed text-sm">
                    {industry.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {industry.features.map((feature, index) => (
                      <div
                        key={index}
                        className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full"
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* BUTTON: Updated to a professional "Dull Dark" style */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => navigate("/industries")}
            className="group relative px-8 py-3 font-semibold text-slate-700 transition-all duration-300 bg-white border border-slate-300 rounded-xl hover:border-blue-500 hover:text-blue-600 shadow-sm hover:shadow-md overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              Know More
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
