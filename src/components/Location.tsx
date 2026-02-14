"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone as PhoneIcon } from "lucide-react";

const hours = [
    { day: "Monday – Friday", time: "10:00 AM – 2:00 PM, 5:00 PM – 8:00 PM" },
    { day: "Saturday", time: "10:00 AM – 2:00 PM, 5:00 PM – 7:00 PM" },
    { day: "Sunday", time: "Closed" },
];

export default function Location() {
    return (
        <section id="location" className="section-padding bg-white dark:bg-dark-bg">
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
                        Find Us
                    </span>
                    <h2 className="section-title mb-4">
                        Visit Our Clinic
                    </h2>
                    <p className="section-subtitle mx-auto">
                        Conveniently located in the heart of Kolhapur, Maharashtra.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl overflow-hidden card"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122270.73784567252!2d74.12399225!3d16.70534095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000cdec07a29%3A0xece8ea642952e42f!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full"
                            title="Ved Skin & Dental Clinic Location"
                        />
                    </motion.div>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {/* Address */}
                        <div className="card p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h3 className="font-inter font-bold text-lg text-primary dark:text-white mb-1">
                                        Address
                                    </h3>
                                    <p className="text-text-muted dark:text-gray-400 font-inter leading-relaxed">
                                        Ved Skin &amp; Dental Clinic<br />
                                        Kolhapur, Maharashtra, India
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="card p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-5 h-5 text-accent" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-inter font-bold text-lg text-primary dark:text-white mb-3">
                                        Clinic Hours
                                    </h3>
                                    <div className="space-y-2.5">
                                        {hours.map((h) => (
                                            <div key={h.day} className="flex justify-between items-center gap-4">
                                                <span className="text-sm font-inter font-medium text-primary dark:text-gray-200">
                                                    {h.day}
                                                </span>
                                                <span className={`text-sm font-inter ${h.time === "Closed"
                                                        ? "text-red-500 dark:text-red-400 font-semibold"
                                                        : "text-text-muted dark:text-gray-400"
                                                    }`}>
                                                    {h.time}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Call Button */}
                        <a
                            href="tel:+919876543210"
                            className="card p-6 flex items-center gap-4 group hover:-translate-y-0.5 transition-transform duration-300"
                        >
                            <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 
                              group-hover:shadow-lg group-hover:shadow-accent/25 transition-shadow duration-300">
                                <PhoneIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-inter font-bold text-lg text-primary dark:text-white">
                                    Call Us
                                </h3>
                                <p className="text-accent font-inter font-semibold">
                                    +91 98765 43210
                                </p>
                            </div>
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
