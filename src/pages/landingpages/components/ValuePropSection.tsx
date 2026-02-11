import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { FaBrain, FaShieldAlt, FaChartArea } from 'react-icons/fa';

const ValuePropSection: React.FC = () => {
  return (
    <section className="py-32 bg-[#05020a] relative overflow-hidden">
      <div className="container mx-auto px-4">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <ScrollReveal>
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Software. <br/>
                <span className="text-purple-500">Not Advice.</span>
              </h2>
              <p className="text-xl text-gray-400 font-light mb-12 leading-relaxed">
                We provide the raw computational power. You provide the execution. 
                Our platform delivers probability zones, volatility indexes, and sentiment scores—giving you the edge of a hedge fund from your laptop.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: <FaBrain />,
                    title: "Pattern Recognition Engine",
                    desc: "Scans 50+ markets simultaneously for institutional footprints.",
                  },
                  {
                    icon: <FaChartArea />,
                    title: "Probability Clouds",
                    desc: "Replaces linear prediction with dynamic confidence intervals.",
                  },
                  {
                    icon: <FaShieldAlt />,
                    title: "Sovereign Execution",
                    desc: "No signals to blindly follow. You maintain full custody of your decisions.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-900/50 to-black rounded-xl flex items-center justify-center text-purple-400 text-2xl shadow-lg border border-purple-500/20 group-hover:scale-110 transition-transform duration-300 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
              <div className="relative bg-[#0a0510] border border-white/10 rounded-3xl p-8 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px]"></div>
                
                {/* Visual Representation of Analysis */}
                <div className="flex justify-between items-end mb-10">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Target Asset</div>
                    <div className="text-3xl font-mono text-white">BTC/USD</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-green-400 font-bold bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20 inline-flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                      High Confidence
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  {/* Metric 1 */}
                  <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-gray-400">Directional Bias</span>
                      <span className="text-white font-bold">Long (Bullish)</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden flex">
                      <div className="h-full bg-green-500 w-[72%] shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                      <div className="h-full bg-transparent w-[28%]"></div>
                    </div>
                    <div className="mt-2 text-right text-xs text-green-400 font-mono">72.4% Probability</div>
                  </div>

                  {/* Metric 2 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-5 border border-white/5 text-center hover:border-purple-500/30 transition-colors">
                      <div className="text-2xl font-bold text-white mb-1">High</div>
                      <div className="text-xs text-gray-500 uppercase">Volatility</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-5 border border-white/5 text-center hover:border-purple-500/30 transition-colors">
                      <div className="text-2xl font-bold text-purple-400 mb-1">0.85</div>
                      <div className="text-xs text-gray-500 uppercase">Sharpe Ratio</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
};

export default ValuePropSection;
