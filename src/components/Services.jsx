import { motion } from 'framer-motion';
import { Code, Smartphone, Globe, BarChart, PenTool, Database } from 'lucide-react';

const services = [
    {
        icon: <Globe className="w-8 h-8" />,
        title: 'Web Development',
        description: 'Custom, high-performance websites built with React, Next.js, and modern technologies tailored to your brand.'
    },
    {
        icon: <Smartphone className="w-8 h-8" />,
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications that deliver seamless user experiences on iOS and Android.'
    },
    {
        icon: <PenTool className="w-8 h-8" />,
        title: 'UI/UX Design',
        description: 'User-centric design solutions that combine aesthetics with functionality to drive engagement.'
    },
    {
        icon: <BarChart className="w-8 h-8" />,
        title: 'Digital Marketing',
        description: 'Data-driven strategies including SEO, SEM, and social media to grow your online presence and ROI.'
    },
    {
        icon: <Database className="w-8 h-8" />,
        title: 'Cloud Solutions',
        description: 'Scalable cloud architecture and backend development to ensure your infrastructure is robust and secure.'
    },
    {
        icon: <Code className="w-8 h-8" />,
        title: 'Software Consulting',
        description: 'Expert advice on technology stack selection, system architecture, and digital transformation roadmaps.'
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-secondary relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-accent">Services</span></h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Comprehensive digital solutions designed to elevate your business in the modern landscape.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-primary/50 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-accent/50 transition-all group"
                        >
                            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
