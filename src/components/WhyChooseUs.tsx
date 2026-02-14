"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Microscope, Building2 } from "lucide-react";

const reasons = [
    {
        icon: Microscope,
        title: "Sterile Modern Equipment",
        description: "State-of-the-art FDA approved laser systems and sterilization protocols."
    },
    {
        icon: HeartHandshake,
        title: "Confidential Consultations",
        description: "Private, personalized care with strict patient data privacy."
    },
    {
        icon: ShieldCheck,
        title: "Evidence-Based Treatments",
        description: "All procedures follow international medical guidelines and safety standards."
    },
    {
        icon: Building2,
        title: "Trusted in Kolhapur",
        description: "A leading clinic for dermatology and dental care with high patient satisfaction."
    }
];

export default function WhyChooseUs() {
    return (
        <section className="section-padding bg-surface-light dark:bg-dark-bg relative overflow-hidden">
            {/* Background enhancement */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 blur-3xl rounded-l-full pointer-events-none" />

            <div className="container-main relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="section-title mb-4">
                        Why Patients Choose Ved Clinic
                    </h2>
                    <p className="section-subtitle mx-auto">
                        We prioritize safety, results, and patient comfort above all else.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reasons.map((reason, i) => (
                        <motion.div
                            key={reason.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="card p-6 border-t-4 border-t-accent hover:border-t-accent-600"
                        >
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 text-accent">
                                <reason.icon className="w-6 h-6" />
                            </div>
                            <h3 className="font-inter font-bold text-lg text-primary dark:text-white mb-2">
                                {reason.title}
                            </h3>
                            <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">
                                {reason.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
