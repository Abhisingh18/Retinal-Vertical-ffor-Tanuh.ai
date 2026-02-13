import React from 'react';
import { motion } from 'framer-motion';
import overviewImage from '../assets/overview_gemini.png';

const Overview = () => {
    // Floating animation for ribbons
    const floatingAnimation = {
        y: [0, -8, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    return (
        <section id="overview" className="py-20 bg-white overflow-hidden">
            <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-primary pl-4"
                >
                    Overview
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="prose prose-lg text-gray-600"
                    >
                        <p className="mb-6">
                            India faces a growing burden of vision impairment, the majority of which is preventable. The National Blindness & Visual Impairment Survey (2015-2019) revealed that a staggering 92.9% of all blindness cases in India are either preventable or treatable. This challenge stems from a lack of timely prescreening and care, imposing a significant socio-economic burden estimated at ₹1.158 lakh crore in 2019, or 0.57% of the nation’s GDP.
                        </p>
                        <p>
                            This gap is particularly wide in rural areas, where Primary Healthcare Centers (PHCs) often lack the advanced diagnostic tools needed for early detection. Furthermore, most existing AI models are trained on Western populations and tend to underperform or exhibit bias when applied to India's diverse demographics. This creates a critical need for India-specific datasets and AI models.
                        </p>
                    </motion.div>

                    {/* RIGHT COLUMN - ANIMATED VISUALIZATION */}
                    <div className="relative flex items-center justify-center min-h-[500px] bg-teal-50/50 rounded-2xl border border-teal-100 p-4 overflow-hidden">

                        {/* BACKGROUND GRADIENT */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-teal-50/40 rounded-2xl pointer-events-none"></div>

                        {/* VISUALIZATION HEADINGS */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="absolute top-6 left-0 right-0 text-center z-20 px-4"
                        >
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 leading-tight">
                                Categories of blindness by intervention
                            </h3>
                            <div className="inline-block bg-teal-100/80 px-4 py-1.5 rounded-full border border-teal-200/50 backdrop-blur-sm">
                                <p className="text-sm font-semibold text-teal-800">
                                    Treatable + Preventable = <span className="font-extrabold text-teal-950">92.9% !</span>
                                </p>
                            </div>
                        </motion.div>

                        {/* SVG CONNECTOR LAYER */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
                            {/* Connecting wires with animated flow */}
                            {[
                                "M 80 100 C 150 100, 150 250, 250 250",
                                "M 80 400 C 150 400, 150 250, 250 250",
                                "M 480 100 C 400 100, 400 250, 300 250",
                                "M 480 400 C 400 400, 400 250, 300 250"
                            ].map((d, i) => (
                                <motion.path
                                    key={i}
                                    d={d}
                                    fill="none"
                                    stroke="#0f766e"
                                    strokeWidth="2"
                                    strokeDasharray="4 4"
                                    opacity="0.3"
                                    animate={{ strokeDashoffset: [0, -24] }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                            ))}
                        </svg>

                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 items-center w-full">

                            {/* LEFT RIBBONS */}
                            <div className="flex flex-col gap-24 items-end">
                                {/* Ribbon 1 */}
                                <motion.div
                                    animate={floatingAnimation}
                                    className="relative group w-40"
                                >
                                    <div className="relative bg-white/90 backdrop-blur-sm border-l-2 border-teal-500 rounded-r-md shadow-sm p-3 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-l-4">
                                        <h4 className="text-[10px] font-bold text-teal-900 uppercase tracking-wider mb-0.5">Treatable</h4>
                                        <p className="text-xl font-extrabold text-gray-900 leading-none">68.1%</p>
                                    </div>
                                    <div className="absolute top-1/2 -right-1 w-2 h-2 bg-teal-500 rounded-full border border-white z-10 animate-pulse"></div>
                                </motion.div>

                                {/* Ribbon 2 */}
                                <motion.div
                                    animate={floatingAnimation}
                                    transition={{ delay: 1 }} // Staggered float
                                    className="relative group w-44 -mr-4"
                                >
                                    <div className="relative bg-white/90 backdrop-blur-sm border-l-2 border-teal-500 rounded-r-md shadow-sm p-3 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-l-4">
                                        <h4 className="text-[10px] font-bold text-teal-900 uppercase tracking-wider mb-0.5">Preventable</h4>
                                        <p className="text-[9px] text-teal-700 font-medium mb-0.5 leading-tight">(Ophthalmic)</p>
                                        <p className="text-xl font-extrabold text-gray-900 leading-none">13.9%</p>
                                    </div>
                                    <div className="absolute top-1/2 -right-1 w-2 h-2 bg-teal-500 rounded-full border border-white z-10 animate-pulse"></div>
                                </motion.div>
                            </div>

                            {/* CENTER CORE - FLIP CARD */}
                            <div className="flex justify-center z-10 perspective-[1000px]">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0, rotateY: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    whileHover={{ rotateY: 180 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                                    className="relative w-48 h-48 [transform-style:preserve-3d] cursor-pointer"
                                >

                                    {/* FRONT FACE (Image) */}
                                    <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden shadow-[0_0_40px_rgba(20,184,166,0.4)] [backface-visibility:hidden] bg-white border-4 border-white/50 z-20">
                                        <img src={overviewImage} alt="Retinal visualization" className="w-full h-full object-cover scale-125 hover:scale-110 transition-transform duration-700" />
                                        {/* Subtle overlay */}
                                        <div className="absolute inset-0 bg-teal-900/10 pointer-events-none"></div>
                                    </div>

                                    {/* BACK FACE (Data) */}
                                    <div className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-br from-white to-teal-50 flex items-center justify-center p-4 border border-teal-100 shadow-[0_0_30px_rgba(20,184,166,0.2)] [backface-visibility:hidden] [transform:rotateY(180deg)] z-10">
                                        {/* Spinning rings */}
                                        <div className="absolute inset-0 rounded-full border border-teal-100/50 animate-[spin_8s_linear_infinite]"></div>
                                        <div className="absolute inset-2 rounded-full border-2 border-dashed border-teal-200/50 animate-[spin_12s_linear_infinite_reverse]"></div>

                                        <div className="text-center relative z-10">
                                            <h3 className="text-3xl font-black text-gray-900 mb-1 tracking-tighter leading-none">92.9%</h3>
                                            <p className="text-[10px] font-bold text-teal-700 uppercase tracking-widest leading-tight">Avoidable<br />Blindness</p>
                                        </div>
                                    </div>

                                </motion.div>
                            </div>

                            {/* RIGHT RIBBONS */}
                            <div className="flex flex-col gap-24 items-start">
                                {/* Ribbon 3 */}
                                <motion.div
                                    animate={floatingAnimation}
                                    transition={{ delay: 0.5 }}
                                    className="relative group w-40"
                                >
                                    <div className="relative bg-white/90 backdrop-blur-sm border-r-2 border-teal-500 rounded-l-md shadow-sm p-3 text-right transition-all hover:-translate-y-1 hover:shadow-lg hover:border-r-4">
                                        <h4 className="text-[10px] font-bold text-teal-900 uppercase tracking-wider mb-0.5">Preventable</h4>
                                        <p className="text-[9px] text-teal-700 font-medium mb-0.5 leading-tight">(PHC)</p>
                                        <p className="text-xl font-extrabold text-gray-900 leading-none">10.9%</p>
                                    </div>
                                    <div className="absolute top-1/2 -left-1 w-2 h-2 bg-teal-500 rounded-full border border-white z-10 animate-pulse"></div>
                                </motion.div>

                                {/* Ribbon 4 */}
                                <motion.div
                                    animate={floatingAnimation}
                                    transition={{ delay: 1.5 }}
                                    className="relative group w-40 -ml-4"
                                >
                                    <div className="relative bg-white/90 backdrop-blur-sm border-r-2 border-red-400 rounded-l-md shadow-sm p-3 text-right transition-all hover:-translate-y-1 hover:shadow-lg hover:border-r-4">
                                        <h4 className="text-[10px] font-bold text-red-900 uppercase tracking-wider mb-0.5">Unavoidable</h4>
                                        <p className="text-xl font-extrabold text-gray-900 leading-none">7.1%</p>
                                    </div>
                                    <div className="absolute top-1/2 -left-1 w-2 h-2 bg-red-400 rounded-full border border-white z-10 animate-pulse"></div>
                                </motion.div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Overview;
