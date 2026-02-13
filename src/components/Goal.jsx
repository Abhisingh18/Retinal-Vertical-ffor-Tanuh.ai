import React, { useEffect, useRef, useState } from 'react';
import { Eye, Scan, Activity, Database, Wifi, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Goal = () => {
    // RIBBON DATA (Strict Content Lock)
    const leftRibbons = [
        {
            title: "AI for Eyecare",
            points: ["Fundus analysis", "Automated, accurate reports", "Integrated chatbot assistance"]
        },
        {
            title: "Last-Mile Vision Care",
            points: ["Empowers frontline providers", "Reaches underserved communities"]
        }
    ];

    const rightRibbons = [
        {
            title: "Complete Diagnosis",
            points: ["Automated disease detection", "Precise retinal segmentation", "Identifies key biomarkers"]
        },
        {
            title: "Research-Backed",
            points: ["Translates research to reality", "Multiple published studies", "Rigorous testing, validation"]
        }
    ];

    // Data for the existing Light Cards (Strategic Goals - Retained as secondary)
    const lightGoals = [
        {
            title: "Identify Major Eye Diseases",
            description: "To identify major eye diseases, including glaucoma, diabetic and hypertensive retinopathy, and age-related macular degeneration.",
            icon: Eye,
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            title: "Comprehensive Retinal Analysis",
            description: "To provide a comprehensive retinal analysis, including abnormality detection, retinal segmentation, and visual explanations for decisions, and generate a comprehensive report.",
            icon: Scan,
            color: "text-teal-500",
            bg: "bg-teal-50"
        },
        {
            title: "Conduct Pilot Studies",
            description: "To conduct pilot studies across multiple PHCs, validate the performance, and fine-tune the AI models based on the data collected from the pilot study.",
            icon: Activity,
            color: "text-indigo-500",
            bg: "bg-indigo-50"
        },
        {
            title: "Create Annotated Dataset",
            description: "To create a comprehensive, annotated dataset of retinal fundus images from the Indian population collected during the pilot study.",
            icon: Database,
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            title: "Develop Edge Solution",
            description: "To develop an edge solution for performing screening in remote locations without proper internet access.",
            icon: Wifi,
            color: "text-rose-500",
            bg: "bg-rose-50"
        }
    ];

    return (
        <section className="py-24 bg-teal-50 relative overflow-hidden">
            {/* Soft Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-teal-50/50 to-white/50 pointer-events-none"></div>

            <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 relative z-10">

                {/* SECTION HEADING */}
                <div className="text-center mb-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-xs font-bold tracking-wider uppercase mb-4">
                        Our Goal
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        AI System Architecture
                    </h2>
                </div>

                {/* --- AI CORE SYSTEM ARCHITECTURE --- */}
                <div className="relative mb-32 hidden lg:flex items-center justify-center min-h-[600px]">

                    {/* SVG CONNECTOR LAYER */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
                        {/* Define Gradients/Filters if needed */}
                        <defs>
                            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#0f766e" stopOpacity="0.2" />
                                <stop offset="50%" stopColor="#0f766e" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#0f766e" stopOpacity="0.2" />
                            </linearGradient>
                        </defs>

                        {/* Connecting Lines - Hardcoded roughly for 3-column layout */}
                        {/* Left Top to Center */}
                        <path d="M 350 150 C 450 150, 450 300, 600 300" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
                        {/* Left Bottom to Center */}
                        <path d="M 350 450 C 450 450, 450 300, 600 300" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
                        {/* Right Top to Center */}
                        <path d="M 1150 150 C 1050 150, 1050 300, 900 300" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
                        {/* Right Bottom to Center */}
                        <path d="M 1150 450 C 1050 450, 1050 300, 900 300" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" />
                    </svg>

                    <div className="grid grid-cols-12 w-full gap-8 items-center">

                        {/* LEFT MODULES (Ribbons) */}
                        <div className="col-span-3 flex flex-col gap-24 items-end">
                            {leftRibbons.map((ribbon, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: -50, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.6, delay: idx * 0.2 }}
                                    className="relative w-80 bg-white/90 backdrop-blur-sm p-6 rounded-l-2xl rounded-r-sm shadow-[0_8px_30px_rgb(20,184,166,0.15)] border-l-4 border-teal-500 border-t border-b border-r border-teal-50"
                                    style={{
                                        clipPath: "polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%)" // Subtle ribbon point right
                                    }}
                                >
                                    <h3 className="text-lg font-bold text-teal-900 mb-3">{ribbon.title}</h3>
                                    <ul className="space-y-2">
                                        {ribbon.points.map((pt, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>

                        {/* CENTER CORE (AI Circle) */}
                        <div className="col-span-6 flex justify-center z-10">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative w-80 h-80 rounded-full bg-gradient-to-br from-white to-teal-50 shadow-[0_0_60px_rgba(20,184,166,0.2)] flex items-center justify-center p-10 text-center border border-teal-100/50"
                            >
                                <div className="absolute inset-4 rounded-full border border-teal-100/30 animate-pulse"></div>
                                <div className="relative z-10">
                                    <div className="mb-4 flex justify-center">
                                        <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
                                            <Activity size={24} />
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                                        Comprehensive Ophthalmic Diagnostics & Last-Mile Vision Care <br />
                                        <span className="text-teal-600 block mt-2 text-sm uppercase tracking-widest">Powered by AI</span>
                                    </h3>
                                </div>
                            </motion.div>
                        </div>

                        {/* RIGHT MODULES (Ribbons) */}
                        <div className="col-span-3 flex flex-col gap-24 items-start">
                            {rightRibbons.map((ribbon, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ x: 50, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.6, delay: idx * 0.2 }}
                                    className="relative w-80 bg-white/90 backdrop-blur-sm p-6 rounded-r-2xl rounded-l-sm shadow-[0_8px_30px_rgb(20,184,166,0.15)] border-r-4 border-teal-500 border-t border-b border-l border-teal-50"
                                    style={{
                                        clipPath: "polygon(5% 0%, 100% 0%, 100% 100%, 5% 100%, 0% 50%)" // Subtle ribbon point left
                                    }}
                                >
                                    <h3 className="text-lg font-bold text-teal-900 mb-3 pl-4">{ribbon.title}</h3>
                                    <ul className="space-y-2 pl-4">
                                        {ribbon.points.map((pt, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* MOBILE VIEW (Stacked) */}
                <div className="lg:hidden flex flex-col gap-8 mb-20 items-center">
                    {/* Center Core Mobile */}
                    <div className="w-72 h-72 rounded-full bg-gradient-to-br from-white to-teal-50 shadow-xl flex items-center justify-center p-6 text-center border-4 border-teal-50 mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 leading-snug">
                                Comprehensive Ophthalmic Diagnostics & Last-Mile Vision Care <br />
                                <span className="text-teal-600 block mt-2 text-sm uppercase tracking-widest">Powered by AI</span>
                            </h3>
                        </div>
                    </div>

                    {/* Modules Stacked */}
                    {[...leftRibbons, ...rightRibbons].map((ribbon, idx) => (
                        <div key={idx} className="w-full max-w-sm bg-slate-900 text-white p-6 rounded-xl shadow-lg border-l-4 border-teal-500">
                            <h3 className="text-lg font-bold text-teal-300 mb-3">{ribbon.title}</h3>
                            <ul className="space-y-2">
                                {ribbon.points.map((pt, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                                        {pt}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* SECONDARY SECTION: Strategic Objectives (Light Cards) */}
                {/* SECONDARY SECTION: Strategic Objectives (Advanced Animation) */}
                <div className="border-t border-teal-100/50 pt-24 relative">
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"></div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16 relative z-10"
                    >
                        <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wider uppercase mb-4 border border-blue-100">
                            <Activity size={14} /> Mission
                        </span>
                        <h3 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-teal-800 to-gray-900">
                            Strategic Objectives
                        </h3>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.15
                                }
                            }
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {lightGoals.map((goal, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
                                }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="bg-white/60 backdrop-blur-md rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(13,148,136,0.15)] border border-white/50 hover:border-teal-200/50 transition-all duration-300 group h-full flex flex-col relative overflow-hidden"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${goal.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                                    <motion.div
                                        animate={{ rotate: [0, 5, -5, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <goal.icon className={`${goal.color}`} size={32} />
                                    </motion.div>
                                    {/* Icon Glow */}
                                    <div className={`absolute inset-0 ${goal.bg} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-700 transition-colors">{goal.title}</h3>
                                <p className="text-gray-600 leading-relaxed flex-grow font-medium text-sm">
                                    {goal.description}
                                </p>

                                {/* Decorative corner gradient */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-50/0 to-teal-50/50 rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Goal;
