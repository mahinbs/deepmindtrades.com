import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { FaUserTie, FaChartBar, FaBitcoin, FaBuilding } from 'react-icons/fa';

const WhoThisIsForSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#05020a]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Built For Serious Players</h2>
            <p className="text-gray-400">Tailored experiences for every market participant</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            {
              icon: <FaUserTie />,
              title: "Retail Traders",
              desc: "Add institutional-grade confirmation to your manual strategies.",
              color: "text-blue-400"
            },
            {
              icon: <FaChartBar />,
              title: "Forex Scalpers",
              desc: "Identify reversals and continuation patterns in seconds.",
              color: "text-green-400"
            },
            {
              icon: <FaBitcoin />,
              title: "Crypto Holders",
              desc: "Find the optimal accumulation zones during bear markets.",
              color: "text-orange-400"
            },
            {
              icon: <FaBuilding />,
              title: "Prop Firms",
              desc: "Consistency tools designed to pass funding challenges.",
              color: "text-purple-400"
            },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-[#0a0510] p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all text-center group h-full">
                <div className={`mx-auto w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-2xl mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoThisIsForSection;
