import { Link } from 'react-router-dom';
import { FaArrowLeft, FaShieldAlt } from 'react-icons/fa';
import SeoHead from '../components/SeoHead';
import AiPredictionHeader from '../components/AiPredictionHeader';
import AiPredictionFooter from '../components/AiPredictionFooter';

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-[#0a0510] text-gray-100 font-gsans selection:bg-purple-500 selection:text-white">
            <SeoHead
                title="Terms of Service | deepmindtrades.com"
                description="Terms of Service for deepmindtrades.com. Read our legal terms, user responsibilities, and software usage agreements."
                path="/terms-of-service"
                ogType="article"
            />

            <AiPredictionHeader />

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-4 overflow-hidden border-b border-purple-500/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-[#0a0510] to-[#0a0510]"></div>
                <div className="container mx-auto relative z-10 max-w-4xl">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-8 transition-colors text-sm uppercase tracking-widest font-medium"
                    >
                        <FaArrowLeft /> Return Home
                    </Link>
                    <div className="flex items-start gap-6">
                        <div className="p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                            <FaShieldAlt className="text-4xl text-purple-400" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Terms of Service</h1>
                            <p className="text-gray-400 text-lg">Effective Date: January 20, 2026</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-4 relative">
                 {/* Background Elements */}
                 <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto max-w-4xl relative z-10">
                    <div className="prose prose-invert prose-purple max-w-none">

                        <div className="mb-16">
                            <p className="text-xl text-gray-300 leading-relaxed">
                                Welcome to <span className="text-purple-400 font-semibold">deepmindtrades.com</span>. By accessing our platform, utilizing our AI algorithms, or subscribing to our services, you agree to be bound by these Terms. If you do not agree, please discontinue use immediately.
                            </p>
                        </div>

                        {/* Section 1 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">1</span> 
                                Acceptance of Terms
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                These Terms of Service ("Terms") constitute a legally binding agreement between you ("User") and deepmindtrades.com ("Company", "We", "Us"). By using our website, API, or software, you accept these Terms in full.
                            </p>
                            <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r-lg">
                                <p className="text-purple-300 text-sm font-medium">
                                    Your use of the service confirms your acceptance of these terms and any future modifications.
                                </p>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">2</span> 
                                Nature of Service (Software Only)
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                deepmindtrades.com provides <strong>AI-driven data analysis software</strong>. We are a technology provider, not a financial institution.
                            </p>
                            
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-black/40 p-5 rounded-xl border border-red-500/20">
                                    <h3 className="text-red-400 font-bold mb-2 text-sm uppercase tracking-wider">We Do Not:</h3>
                                    <ul className="space-y-2 text-gray-500 text-sm">
                                        <li>• Provide personal investment advice</li>
                                        <li>• Manage user funds or portfolios</li>
                                        <li>• Execute trades on your behalf</li>
                                        <li>• Guarantee trading profits</li>
                                    </ul>
                                </div>
                                <div className="bg-black/40 p-5 rounded-xl border border-green-500/20">
                                    <h3 className="text-green-400 font-bold mb-2 text-sm uppercase tracking-wider">We Do:</h3>
                                    <ul className="space-y-2 text-gray-500 text-sm">
                                        <li>• Analyze historical market data</li>
                                        <li>• Calculate statistical probabilities</li>
                                        <li>• Provide technical chart patterns</li>
                                        <li>• Offer educational resources</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Section 3 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">3</span> 
                                User Eligibility
                            </h2>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-start gap-3">
                                    <span className="text-purple-400 mt-1">✓</span>
                                    <span>You must be at least 18 years of age or the age of majority in your jurisdiction.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-purple-400 mt-1">✓</span>
                                    <span>You must have the legal capacity to enter into a binding contract.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-purple-400 mt-1">✓</span>
                                    <span>You must not be barred from using financial services under any applicable laws.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Section 4 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">4</span> 
                                Intellectual Property
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                All content, algorithms, code, visual designs, and data provided on the platform are the exclusive property of deepmindtrades.com.
                            </p>
                            <div className="p-4 bg-red-900/10 border border-red-500/20 rounded-xl">
                                <p className="text-red-300 text-sm font-semibold">
                                    Strictly Prohibited: You may not reverse engineer, decompile, resell, or redistribute our software or data feeds without explicit written permission.
                                </p>
                            </div>
                        </div>

                        {/* Section 5 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">5</span> 
                                Limitation of Liability
                            </h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                To the maximum extent permitted by law, deepmindtrades.com shall not be liable for any direct, indirect, incidental, or consequential damages resulting from:
                            </p>
                            <ul className="grid md:grid-cols-2 gap-3 text-sm text-gray-500 mb-4">
                                <li className="bg-black/30 p-3 rounded-lg border border-white/5">Financial losses incurred from trading</li>
                                <li className="bg-black/30 p-3 rounded-lg border border-white/5">Service interruptions or data delays</li>
                                <li className="bg-black/30 p-3 rounded-lg border border-white/5">Errors in predictive algorithms</li>
                                <li className="bg-black/30 p-3 rounded-lg border border-white/5">Unauthorized access to your account</li>
                            </ul>
                            <p className="text-white font-medium">
                                You use this service entirely at your own risk.
                            </p>
                        </div>

                        {/* Section 6 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 text-sm">6</span> 
                                Subscription & Refunds
                            </h2>
                            <p className="text-gray-400 leading-relaxed">
                                Fees for our services are non-refundable unless otherwise stated in a specific promotional offer. We reserve the right to change pricing with reasonable notice. Access may be terminated immediately for violation of these Terms.
                            </p>
                        </div>

                        {/* Footer Note */}
                        <div className="mt-16 pt-8 border-t border-white/10 text-center">
                            <p className="text-gray-500 text-sm">
                                Questions about these terms? Contact us at <span className="text-purple-400">legal@deepmindtrades.com</span>
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <AiPredictionFooter />
        </div>
    );
};

export default TermsOfService;
