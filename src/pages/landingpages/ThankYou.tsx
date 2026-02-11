import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import SeoHead from '../../components/SeoHead';
import AiPredictionHeader from '../../components/AiPredictionHeader';
import AiPredictionFooter from '../../components/AiPredictionFooter';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const ThankYou = () => {
    return (
        <div className="min-h-screen bg-[#0a0510] text-white font-gsans selection:bg-purple-500 selection:text-white overflow-x-hidden flex flex-col">
            <SeoHead
                title="Thank You | deepmindtrades.com"
                description="Thank you for your interest. We'll be in touch soon."
                path="/thank-you"
                noIndex
            />

            <AiPredictionHeader />

            <main className="flex-grow relative flex items-center justify-center pt-20 pb-20 px-4 overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px]"></div>
                </div>

                <div className="container mx-auto z-10 relative max-w-2xl px-4">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-16 rounded-[3rem] shadow-2xl text-center relative overflow-hidden group">
                        
                        {/* Glow behind card */}
                        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/20 blur-3xl group-hover:bg-purple-500/30 transition-all duration-700"></div>

                        {/* Icon */}
                        <div className="mb-10 flex justify-center relative">
                            <div className="relative">
                                <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-xl animate-pulse"></div>
                                <div className="relative w-24 h-24 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/40 text-white">
                                    <FaCheckCircle className="text-4xl" />
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
                            Request Received
                        </h1>

                        <div className="space-y-6 mb-12">
                            <p className="text-xl text-gray-300 font-medium">
                                You've taken the first step towards smarter trading.
                            </p>
                            <p className="text-gray-400 text-base leading-relaxed max-w-md mx-auto">
                                Our team is reviewing your enquiry. You will receive an email from <span className="text-purple-400 font-semibold">support@deepmindtrades.com</span> shortly with next steps.
                            </p>
                        </div>

                        {/* Button */}
                        <Link to="/">
                            <Button className="bg-white text-black hover:bg-gray-200 font-bold px-10 py-6 rounded-full shadow-lg shadow-white/10 transition-all duration-300 transform hover:-translate-y-1 text-lg group">
                                <span className="flex items-center gap-3">
                                    Back to Home
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </main>

            <AiPredictionFooter />
        </div>
    );
};

export default ThankYou;
