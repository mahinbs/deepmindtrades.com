import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { Button } from '../../../components/ui/button';
import { FaPlay } from 'react-icons/fa';

interface LiveDemoSectionProps {
  openEnquiry: () => void;
}

const LiveDemoSection: React.FC<LiveDemoSectionProps> = ({ openEnquiry }) => {
  return (
    <section id="demo" className="py-32 relative bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(88,28,135,0.15),transparent_70%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-6">See It Live</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Watch the AI navigate real market conditions in real-time.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="relative max-w-5xl mx-auto group">
            {/* Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            {/* Window Frame */}
            <div className="relative bg-[#1a1425] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="bg-[#0f0a15] px-4 py-3 border-b border-white/5 flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="bg-black/50 px-3 py-1 rounded text-[10px] text-gray-500 font-mono flex-1 text-center">
                  Live Analysis Feed - BTC/USD
                </div>
              </div>
              
              <div className="aspect-video bg-black relative group-hover:shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] transition-all">
                <iframe
                  src="https://drive.google.com/file/d/1fM2jZ-PkUMO5f0dfp6DVPOzF0u8JxJ76/preview"
                  className="w-full h-full"
                  allow="autoplay"
                  allowFullScreen
                />
                
                {/* Overlay only visible before interaction if needed, or always clear for video */}
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button
              onClick={openEnquiry}
              className="bg-white text-black hover:bg-gray-200 font-bold px-10 py-6 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto"
            >
              <FaPlay size={12} /> Start Using AI
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default LiveDemoSection;
