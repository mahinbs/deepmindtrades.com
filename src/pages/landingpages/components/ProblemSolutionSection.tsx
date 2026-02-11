import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { FaTimes, FaCheck } from 'react-icons/fa';

const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="py-32 bg-[#05020a] border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-20">
            The Retail <span className="text-red-500">Disadvantage</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 max-w-6xl mx-auto">
          
          {/* Problem Side */}
          <ScrollReveal delay={0.1} direction="right">
            <div className="relative bg-red-950/10 border border-red-500/20 rounded-3xl p-8 md:p-12 overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <FaTimes className="text-9xl text-red-500 rotate-12" />
              </div>
              <h3 className="text-2xl font-bold text-red-400 mb-8 uppercase tracking-widest">Manual Trading</h3>
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-1 shrink-0 text-red-500 text-xs">✕</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Emotional Collapse</h4>
                    <p className="text-gray-400 text-sm mt-1">Fear and greed dictate entries, leading to panic selling and FOMO buying.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-1 shrink-0 text-red-500 text-xs">✕</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Indicator Lag</h4>
                    <p className="text-gray-400 text-sm mt-1">Traditional indicators (RSI, MACD) only show you what has already happened.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-1 shrink-0 text-red-500 text-xs">✕</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Inconsistent Edge</h4>
                    <p className="text-gray-400 text-sm mt-1">Lack of backtested data means relying on luck rather than probability.</p>
                  </div>
                </li>
              </ul>
            </div>
          </ScrollReveal>

          {/* Solution Side */}
          <ScrollReveal delay={0.3} direction="left">
            <div className="relative bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-3xl p-8 md:p-12 overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.1)]">
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <FaCheck className="text-9xl text-purple-500 rotate-12" />
              </div>
              <h3 className="text-2xl font-bold text-purple-400 mb-8 uppercase tracking-widest">AI Intelligence</h3>
              <ul className="space-y-6 relative z-10">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center mt-1 shrink-0 text-purple-400 text-xs">✓</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Statistical Certainty</h4>
                    <p className="text-gray-400 text-sm mt-1">Every trade idea comes with a calculated win-probability score.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center mt-1 shrink-0 text-purple-400 text-xs">✓</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Predictive Modeling</h4>
                    <p className="text-gray-400 text-sm mt-1">Our algorithms forecast future price action based on institutional volume.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center mt-1 shrink-0 text-purple-400 text-xs">✓</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">24/7 Monitoring</h4>
                    <p className="text-gray-400 text-sm mt-1">The AI never sleeps, monitoring 50+ assets for the perfect setup.</p>
                  </div>
                </li>
              </ul>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
