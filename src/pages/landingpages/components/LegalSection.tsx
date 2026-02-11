import React from 'react';

const LegalSection: React.FC = () => {
  return (
    <section className="py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-gray-600 text-xs leading-relaxed">
            <strong className="text-gray-500 block mb-2 uppercase tracking-widest">Risk Disclosure</strong>
            Trading in financial markets involves a high degree of risk and may not be suitable for all investors. You could lose some or all of your initial investment. Past performance is not indicative of future results.
          </p>
          <p className="text-gray-600 text-xs leading-relaxed">
            <strong className="text-gray-500 block mb-2 uppercase tracking-widest">Disclaimer</strong>
            The information provided by this software is for educational and informational purposes only. It does not constitute financial advice, investment recommendations, or signals to buy or sell any asset. We are a software provider, not a financial institution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LegalSection;
