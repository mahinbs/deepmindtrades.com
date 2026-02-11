import React from 'react';

interface StatsSectionProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: Record<string, { acc: string; trades: string; win: string }>;
}

const StatsSection: React.FC<StatsSectionProps> = ({ activeTab, setActiveTab, stats }) => {
  return (
    <section className="py-24 bg-[#05020a]">
      <div className="container mx-auto px-4">
        
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Performance Metrics</h2>
          <div className="inline-flex bg-white/5 p-1.5 rounded-full border border-white/5">
            {Object.keys(stats).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${activeTab === tab ? "bg-purple-600 text-white shadow-lg" : "text-gray-500 hover:text-white"}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0a0510] border border-white/5 p-10 rounded-3xl text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-purple-500/5 group-hover:bg-purple-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-2">
                  {stats[activeTab as keyof typeof stats]?.acc}
                </div>
                <p className="text-purple-400 font-bold tracking-widest text-xs uppercase">Accuracy Rate</p>
              </div>
            </div>

            <div className="bg-[#0a0510] border border-white/5 p-10 rounded-3xl text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-2">
                  {stats[activeTab as keyof typeof stats]?.trades}
                </div>
                <p className="text-blue-400 font-bold tracking-widest text-xs uppercase">Signals Processed</p>
              </div>
            </div>

            <div className="bg-[#0a0510] border border-white/5 p-10 rounded-3xl text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-green-500/5 group-hover:bg-green-500/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-2">
                  {stats[activeTab as keyof typeof stats]?.win}
                </div>
                <p className="text-green-400 font-bold tracking-widest text-xs uppercase">Win Rate</p>
              </div>
            </div>
          </div>
          
          <p className="text-center text-xs text-gray-600 mt-8 italic">
            *Past performance is not indicative of future results. Based on backtested data.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
