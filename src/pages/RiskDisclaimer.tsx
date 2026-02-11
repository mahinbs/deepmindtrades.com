import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';
import SeoHead from '../components/SeoHead';
import AiPredictionHeader from '../components/AiPredictionHeader';
import AiPredictionFooter from '../components/AiPredictionFooter';

const RiskDisclaimer = () => {
    return (
        <div className="min-h-screen bg-[#0a0510] text-gray-100 font-gsans selection:bg-red-500 selection:text-white">
            <SeoHead
                title="Risk Disclaimer | deepmindtrades.com"
                description="Important risk disclosure for deepmindtrades.com users. Trading involves substantial risk of loss."
                path="/risk-disclaimer"
                ogType="article"
            />

            <AiPredictionHeader />

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-4 overflow-hidden border-b border-red-500/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-[#0a0510] to-[#0a0510]"></div>
                <div className="container mx-auto relative z-10 max-w-4xl">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 mb-8 transition-colors text-sm uppercase tracking-widest font-medium"
                    >
                        <FaArrowLeft /> Return Home
                    </Link>
                    <div className="flex items-start gap-6">
                        <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.15)] animate-pulse">
                            <FaExclamationTriangle className="text-4xl text-red-500" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Risk Disclaimer</h1>
                            <p className="text-red-400 font-bold tracking-wide uppercase text-sm">Critical Information - Read Carefully</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warning Banner */}
            <section className="bg-red-950/30 border-y border-red-500/20 backdrop-blur-sm sticky top-20 z-30">
                <div className="container mx-auto px-4 py-4 text-center">
                    <p className="text-red-200 font-medium text-sm md:text-base">
                        ⚠️ Trading financial markets involves a high degree of risk and may result in the loss of your entire capital.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="prose prose-invert prose-red max-w-none">

                        {/* Section 1 */}
                        <div className="mb-12 p-8 bg-white/5 rounded-3xl border border-red-500/10">
                            <h2 className="text-2xl font-bold text-white mb-6">1. General Trading Risk</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                Trading currencies, stocks, options, cryptocurrencies, and other financial instruments ("Assets") carries a high level of risk and may not be suitable for all investors. The high degree of leverage can work against you as well as for you.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Before deciding to trade any Asset, you should carefully consider your investment objectives, level of experience, and risk appetite. The possibility exists that you could sustain a loss of some or all of your initial investment and therefore you should not invest money that you cannot afford to lose.
                            </p>
                        </div>

                        {/* Section 2 */}
                        <div className="mb-12 p-8 bg-white/5 rounded-3xl border border-red-500/10">
                            <h2 className="text-2xl font-bold text-white mb-6">2. No Guarantees of Profit</h2>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                There are no guarantees of profit nor of avoiding losses when trading. You received no such guarantees from deepmindtrades.com or any of its representatives.
                            </p>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-center">
                                    <p className="text-red-400 font-bold text-lg mb-1">0%</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Guaranteed Success</p>
                                </div>
                                <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-center">
                                    <p className="text-red-400 font-bold text-lg mb-1">High</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Market Volatility</p>
                                </div>
                                <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-center">
                                    <p className="text-red-400 font-bold text-lg mb-1">100%</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">Your Responsibility</p>
                                </div>
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div className="mb-12 p-8 bg-white/5 rounded-3xl border border-red-500/10">
                            <h2 className="text-2xl font-bold text-white mb-6">3. Technology & AI Limitations</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                While our AI algorithms are sophisticated, they are based on historical data and probabilistic modeling. They cannot predict:
                            </p>
                            <ul className="list-none space-y-3 mb-6">
                                <li className="flex items-center gap-3 text-gray-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                    <span>Sudden geopolitical events (wars, policy changes)</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                    <span>Black swan market crashes</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                    <span>Exchange outages or liquidity crisises</span>
                                </li>
                            </ul>
                            <p className="text-white font-medium">
                                Algorithmic failure, internet latency, and software bugs can occur. We are not liable for technical issues that result in financial loss.
                            </p>
                        </div>

                        {/* Section 4 */}
                        <div className="mb-12 p-8 bg-gradient-to-br from-red-950/20 to-black rounded-3xl border border-red-500/30">
                            <h2 className="text-2xl font-bold text-red-400 mb-6">4. Independent Decision Making</h2>
                            <p className="text-gray-300 leading-relaxed mb-6">
                                deepmindtrades.com is a tool for analysis, <span className="underline decoration-red-500 underline-offset-4">not a financial advisor</span>. All trading decisions are made solely by you.
                            </p>
                            <div className="bg-red-500/10 p-6 rounded-xl border border-red-500/20">
                                <p className="text-red-200 italic font-medium text-center">
                                    "I acknowledge that I am solely responsible for my own trades, and I will not hold deepmindtrades.com liable for any losses incurred."
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <AiPredictionFooter />
        </div>
    );
};

export default RiskDisclaimer;
