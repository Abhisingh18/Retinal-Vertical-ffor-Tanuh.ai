import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const GetInvolved = () => {
    return (
        <section className="py-20 bg-medical-50">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Get Involved</h2>
                <p className="text-lg text-gray-600 mb-8">
                    We’d love to hear from potential partners, researchers, and collaborators.
                </p>
                <div className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-xl shadow-sm border border-medical-100">
                    <Mail className="text-primary" />
                    <a href="mailto:retinaldiseasedetection@tanuh.ai" className="text-lg font-medium text-gray-800 hover:text-primary transition-colors">
                        retinaldiseasedetection@tanuh.ai
                    </a>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-medical-900 text-white pt-16 pb-8">
            <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand & Address (Spans 2 columns on large screens) */}
                    <div className="col-span-1 lg:col-span-2">
                        <h3 className="text-2xl font-bold mb-2">TANUH</h3>
                        <p className="text-gray-400 mb-6 font-medium">
                            The AI Centre of Excellence in Healthcare
                        </p>

                        <div className="text-gray-400 text-sm leading-relaxed mb-6 space-y-1">
                            <p>AI Centre of Excellence in Healthcare</p>
                            <p>Indian Institute of Science</p>
                            <p>Seventh Floor, TCS Smart-X Hub</p>
                            <p>Bengaluru, India - 560 012</p>
                        </div>

                        <div className="space-y-2 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-medical-200">Email:</span>
                                <a href="mailto:info@tanuh.ai" className="hover:text-white transition-colors">info@tanuh.ai</a>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="font-semibold text-medical-200 mt-0.5">Telephone:</span>
                                <div>
                                    (080) 2293 4106 <span className="mx-1 text-gray-600">|</span> (080) 2293 4107
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Solutions */}
                    <div>
                        <h4 className="font-semibold text-lg mb-6 text-white">Solutions</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-medical-200 transition-colors">Breast Cancer Detection</a></li>
                            <li><a href="#" className="hover:text-medical-200 transition-colors">Oral Cancer Screening</a></li>
                            <li><a href="#" className="hover:text-medical-200 transition-colors">Diabetes Management</a></li>
                            <li><a href="#" className="hover:text-medical-200 transition-colors">Retinal Disease</a></li>
                            <li><a href="#" className="hover:text-medical-200 transition-colors">Mental Health</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div>
                        <h4 className="font-semibold text-lg mb-6 text-white">Company</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li><a href="#about" className="hover:text-medical-200 transition-colors">About</a></li>
                            <li><a href="#team" className="hover:text-medical-200 transition-colors">Team</a></li>
                            <li><a href="#iec" className="hover:text-medical-200 transition-colors">IEC</a></li>
                            <li><a href="#careers" className="hover:text-medical-200 transition-colors">Careers</a></li>
                            <li><a href="#contact" className="hover:text-medical-200 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
                    <p>&copy; 2025 by TANUH</p>
                </div>
            </div>
        </footer>
    );
};

export { GetInvolved, Footer };
