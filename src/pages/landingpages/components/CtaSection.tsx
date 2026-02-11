import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { Button } from '../../../components/ui/button';
import { FaArrowRight } from 'react-icons/fa';

interface CtaSectionProps {
  openEnquiry: () => void;
}

const CtaSection: React.FC<CtaSectionProps> = ({ openEnquiry }) => {
  return (
    <section className="py-32 relative overflow-hidden bg-black">
      {/* Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            READY TO <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">EVOLVE?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
            Join the elite circle of traders using data, not luck. <br/>
            Limited spots available for the current beta cohort.
          </p>
          <Button
            onClick={openEnquiry}
            className="group bg-white text-black hover:bg-gray-100 text-xl px-16 py-8 rounded-full font-bold shadow-2xl hover:scale-105 transition-all flex items-center gap-3 mx-auto"
          >
            Start Now <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CtaSection;
