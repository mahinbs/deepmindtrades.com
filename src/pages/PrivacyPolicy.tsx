import { Link } from 'react-router-dom';
import { FaArrowLeft, FaUserShield } from 'react-icons/fa';
import SeoHead from '../components/SeoHead';
import AiPredictionHeader from '../components/AiPredictionHeader';
import AiPredictionFooter from '../components/AiPredictionFooter';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-[#0a0510] text-gray-100 font-gsans selection:bg-purple-500 selection:text-white">
            <SeoHead
                title="Privacy Policy | deepmindtrades.com"
                description="Privacy Policy for deepmindtrades.com. How we handle your data, cookies, and personal information."
                path="/privacy-policy"
                ogType="article"
            />

            <AiPredictionHeader />

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-4 overflow-hidden border-b border-purple-500/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0510] to-[#0a0510]"></div>
                <div className="container mx-auto relative z-10 max-w-4xl">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-8 transition-colors text-sm uppercase tracking-widest font-medium"
                    >
                        <FaArrowLeft /> Return Home
                    </Link>
                    <div className="flex items-start gap-6">
                        <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                            <FaUserShield className="text-4xl text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Privacy Policy</h1>
                            <p className="text-gray-400 text-lg">Your data security is our priority.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="prose prose-invert prose-purple max-w-none">

                        {/* Section 1 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6">1. Information We Collect</h2>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                We collect information necessary to provide our AI prediction services and improve user experience.
                            </p>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-blue-400 font-bold mb-3 text-sm uppercase tracking-wide">Personal Data</h3>
                                    <ul className="space-y-2 text-gray-500 text-sm">
                                        <li>• Email address (for account access)</li>
                                        <li>• Name (for personalization)</li>
                                        <li>• Payment details (processed securely via Stripe/Razorpay)</li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-purple-400 font-bold mb-3 text-sm uppercase tracking-wide">Usage Data</h3>
                                    <ul className="space-y-2 text-gray-500 text-sm">
                                        <li>• IP Address & Device Type</li>
                                        <li>• Browser version</li>
                                        <li>• Pages visited & Feature usage stats</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Section 2 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6">2. How We Use Your Data</h2>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">●</span>
                                    <span>To grant access to premium AI prediction models.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">●</span>
                                    <span>To communicate important updates, security alerts, and support messages.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">●</span>
                                    <span>To analyze platform performance and optimize algorithm latency.</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">●</span>
                                    <span>To detect and prevent fraudulent usage or abuse of our API.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Section 3 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6">3. Data Sharing & Security</h2>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                We do not sell your personal data to third-party advertisers.
                            </p>
                            <div className="p-6 bg-black/40 rounded-xl border border-white/10">
                                <p className="text-gray-300 mb-4 font-medium">We only share data with trusted partners for:</p>
                                <div className="flex flex-wrap gap-3">
                                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/10">Payment Processing</span>
                                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/10">Email Delivery</span>
                                    <span className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/10">Server Hosting (AWS/Vercel)</span>
                                </div>
                            </div>
                        </div>

                        {/* Section 4 */}
                        <div className="group mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300">
                            <h2 className="text-2xl font-bold text-white mb-6">4. Cookies</h2>
                            <p className="text-gray-400 leading-relaxed">
                                We use cookies to maintain your session and remember your preferences. You can control cookie settings through your browser, though disabling them may limit platform functionality.
                            </p>
                        </div>

                        {/* Contact */}
                        <div className="p-8 bg-gradient-to-r from-blue-900/10 to-purple-900/10 rounded-3xl border border-white/10 text-center">
                            <p className="text-gray-300 mb-2">Have concerns about your data?</p>
                            <a href="mailto:privacy@deepmindtrades.com" className="text-lg font-bold text-white hover:text-purple-400 transition-colors">privacy@deepmindtrades.com</a>
                        </div>

                    </div>
                </div>
            </section>

            <AiPredictionFooter />
        </div>
    );
};

export default PrivacyPolicy;
