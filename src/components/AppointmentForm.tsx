"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const treatmentOptions = [
    "Skin & Aesthetic",
    "Acne & Scar Treatment",
    "Pigmentation & Brightening",
    "Anti-Ageing Procedures",
    "Laser Hair Reduction",
    "Hair Fall Management",
    "PRP Therapy",
    "Root Canal Treatment",
    "Braces & Aligners",
    "Cosmetic Smile Design",
    "Dental Implants",
    "General Consultation",
];

const dayOptions = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

export default function AppointmentForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        treatment: "",
        day: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
                setFormData({ name: "", phone: "", treatment: "", day: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }

        setTimeout(() => {
            if (status !== "idle") setStatus("idle");
        }, 5000);
    };

    const inputClass =
        "w-full px-4 py-3.5 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 " +
        "text-primary dark:text-white font-inter placeholder:text-text-muted/50 dark:placeholder:text-white/30 " +
        "focus:border-accent focus:ring-2 focus:ring-accent/20 dark:focus:ring-accent/10 outline-none transition-all duration-200";

    return (
        <section id="contact" className="section-padding bg-surface-light dark:bg-dark-bg relative overflow-hidden">
            <div className="container-main">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left — Copy */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-inter font-semibold mb-4 tracking-wide">
                            Get in Touch
                        </span>
                        <h2 className="section-title mb-4">
                            Request a Private<br />Consultation
                        </h2>
                        <p className="section-subtitle mb-8">
                            Share your details and our team will schedule your appointment at a
                            convenient time. All consultations are private and confidential.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-dark-card border border-gray-100 dark:border-white/5">
                                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                                <div>
                                    <p className="font-inter font-semibold text-sm text-primary dark:text-white">
                                        Quick Response
                                    </p>
                                    <p className="text-xs text-text-muted dark:text-gray-400">
                                        We respond within 24 hours
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-dark-card border border-gray-100 dark:border-white/5">
                                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                                <div>
                                    <p className="font-inter font-semibold text-sm text-primary dark:text-white">
                                        Private & Confidential
                                    </p>
                                    <p className="text-xs text-text-muted dark:text-gray-400">
                                        Your information is secure
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="card p-6 sm:p-8">
                            {status === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                                    </div>
                                    <h3 className="font-playfair font-bold text-2xl text-primary dark:text-white mb-2">
                                        Request Received!
                                    </h3>
                                    <p className="text-text-muted dark:text-gray-400 font-inter">
                                        Our team will contact you within 24 hours to confirm your appointment.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-inter font-medium text-primary dark:text-white mb-1.5">
                                            Full Name *
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your name"
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-inter font-medium text-primary dark:text-white mb-1.5">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="phone"
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+91 XXXXX XXXXX"
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="treatment" className="block text-sm font-inter font-medium text-primary dark:text-white mb-1.5">
                                            Treatment Interest *
                                        </label>
                                        <select
                                            id="treatment"
                                            required
                                            value={formData.treatment}
                                            onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                                            className={inputClass}
                                        >
                                            <option value="" className="bg-white dark:bg-gray-800">Select a treatment</option>
                                            {treatmentOptions.map((opt) => (
                                                <option key={opt} value={opt} className="bg-white dark:bg-gray-800">{opt}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="day" className="block text-sm font-inter font-medium text-primary dark:text-white mb-1.5">
                                            Preferred Day
                                        </label>
                                        <select
                                            id="day"
                                            value={formData.day}
                                            onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                                            className={inputClass}
                                        >
                                            <option value="" className="bg-white dark:bg-gray-800">Any day</option>
                                            {dayOptions.map((d) => (
                                                <option key={d} value={d} className="bg-white dark:bg-gray-800">{d}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-inter font-medium text-primary dark:text-white mb-1.5">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            rows={3}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="Any additional details..."
                                            className={`${inputClass} resize-none`}
                                        />
                                    </div>

                                    {status === "error" && (
                                        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-sm">
                                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                            Something went wrong. Please try again or call us directly.
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {status === "loading" ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                Request Consultation
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
