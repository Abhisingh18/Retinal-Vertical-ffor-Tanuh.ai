
import React from 'react';
import { User, Globe, Linkedin, Mail } from 'lucide-react'; // Added icons for social/web
import { motion } from 'framer-motion';

import chandraImg from '../assets/chandra_sekhar.jpg';
import radhikaImg from '../assets/radhika_tandon.jpeg';
import adityaImg from '../assets/aditya_barigali.jpeg';
import anaghaImg from '../assets/anagha_unnikrishnan.jpeg';
import prathamImg from '../assets/pratham_haritz.jpg';
import yashImg from '../assets/yash_shingare.avif';
import allenImg from '../assets/allen_patnaik.webp';
import sasidharImg from '../assets/sasidhar_alavala.avif';
import ashishImg from '../assets/ashish_kumar.jpeg';
import parthImg from '../assets/parth_gupte.jpeg';
import partner1 from '../assets/partner_logo_1.png';
import partner2 from '../assets/partner_logo_2.png';

// --- COMPONENTS ---

const LeadershipCard = ({ name, role, affiliation, image, website }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="relative group bg-white/70 backdrop-blur-md border border-white/50 rounded-2xl p-6 shadow-sm hover:shadow-[0_20px_40px_rgba(13,148,136,0.1)] transition-all duration-300 max-w-lg w-full flex flex-col sm:flex-row items-center gap-6 overflow-hidden"
    >
        {/* Decorative background gradients */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

        <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:scale-105 transition-transform duration-500 bg-gray-100">
                {image ? (
                    <img src={image} alt={name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <User size={40} />
                    </div>
                )}
            </div>
            {/* Status Dot */}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-teal-500 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            </div>
        </div>

        <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-teal-700 transition-colors">
                {website ? (
                    <a href={website} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-teal-500 underline-offset-4 flex items-center justify-center sm:justify-start gap-2">
                        {name} <Globe size={14} className="opacity-50" />
                    </a>
                ) : name}
            </h3>
            <p className="text-teal-600 font-bold text-sm mb-2 uppercase tracking-wider">{role}</p>
            <p className="text-gray-500 text-sm leading-relaxed">{affiliation}</p>
        </div>
    </motion.div>
);

const TeamMemberCard = ({ name, role, image }) => (
    <motion.div
        variants={{
            hidden: { opacity: 0, scale: 0.9 },
            visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.4 } }
        }}
        whileHover={{ y: -8 }}
        className="group relative bg-white rounded-2xl p-4 shadow-sm hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300"
    >
        <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100 relative">
            {image ? (
                <img src={image} alt={name} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <User size={48} />
                </div>
            )}
            {/* Overlay Gradient on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <div className="text-center">
            <h4 className="font-bold text-gray-900 group-hover:text-teal-700 transition-colors">{name}</h4>
            <p className="text-xs font-semibold text-gray-500 uppercase mt-1">{role}</p>
        </div>
    </motion.div>
);


const Team = () => {
    const leadership = [
        {
            name: "Chandra Sekhar Seelamantula",
            role: "Principal Investigator",
            affiliation: "Professor, Department of Electrical Engineering, IISc",
            isLead: true,
            image: chandraImg,
            website: "https://ee.iisc.ac.in/chandra-sekhar-seelamantula/"
        },
        {
            name: "Radhika Tandon",
            role: "Co-Principal Investigator",
            affiliation: "Professor, Ophthalmology, AIIMS",
            isLead: true,
            image: radhikaImg
        }
    ];

    const teamMembers = [
        { name: "Aditya Barigali", role: "Program Manager", image: adityaImg },
        { name: "Anagha Unnikrishnan", role: "Public Health Specialist", image: anaghaImg },
        { name: "Allen Patnaik", role: "Research Staff Member", image: allenImg },
        { name: "Ashish Kumar Meena", role: "Project Associate", image: ashishImg },
        { name: "Sasidhar Alavala", role: "Project Associate", image: sasidharImg },
        { name: "Yash Shingare", role: "Project Associate", image: yashImg },
        { name: "Pratham Haritz", role: "Project Associate", image: prathamImg },
        { name: "Parth Gupte", role: "Project Associate", image: parthImg }
    ];

    return (
        <section className="py-28 relative overflow-hidden bg-slate-50">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-50 via-white to-slate-50 -z-10"></div>
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-200/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-200/20 blur-[100px] rounded-full"></div>

            <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">

                {/* SECTION HEADING */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
                        Meet the Minds
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
                        A collaboration of leading researchers, engineers, and medical professionals.
                    </p>
                </motion.div>

                {/* LEADERSHIP SECTION */}
                <div className="flex flex-col md:flex-row justify-center gap-8 mb-24 px-4">
                    {leadership.map((member, idx) => (
                        <LeadershipCard key={idx} {...member} />
                    ))}
                </div>

                {/* TEAM GRID */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                    className="mb-24"
                >
                    <div className="flex items-center gap-4 mb-10 px-4">
                        <div className="h-px flex-grow bg-gradient-to-r from-transparent via-teal-200 to-transparent"></div>
                        <span className="text-sm font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-4 py-1 rounded-full border border-teal-100">Core Team</span>
                        <div className="h-px flex-grow bg-gradient-to-r from-transparent via-teal-200 to-transparent"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                        {teamMembers.map((member, idx) => (
                            <TeamMemberCard key={idx} {...member} />
                        ))}
                    </div>
                </motion.div>

                {/* PARTNERS SECTION */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center bg-white/60 backdrop-blur-xl rounded-3xl p-12 border border-white/50 shadow-sm mx-auto max-w-4xl"
                >
                    <h3 className="text-lg font-semibold text-gray-400 uppercase tracking-widest mb-10">Trusted & Supported By</h3>
                    <div className="flex flex-wrap justify-center items-center gap-16 grayscale hover:grayscale-0 transition-all duration-700">
                        {/* Partner Logos */}
                        <div className="h-24 md:h-32 opacity-60 hover:opacity-100 transition-opacity duration-300">
                            <img src={partner1} alt="Collaborator 1" className="h-full w-auto object-contain" />
                        </div>
                        <div className="h-24 md:h-32 opacity-60 hover:opacity-100 transition-opacity duration-300">
                            <img src={partner2} alt="Collaborator 2" className="h-full w-auto object-contain" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Team;
