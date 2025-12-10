import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
    const highlights = [
        'Innovative Digital Strategies',
        'Expert Team of Developers',
        'Agile Development Process',
        '24/7 Client Support'
    ];

    return (
        <section id="about" className="py-24 bg-primary overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <div className="aspect-[4/3] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                                <span className="text-gray-500 font-mono text-sm">[Company Image Placeholder]</span>
                            </div>
                            {/* Overlay Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="flex items-center space-x-4">
                                    <div className="text-4xl font-bold text-accent">5+</div>
                                    <div className="text-sm text-gray-300 leading-tight">Years of<br />Experience</div>
                                </div>
                            </div>
                        </div>
                        {/* Decoration */}
                        <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-accent/20 rounded-2xl" />
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Who We Are</h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            At Pinara Digital, we are more than just a tech company; we are your strategic partners in the digital revolution.
                            We blend creativity with technology to build scalable, high-impact digital products that solve real-world problems.
                        </p>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Our mission is to empower businesses specifically in Indonesia and beyond with top-tier software solutions,
                            ensuring you stay ahead in an ever-evolving market.
                        </p>

                        <ul className="space-y-4">
                            {highlights.map((item, index) => (
                                <li key={index} className="flex items-center space-x-3 text-gray-300">
                                    <CheckCircle className="text-accent w-5 h-5 flex-shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10">
                            <a href="#contact" className="text-accent font-medium hover:text-white transition-colors underline decoration-accent underline-offset-4">
                                Learn more about our journey &rarr;
                            </a>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
