import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { FaTimes } from 'react-icons/fa';

const WhatThisIsNotSection: React.FC = () => {
  return (
    <section className="py-20 bg-black relative border-y border-white/5">
      <div className="container mx-auto px-4 max-w-5xl">
        <ScrollReveal>
          <div className="bg-[#0f0a15] rounded-3xl p-10 md:p-16 border border-red-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-red-900/10 rounded-full blur-[80px]"></div>
            
            <div className="text-center mb-12 relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What This Is <span className="text-red-500">NOT</span>
              </h2>
              <p className="text-gray-400">Total transparency is our policy.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 relative z-10">
              {[
                "Not a signal group or Telegram channel",
                "Not financial advice or investment tips",
                "Not a 'get rich quick' scheme",
                "Not guaranteed profits (markets involve risk)",
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/5 hover:border-red-500/20 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                        <FaTimes className="text-red-500 text-sm" />
                    </div>
                    <span className="text-gray-300 font-medium text-sm">{item}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default WhatThisIsNotSection;
