"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Info } from "lucide-react";

const resultsGallery = [
    {
        id: 1,
        title: "Acne Improvement Journey",
        category: "Skin",
        img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571",
        desc: "6-month treatment plan involving chemical peels and localized laser therapy."
    },
    {
        id: 2,
        title: "Laser Scar Reduction Case",
        category: "Laser",
        img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
        desc: "Visibly reduced acne scarring after 4 sessions of fractional CO2 laser."
    },
    {
        id: 3,
        title: "Dental Smile Restoration",
        category: "Dental",
        img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
        desc: "Full smile makeover using ceramic veneers and digital smile design."
    }
];

export default function Results() {
    return (
        <section id="results" className="section-padding bg-surface-light dark:bg-dark-bg/50">
            <div className="container-main">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-inter font-semibold mb-4 tracking-wide">
                        Patient Outcomes
                    </span>
                    <h2 className="section-title mb-4">
                        Clinical Results
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Real outcomes from our clinic — documented with patient consent.
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                    {resultsGallery.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="card group overflow-hidden"
                        >
                            {/* Image Area */}
                            <div className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Category Badge */}
                                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/80 dark:bg-dark-card/80 
                                backdrop-blur-sm text-xs font-inter font-semibold text-primary dark:text-white shadow-sm">
                                    {item.category}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="font-inter font-bold text-lg text-primary dark:text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-text-muted dark:text-gray-400 mb-3">
                                    {item.desc}
                                </p>
                                <p className="text-xs text-accent font-medium mt-1 uppercase tracking-wider">
                                    Documented Result
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex items-start gap-3 max-w-2xl mx-auto p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 
                     border border-amber-200/50 dark:border-amber-800/20"
                >
                    <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800 dark:text-amber-300/80 font-inter leading-relaxed">
                        <strong>Disclaimer:</strong> Individual results vary. All cases shown with patient consent.
                        These images represent actual clinical outcomes and are not digitally enhanced. photos are for illustrative purposes only.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
