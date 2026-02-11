import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';

const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Data Ingestion",
      desc: "The system aggregates price, volume, and order flow data from 12 exchanges in real-time."
    },
    {
      num: "02",
      title: "Pattern Analysis",
      desc: "Neural networks identify repeating structures and institutional footprints hidden in the noise."
    },
    {
      num: "03",
      title: "Strategy Matching",
      desc: "Current market conditions are cross-referenced against 10 years of historical scenarios."
    },
    {
      num: "04",
      title: "Probability Output",
      desc: "A directional forecast is generated with a confidence score (0-100%) and volatility index."
    },
    {
      num: "05",
      title: "Continuous Learning",
      desc: "The outcome is fed back into the model, refining future predictions instantly."
    }
  ];

  return (
    <section className="py-32 bg-[#05020a] relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-24">
            <h2 className="text-4xl md:text-5xl font-black max-w-md leading-tight">
              The Intelligence Pipeline
            </h2>
            <div className="hidden md:block h-px w-64 bg-white/10 mb-4"></div>
          </div>
        </ScrollReveal>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-purple-900/20 to-transparent"></div>

          <div className="space-y-16">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className={`flex flex-col md:flex-row gap-8 md:gap-16 items-start md:items-center relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                    <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-[calc(50%-0.5px)] md:-translate-x-1/2 w-8 h-8 rounded-full bg-[#05020a] border-2 border-purple-500 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>

                  {/* Number (Empty side) */}
                  <div className={`flex-1 hidden md:block ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                    <span className="text-6xl font-black text-white/5">{step.num}</span>
                  </div>

                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
