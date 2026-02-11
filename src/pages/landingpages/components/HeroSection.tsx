import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { Button } from '../../../components/ui/button';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import ParticlesBackground from '../../../components/ui/ParticlesBackground';

interface HeroSectionProps {
  scrollToDemo: () => void;
  openEnquiry: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToDemo, openEnquiry }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 overflow-hidden"
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[#05020a] z-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] animate-grid-flow"></div>
        </div>

        {/* Hero Image */}
        <div className="absolute inset-0 bg-[url('/hero-bg-ai-trading.png')] bg-cover bg-center opacity-40 mix-blend-screen animate-pulse-slow"></div>
        
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05020a] via-transparent to-[#05020a] z-10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#05020a_100%)] z-10"></div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse-slow mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] animate-pulse-slow mix-blend-screen pointer-events-none animation-delay-2000"></div>

        <ParticlesBackground count={40} className="opacity-30 z-20" />
      </div>

      <div className="container mx-auto z-30 relative max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <ScrollReveal delay={0.2}>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter mb-6 leading-[0.85] text-white select-none relative z-20">
              MARKET <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-purple-300 via-purple-500 to-indigo-600 relative z-10">
                CLARITY
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed relative z-20">
              Institutional-grade probability models for the retail trader. 
              <span className="text-white font-medium block mt-2">Zero emotion. Pure data.</span>
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-5 w-full justify-center relative z-20">
              <Button
                onClick={scrollToDemo}
                className="group h-16 px-10 rounded-full bg-white text-black hover:bg-gray-100 font-bold text-lg transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3"
              >
                <span className="text-black">Live Intelligence</span>
                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <FaArrowRight size={12} />
                </div>
              </Button>

              <Button
                onClick={openEnquiry}
                variant="outline"
                className="h-16 px-10 rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium text-lg backdrop-blur-sm transition-all hover:border-purple-500/50 flex items-center justify-center gap-3 group"
              >
                <FaPlay size={12} className="text-purple-400 group-hover:text-purple-300" />
                <span>See Performance</span>
              </Button>
            </div>
          </ScrollReveal>

          {/* Floating UI Elements decoration */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-12 hidden lg:block opacity-40 pointer-events-none animate-float">
             <div className="w-64 h-32 border border-white/5 rounded-xl bg-black/40 backdrop-blur-xl p-4 transform -rotate-12">
                <div className="flex gap-2 mb-2"><div className="w-2 h-2 rounded-full bg-red-500"></div><div className="w-2 h-2 rounded-full bg-yellow-500"></div></div>
                <div className="h-2 w-3/4 bg-white/10 rounded mb-2"></div>
                <div className="h-2 w-1/2 bg-white/10 rounded"></div>
             </div>
          </div>
          
          <div className="absolute bottom-0 right-0 translate-y-12 translate-x-12 hidden lg:block opacity-40 pointer-events-none animate-float animation-delay-1000">
             <div className="w-64 h-64 border border-white/5 rounded-full bg-gradient-to-br from-purple-900/20 to-transparent backdrop-blur-xl p-8 transform rotate-12 flex items-center justify-center">
                <div className="text-4xl font-mono text-purple-500/50">84%</div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
