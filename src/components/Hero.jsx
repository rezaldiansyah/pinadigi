import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        We Build <br />
                        <span className="text-accent bg-clip-text">Digital Excellence</span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg">
                        Empowering your business with cutting-edge web development, design, and digital strategies.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-accent hover:bg-blue-600 md:text-lg transition-colors shadow-lg shadow-accent/25"
                        >
                            Start Project <ArrowRight className="ml-2 h-5 w-5" />
                        </motion.a>
                        <motion.a
                            href="#portfolio"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center justify-center px-8 py-3 border border-gray-600 text-base font-medium rounded-full text-gray-300 hover:text-white hover:border-white md:text-lg transition-colors"
                        >
                            View Work
                        </motion.a>
                    </div>
                </motion.div>

                {/* Hero Visual / Graphic */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    {/* Abstract Device/Interface Graphic Placeholder */}
                    <div className="relative w-full aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-white/10 shadow-2xl p-6 backdrop-blur-sm overflow-hidden group hover:border-accent/50 transition-colors">
                        {/* Inner UI Mockup */}
                        <div className="w-full h-full bg-black/50 rounded-xl flex items-center justify-center relative">
                            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
                            <div className="text-center">
                                <div className="w-20 h-20 bg-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
                                    <div className="w-10 h-10 bg-accent/80 rounded-full" />
                                </div>
                                <div className="h-4 w-32 bg-gray-700 rounded mx-auto mb-2" />
                                <div className="h-4 w-24 bg-gray-800 rounded mx-auto" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
