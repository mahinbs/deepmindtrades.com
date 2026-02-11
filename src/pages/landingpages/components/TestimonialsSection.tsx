import React from 'react';
import { ScrollReveal } from '../../../components/ui/ScrollReveal';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '../../../components/ui/carousel';
import { FaQuoteLeft } from 'react-icons/fa';
import AutoScroll from "embla-carousel-auto-scroll";

interface TestimonialsSectionProps {
  setApi?: (api: CarouselApi) => void;
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ setApi }) => {
  return (
    <section className="py-32 bg-[#05020a]">
      <div className="">
        <ScrollReveal>
          <div className="container mx-auto px-4 flex items-center justify-between mb-16">
            <h2 className="text-4xl md:text-5xl font-black max-w-xs leading-tight">
              Verified Feedback
            </h2>
            <div className="hidden md:block text-right">
              <p className="text-gray-500 text-sm uppercase tracking-widest">Global Community</p>
              <p className="text-white font-bold">1,200+ Active Users</p>
            </div>
          </div>
        </ScrollReveal>

        <Carousel 
          className="w-full" 
          setApi={setApi}
          opts={{
            loop: true,
            align: "start",
            dragFree: true,
          }}
          plugins={[
            AutoScroll({
              speed: 1,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            })
          ]}
        >
          <CarouselContent className="-ml-4">
            {[
              {
                name: "Ahmed R.",
                loc: "Dubai, UAE",
                text: "The probability score has completely changed how I manage risk. It's the filter I didn't know I needed.",
                role: "Forex Trader"
              },
              {
                name: "Sarah L.",
                loc: "London, UK",
                text: "Finally software that doesn't spam signals. It gives me context for my trades rather than blind instructions.",
                role: "Swing Trader"
              },
              {
                name: "Michael K.",
                loc: "Singapore",
                text: "I use it for crypto. The volatility alerts saved me from the last crash by giving me a 2-hour heads up.",
                role: "Crypto Investor"
              },
              {
                name: "David W.",
                loc: "New York, USA",
                text: "Institutional grade tools for a retail price. The backtesting data is invaluable for my confidence.",
                role: "Day Trader"
              },
              {
                name: "Elena M.",
                loc: "Berlin, Germany",
                text: "The AI's ability to spot trend reversals is uncanny. It's like having a professional analyst watching the charts 24/7.",
                role: "Scalper"
              },
              {
                name: "James T.",
                loc: "Sydney, Australia",
                text: "I was skeptical at first, but the win rate speaks for itself. The risk management features alone are worth the subscription.",
                role: "Swing Trader"
              }
            ].map((user, i) => (
              <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="bg-[#0a0510] p-10 rounded-[2rem] border border-white/5 h-full flex flex-col justify-between hover:border-purple-500/20 transition-all duration-300 group select-none">
                  <div>
                    <FaQuoteLeft className="text-purple-500/20 text-4xl mb-6 group-hover:text-purple-500/40 transition-colors" />
                    <p className="text-gray-300 text-lg leading-relaxed mb-8">
                      "{user.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.loc}</div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
