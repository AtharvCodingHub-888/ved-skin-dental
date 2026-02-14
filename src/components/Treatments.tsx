"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    Sparkles, Droplets, Sun, Zap,
    Scissors, Syringe, HeartPulse,
    Smile, AlignLeft, Gem, CircleDot,
} from "lucide-react";
import TreatmentModal from "./TreatmentModal";

interface Treatment {
    icon: React.ElementType;
    title: string;
    brief: string;
    detail: string;
    category: "skin" | "hair" | "dental";
    image: string;
}

const treatments: Treatment[] = [
    {
        icon: Sparkles,
        title: "Acne & Scar Treatment",
        brief: "Advanced protocols for clear, healthy skin",
        detail: "Comprehensive acne management combining chemical peels, micro-needling, PRP, and laser therapy to treat active acne and reduce scarring effectively. Customized protocols based on skin type and severity.",
        category: "skin",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    },
    {
        icon: Sun,
        title: "Pigmentation & Skin Brightening",
        brief: "Even-toned, luminous complexion",
        detail: "Targeted treatments for melasma, sun damage, and uneven skin tone using Q-switched lasers, chemical peels, and medical-grade brightening formulations for visible, lasting results.",
        category: "skin",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9",
    },
    {
        icon: Droplets,
        title: "Anti-Ageing Procedures",
        brief: "Non-invasive rejuvenation therapies",
        detail: "Evidence-based anti-ageing treatments including Botox, dermal fillers, thread lifts, and HIFU for skin tightening. Subtle, natural results that restore youthful vitality.",
        category: "skin",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9",
    },
    {
        icon: Zap,
        title: "Laser Hair Reduction",
        brief: "FDA-approved diode laser technology",
        detail: "Permanent hair reduction using state-of-the-art diode laser systems. Safe for all skin types with comfortable treatment sessions. Packages available for full body, face, and targeted areas.",
        category: "skin",
        image: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df",
    },
    {
        icon: Scissors,
        title: "Hair Fall Management",
        brief: "Diagnosis-driven hair restoration",
        detail: "Thorough trichoscopic evaluation followed by customized treatment plans including medications, nutritional support, and advanced therapies like mesotherapy and low-level laser therapy.",
        category: "hair",
        image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    },
    {
        icon: Syringe,
        title: "PRP Therapy",
        brief: "Platelet-rich plasma for hair growth",
        detail: "Autologous PRP injections to stimulate dormant hair follicles and enhance hair density. Backed by clinical evidence, performed under sterile conditions with minimal downtime.",
        category: "hair",
        image: "https://images.unsplash.com/photo-1516549655169-df83a0774514",
    },
    {
        icon: HeartPulse,
        title: "Hair Restoration Consultation",
        brief: "Personalized assessment & planning",
        detail: "Comprehensive hair health evaluation including blood work review, scalp analysis, and lifestyle assessment. Personalized treatment roadmaps for sustainable hair restoration.",
        category: "hair",
        image: "https://images.unsplash.com/photo-1585553616435-2dc0a54e271d",
    },
    {
        icon: CircleDot,
        title: "Root Canal Treatment",
        brief: "Painless endodontic procedures",
        detail: "Modern root canal treatments using rotary instruments and apex locators for precision and comfort. Single-sitting procedures available with high success rates.",
        category: "dental",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95",
    },
    {
        icon: AlignLeft,
        title: "Braces & Aligners",
        brief: "Orthodontic correction for all ages",
        detail: "Traditional metal braces, ceramic braces, and clear aligner systems for teeth straightening. Digital treatment planning ensures predictable, efficient orthodontic results.",
        category: "dental",
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787",
    },
    {
        icon: Smile,
        title: "Cosmetic Smile Design",
        brief: "Transform your smile with precision",
        detail: "Digital smile design combining veneers, teeth whitening, gum contouring, and composite bonding. Preview your new smile before treatment begins.",
        category: "dental",
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe",
    },
    {
        icon: Gem,
        title: "Dental Implants",
        brief: "Permanent tooth replacement solutions",
        detail: "Titanium dental implants for single tooth, multiple teeth, or full-arch replacement. 3D CBCT-guided implant placement for precision, safety, and long-term success.",
        category: "dental",
        image: "https://images.unsplash.com/photo-1588776813186-6bd6c52680d8",
    },
];

const tabs = [
    { id: "skin" as const, label: "Skin & Aesthetic" },
    { id: "hair" as const, label: "Hair" },
    { id: "dental" as const, label: "Dental" },
];

export default function Treatments() {
    const [activeTab, setActiveTab] = useState<"skin" | "hair" | "dental">("skin");
    const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

    const filtered = treatments.filter((t) => t.category === activeTab);

    return (
        <section id="treatments" className="section-padding bg-surface-light dark:bg-dark-bg">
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
                        Our Specialties
                    </span>
                    <h2 className="section-title mb-4">
                        Treatments We Offer
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Evidence-based care across dermatology, hair restoration, and modern dentistry.
                    </p>
                </motion.div>

                {/* Category Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5 }}
                    className="flex justify-center gap-2 mb-10 sm:mb-14"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-5 sm:px-6 py-2.5 rounded-xl text-sm font-inter font-semibold transition-all duration-300 ${activeTab === tab.id
                                ? "bg-accent text-white shadow-lg shadow-accent/20"
                                : "bg-gray-100 dark:bg-white/5 text-text-muted dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </motion.div>

                {/* Treatment Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map((treatment, i) => (
                        <motion.div
                            key={treatment.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                        >
                            <button
                                onClick={() => setSelectedTreatment(treatment)}
                                className="card group text-left w-full h-full overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 transition-all duration-500"
                            >
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={treatment.image}
                                        alt={treatment.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                                    <div className="absolute bottom-4 left-4 p-2 rounded-lg bg-white/10 backdrop-blur-md">
                                        <treatment.icon className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="font-inter font-bold text-lg text-primary dark:text-white mb-2 group-hover:text-accent transition-colors">
                                        {treatment.title}
                                    </h3>
                                    <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed line-clamp-3 mb-4">
                                        {treatment.brief}
                                    </p>
                                    <span className="mt-auto inline-block text-xs font-inter font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        Learn More →
                                    </span>
                                </div>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <TreatmentModal
                treatment={selectedTreatment}
                onClose={() => setSelectedTreatment(null)}
            />
        </section>
    );
}
