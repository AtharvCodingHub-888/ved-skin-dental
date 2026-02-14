"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BookOpen, Users, Stethoscope, Star } from "lucide-react";

const credentials = [
    {
        icon: Stethoscope,
        label: "10+ Years",
        sub: "Clinical Experience",
    },
    {
        icon: Award,
        label: "MD Dermatology",
        sub: "Board Certified",
    },
    {
        icon: BookOpen,
        label: "Evidence-Based",
        sub: "Latest Protocols",
    },
    {
        icon: Users,
        label: "Consultation First",
        sub: "Patient-Centric Approach",
    },
];

export default function DoctorProfile() {
    return (
        <section id="doctor" className="section-padding bg-white dark:bg-dark-bg">
            <div className="container-main">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden aspect-[3/4] sm:aspect-[4/5] shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                                alt="Dr. Priyanka Patil - Dermatologist"
                                fill
                                className="object-cover"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60"></div>

                            {/* Accent border */}
                            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent via-teal-400 to-accent" />
                        </div>

                        {/* Floating Badge 1 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="absolute bottom-8 -right-6 sm:-right-8 glass rounded-xl p-4 shadow-xl border-l-4 border-l-accent max-w-[200px]"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Award className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <p className="text-xs font-inter font-bold text-primary dark:text-white uppercase tracking-wider">Registered</p>
                                    <p className="text-sm font-inter font-semibold text-text-muted dark:text-gray-300">Dermatologist</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge 2 */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: -20 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="absolute top-12 -left-6 sm:-left-8 glass rounded-xl p-3 shadow-xl flex items-center gap-2"
                        >
                            <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                                <Stethoscope className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                            </div>
                            <span className="text-xs font-inter font-semibold text-primary dark:text-white">Laser Specialist</span>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-inter font-semibold mb-4 tracking-wide">
                            Meet Your Doctor
                        </span>

                        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white leading-tight mb-3">
                            Dr. Priyanka Patil
                        </h2>

                        <p className="text-accent font-inter font-semibold text-lg mb-6">
                            MD Dermatology | Cosmetic &amp; Laser Specialist
                        </p>

                        <p className="text-text-muted dark:text-gray-300 font-inter text-base sm:text-lg leading-relaxed mb-4">
                            Our clinic combines evidence-based medicine with aesthetic expertise.
                            Dr. Patil brings over a decade of experience in advanced dermatological care,
                            cosmetic procedures, and laser technology.
                        </p>
                        <p className="text-text-muted dark:text-gray-400 font-inter leading-relaxed mb-8">
                            Every treatment plan begins with a thorough consultation — understanding your concerns,
                            setting realistic expectations, and delivering results with clinical precision.
                        </p>

                        {/* Credentials Grid */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
                            {credentials.map((cred, i) => (
                                <motion.div
                                    key={cred.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className="flex items-center gap-3 p-3.5 rounded-xl bg-surface-light dark:bg-white/5 
                             border border-gray-100 dark:border-white/5"
                                >
                                    <cred.icon className="w-5 h-5 text-accent flex-shrink-0" />
                                    <div>
                                        <p className="font-inter font-bold text-sm text-primary dark:text-white">{cred.label}</p>
                                        <p className="text-xs text-text-muted dark:text-gray-500">{cred.sub}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <a href="#contact" className="btn-primary">
                            Book a Consultation
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
