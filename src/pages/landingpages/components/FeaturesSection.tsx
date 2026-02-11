import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { MdAutoGraph, MdOutlinePriceChange } from 'react-icons/md';
import { BiStats } from 'react-icons/bi';
import { BsLightningChargeFill } from 'react-icons/bs';
import { FaLayerGroup, FaShieldAlt } from 'react-icons/fa';

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-[#0a0510]">
      <div className="container mx-auto px-4">
        
        <ScrollReveal>
          <div className="mb-20">
            <span className="text-purple-500 font-bold tracking-widest text-sm uppercase mb-2 block">Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-black text-white max-w-2xl leading-tight">
              A Complete Analytical Arsenal
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <MdAutoGraph />,
              title: "Predictive Modeling",
              desc: "Forecasts price direction with probability scores tailored for 15m, 1h, and 4h timeframes.",
              gradient: "from-blue-500/20"
            },
            {
              icon: <BiStats />,
              title: "Sentiment Analysis",
              desc: "Scrapes financial news and social volume to gauge institutional fear and greed levels.",
              gradient: "from-purple-500/20"
            },
            {
              icon: <BsLightningChargeFill />,
              title: "Volatility Alerts",
              desc: "Early warning system for incoming volume spikes before they appear on standard charts.",
              gradient: "from-yellow-500/20"
            },
            {
              icon: <FaLayerGroup />,
              title: "Multi-Timeframe",
              desc: "Simultaneous analysis of macro trends and micro entries to ensure alignment.",
              gradient: "from-green-500/20"
            },
            {
              icon: <FaShieldAlt />,
              title: "Risk Management",
              desc: "AI-suggested invalidation levels and dynamic profit targets based on current ATR.",
              gradient: "from-red-500/20"
            },
            {
              icon: <MdOutlinePriceChange />,
              title: "Price Action",
              desc: "Automated identification of key liquidity zones, order blocks, and market structure breaks.",
              gradient: "from-indigo-500/20"
            },
          ].map((feat, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="group relative bg-[#05020a] border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-all duration-300 h-full overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feat.gradient} to-transparent blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-white text-2xl mb-6 group-hover:bg-white/10 transition-colors border border-white/5">
                    {feat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
