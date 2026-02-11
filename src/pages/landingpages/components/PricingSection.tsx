import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { Button } from '../../../components/ui/button';
import { FaCheck } from 'react-icons/fa';

interface PricingSectionProps {
  openEnquiry: (plan: string) => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ openEnquiry }) => {
  return (
    <section id="pricing" className="py-32 bg-black relative">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Membership</h2>
            <p className="text-gray-400">Select your level of access.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Monthly */}
          <ScrollReveal delay={0.1}>
            <div className="bg-[#0a0510] border border-white/5 rounded-3xl p-8 flex flex-col h-full hover:border-white/10 transition-colors">
              <div className="mb-8">
                <h3 className="text-gray-400 font-medium mb-2">Monthly</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$49</span>
                  <span className="text-gray-600">/mo</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['All Market Access', 'Standard Alerts', 'Community Access'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-300">
                    <FaCheck className="text-gray-500 mt-0.5" size={12} /> {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openEnquiry("monthly")}
                variant="outline"
                className="w-full border-white/10 hover:bg-white text-white hover:text-black transition-all"
              >
                Join Monthly
              </Button>
            </div>
          </ScrollReveal>

          {/* Quarterly - Highlighted */}
          <ScrollReveal delay={0.2}>
            <div className="bg-[#0f0a15] border border-purple-500/50 rounded-3xl p-8 flex flex-col h-full relative shadow-[0_0_50px_rgba(168,85,247,0.1)] transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl uppercase tracking-widest">
                Recommended
              </div>
              <div className="mb-8">
                <h3 className="text-purple-400 font-medium mb-2">Quarterly</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">$129</span>
                  <span className="text-gray-500">/qtr</span>
                </div>
                <div className="text-green-400 text-xs font-bold mt-2">Save 15%</div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['All Market Access', 'Priority Alerts (0ms delay)', 'Strategy Workshop', '24/7 Priority Support'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm text-white">
                    <FaCheck className="text-purple-500 mt-0.5" size={12} /> {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openEnquiry("quarterly")}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-6 shadow-lg shadow-purple-900/20"
              >
                Get Access
              </Button>
            </div>
          </ScrollReveal>

          {/* Lifetime */}
          <ScrollReveal delay={0.3}>
            <div className="bg-[#0a0510] border border-white/5 rounded-3xl p-8 flex flex-col h-full hover:border-white/10 transition-colors">
              <div className="mb-8">
                <h3 className="text-gray-400 font-medium mb-2">Lifetime</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$499</span>
                  <span className="text-gray-600">/once</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['Forever Access', 'All Future Updates', 'Private Inner Circle', 'API Access (Beta)'].map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-300">
                    <FaCheck className="text-gray-500 mt-0.5" size={12} /> {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openEnquiry("lifetime")}
                variant="outline"
                className="w-full border-white/10 hover:bg-white text-white hover:text-black transition-all"
              >
                Join Lifetime
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
