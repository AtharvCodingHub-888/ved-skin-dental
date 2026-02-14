"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar } from "lucide-react";
import { useEffect } from "react";

interface TreatmentModalProps {
    treatment: {
        icon: React.ElementType;
        title: string;
        brief: string;
        detail: string;
        category: string;
    } | null;
    onClose: () => void;
}

export default function TreatmentModal({ treatment, onClose }: TreatmentModalProps) {
    useEffect(() => {
        if (treatment) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [treatment]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    return (
        <AnimatePresence>
            {treatment && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white dark:bg-dark-card rounded-2xl max-w-lg w-full shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden"
                    >
                        {/* Header accent */}
                        <div className="h-1.5 bg-gradient-to-r from-accent via-teal-400 to-accent" />

                        <div className="p-6 sm:p-8">
                            {/* Close */}
                            <div className="flex items-start justify-between mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                                        <treatment.icon className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="font-playfair font-bold text-xl text-primary dark:text-white">
                                            {treatment.title}
                                        </h3>
                                        <span className="text-xs text-accent font-inter font-semibold uppercase tracking-wider">
                                            {treatment.category}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                                    aria-label="Close modal"
                                >
                                    <X className="w-5 h-5 text-text-muted dark:text-gray-400" />
                                </button>
                            </div>

                            {/* Content */}
                            <p className="text-text-muted dark:text-gray-300 font-inter leading-relaxed mb-6">
                                {treatment.detail}
                            </p>

                            {/* CTA */}
                            <a
                                href="#contact"
                                onClick={onClose}
                                className="btn-primary w-full justify-center"
                            >
                                <Calendar className="w-4 h-4" />
                                Book for {treatment.title}
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
