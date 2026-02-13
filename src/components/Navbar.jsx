import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/tanuh.avif';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Solutions', href: '#solutions' },
        { name: 'Team', href: '#team' },
        { name: 'IEC', href: '#iec' },
        { name: 'Careers', href: '#careers' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled
                ? 'bg-teal-50/80 backdrop-blur-xl shadow-lg border-teal-100/50 py-3'
                : 'bg-transparent border-transparent py-6'
                }`}
        >
            <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo Section */}
                    <div className="flex-shrink-0 flex items-center gap-3 group cursor-pointer">
                        <div className="relative">
                            <motion.div
                                className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                                animate={{ opacity: [0, 0.5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <img
                                src={logo}
                                alt="TANUH Logo"
                                className="h-10 w-auto object-contain relative z-10 transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                        <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${scrolled ? 'text-teal-900' : 'text-gray-800'}`}>
                            TANUH
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-2">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="relative px-4 py-2 text-sm font-medium text-gray-600 transition-colors duration-300 group"
                            >
                                <span className="relative z-10 group-hover:text-teal-600 transition-colors duration-300">{link.name}</span>
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                                <span className="absolute inset-0 bg-teal-50 rounded-lg scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 -z-0"></span>
                            </a>
                        ))}

                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="ml-6 flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-teal-500 to-emerald-500 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300 group"
                        >
                            Get in Touch
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg text-gray-600 hover:text-teal-600 hover:bg-teal-50 transition-colors focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-teal-100 shadow-xl overflow-hidden"
                    >
                        <div className="px-6 py-8 space-y-2">
                            {links.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="block px-4 py-3 rounded-xl text-base font-medium text-gray-600 hover:text-teal-600 hover:bg-teal-50 transition-all duration-200"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <div className="pt-6 px-4">
                                <motion.a
                                    href="#contact"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="flex items-center justify-center w-full px-6 py-3 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-teal-500 to-emerald-500 shadow-lg shadow-teal-500/25 active:scale-95 transition-all duration-200"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get in Touch
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
