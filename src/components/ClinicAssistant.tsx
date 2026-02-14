"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Clock, MapPin, Calendar, Stethoscope, ChevronRight } from "lucide-react";

interface FAQItem {
    icon: React.ElementType;
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        icon: Clock,
        question: "What are the clinic timings?",
        answer: "We are open Monday to Saturday, 10:00 AM – 2:00 PM and 5:00 PM – 8:00 PM. Closed on Sundays and public holidays.",
    },
    {
        icon: MapPin,
        question: "Where is the clinic located?",
        answer: "Ved Skin & Dental Clinic is located in Kolhapur, Maharashtra. You can find us on Google Maps in the Location section below.",
    },
    {
        icon: Calendar,
        question: "How can I book an appointment?",
        answer: "You can book through our website form above, call us directly, or send a WhatsApp message. We typically confirm appointments within 24 hours.",
    },
    {
        icon: Stethoscope,
        question: "What treatments do you offer?",
        answer: "We specialize in Skin & Aesthetic treatments (acne, pigmentation, anti-ageing, laser), Hair care (PRP, hair fall management), and Dental care (root canal, braces, implants, smile design).",
    },
];

export default function ClinicAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeAnswer, setActiveAnswer] = useState<string | null>(null);

    return (
        <>
            {/* Floating Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent text-white shadow-2xl 
                   shadow-accent/30 hover:shadow-accent/50 hover:scale-105 flex items-center justify-center 
                   transition-all duration-300"
                aria-label="Open clinic assistant"
            >
                {isOpen ? (
                    <X className="w-6 h-6" />
                ) : (
                    <MessageSquare className="w-6 h-6" />
                )}
            </motion.button>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="fixed bottom-24 right-6 z-50 w-[340px] max-w-[calc(100vw-3rem)] 
                       bg-white dark:bg-dark-card rounded-2xl shadow-2xl border border-gray-100 
                       dark:border-white/10 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-primary to-primary-400 dark:from-accent/20 dark:to-accent/10 p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                                    <MessageSquare className="w-4 h-4 text-white dark:text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-inter font-bold text-sm text-white dark:text-white">
                                        Clinic Assistant
                                    </h3>
                                    <p className="text-[11px] text-white/60 dark:text-gray-400">
                                        Quick answers to common questions
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-4 max-h-80 overflow-y-auto">
                            {activeAnswer ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="space-y-3"
                                >
                                    <button
                                        onClick={() => setActiveAnswer(null)}
                                        className="text-xs font-inter font-semibold text-accent hover:underline"
                                    >
                                        ← Back to questions
                                    </button>
                                    <div className="p-3.5 rounded-xl bg-accent/5 dark:bg-accent/10 border border-accent/10">
                                        <p className="text-sm text-primary dark:text-gray-200 font-inter leading-relaxed">
                                            {activeAnswer}
                                        </p>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="space-y-2">
                                    <p className="text-xs text-text-muted dark:text-gray-500 font-inter mb-3">
                                        How can we help you today?
                                    </p>
                                    {faqs.map((faq) => (
                                        <button
                                            key={faq.question}
                                            onClick={() => setActiveAnswer(faq.answer)}
                                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-surface-light 
                                 dark:hover:bg-white/5 transition-colors text-left group"
                                        >
                                            <faq.icon className="w-4 h-4 text-accent flex-shrink-0" />
                                            <span className="text-sm font-inter text-primary dark:text-gray-200 flex-1">
                                                {faq.question}
                                            </span>
                                            <ChevronRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-3 border-t border-gray-100 dark:border-white/5">
                            <p className="text-[11px] text-text-muted dark:text-gray-600 font-inter text-center">
                                For detailed queries, please{" "}
                                <a href="#contact" onClick={() => setIsOpen(false)} className="text-accent hover:underline">
                                    book a consultation
                                </a>
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
