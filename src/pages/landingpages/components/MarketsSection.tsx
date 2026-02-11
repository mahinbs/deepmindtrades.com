import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { FaChartLine, FaGlobe, FaBitcoin } from 'react-icons/fa';

const MarketsSection: React.FC = () => {
  return (
    <section className="py-32 bg-black">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-4">
                Global Coverage
              </h2>
              <p className="text-gray-400 max-w-lg">
                Our models are trained on tick-level data across three major asset classes.
              </p>
            </div>
            <div className="text-right hidden md:block">
              <div className="text-purple-500 font-mono text-sm">/ ACCESS_ALL_MARKETS</div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <FaChartLine />,
              name: "Equity Markets",
              sub: "US & Indian Indices",
              acc: "78%",
              color: "text-blue-400",
              bg: "from-blue-900/20",
              border: "group-hover:border-blue-500/50"
            },
            {
              icon: <FaGlobe />,
              name: "Forex Majors",
              sub: "EUR, USD, GBP, JPY",
              acc: "82%",
              color: "text-purple-400",
              bg: "from-purple-900/20",
              border: "group-hover:border-purple-500/50"
            },
            {
              icon: <FaBitcoin />,
              name: "Crypto Assets",
              sub: "BTC, ETH, SOL & Alts",
              acc: "74%",
              color: "text-orange-400",
              bg: "from-orange-900/20",
              border: "group-hover:border-orange-500/50"
            }
          ].map((market, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className={`group relative h-full bg-[#0a0510] rounded-3xl p-1 overflow-hidden transition-all duration-500 hover:-translate-y-2`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${market.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className={`relative h-full bg-[#05020a] rounded-[1.4rem] p-8 border border-white/5 ${market.border} transition-colors flex flex-col justify-between`}>
                  
                  <div className="mb-8">
                    <div className={`w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center ${market.color} text-2xl mb-6 shadow-inner`}>
                      {market.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{market.name}</h3>
                    <p className="text-gray-500 text-sm">{market.sub}</p>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Avg Accuracy</div>
                      <div className={`text-3xl font-black ${market.color}`}>{market.acc}</div>
                    </div>
                    <div className="h-8 w-px bg-white/10 mx-4"></div>
                    <div className="text-right">
                      <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Timeframes</div>
                      <div className="text-white font-mono text-xs">5m • 15m • 4h</div>
                    </div>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketsSection;
