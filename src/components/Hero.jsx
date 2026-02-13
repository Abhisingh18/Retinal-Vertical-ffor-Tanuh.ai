import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Eye, Brain } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50 pt-20">
            {/* Ambient Background & Glows (Light Mode) */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-[100px] mix-blend-multiply animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-[100px] mix-blend-multiply animate-pulse delay-1000"></div>

            <div className="relative z-10 max-w-screen-xl mx-auto px-4 text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-teal-100 text-teal-700 text-sm font-medium mb-8 shadow-sm"
                >
                    <Activity size={16} className="text-teal-600" />
                    <span>Next-Gen AI Healthcare</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-tight"
                >
                    Retinal Disease Detection <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-800 filter drop-shadow-sm">
                        (ChákṣuAI)
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-600 leading-relaxed font-light mb-10"
                >
                    An AI-Enabled Retinal Fundus-Based Screening Platform <br className="hidden md:block" />
                    for Glaucoma, Diabetic Retinopathy, and Age-Related Macular Degeneration
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <a href="#overview" className="group relative px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-bold text-lg transition-all shadow-[0_10px_20px_rgba(13,148,136,0.2)] hover:shadow-[0_15px_30px_rgba(13,148,136,0.3)] flex items-center gap-2 transform hover:-translate-y-1">
                        Explore Platform
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <button className="px-8 py-4 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 rounded-full font-medium text-lg transition-all shadow-sm hover:shadow-md">
                        Learn More
                    </button>
                </motion.div>

                {/* Decorative Floating Elements (Subtle for Light Mode) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, -20, 0] }}
                    transition={{ opacity: { duration: 1 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                    className="absolute top-10 md:top-1/4 left-4 md:-left-12 text-teal-900/5 pointer-events-none"
                >
                    <Eye size={140} />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 20, 0] }}
                    transition={{ opacity: { duration: 1 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 } }}
                    className="absolute bottom-20 md:bottom-1/4 right-4 md:-right-12 text-emerald-900/5 pointer-events-none"
                >
                    <Brain size={140} />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
