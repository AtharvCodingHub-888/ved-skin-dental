"use client";

import { Calendar, MessageCircle, Shield, Zap, Award } from "lucide-react";

const trustSignals = [
    { icon: Shield, label: "Certified Specialists" },
    { icon: Zap, label: "Modern Laser Technology" },
    { icon: Award, label: "Kolhapur Trusted Clinic" },
];

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-neutral-900/20 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop"
                        alt="Modern Clinic Interior"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
                {/* Dark overlay */}
                <div className="absolute inset-0 z-20 bg-gradient-to-b from-primary/90 via-primary/80 to-primary/90 dark:from-dark-bg/95 dark:via-dark-bg/85 dark:to-dark-bg/95" />
                {/* Bottom fade */}
                <div className="absolute bottom-0 left-0 right-0 h-40 z-20 bg-gradient-to-t from-surface-light dark:from-dark-bg to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
                {/* Medical Pattern Overlay */}
                <div className="absolute inset-0 opacity-[0.05] bg-[url('/medical-pattern.svg')] bg-repeat"></div>

                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
            </div>

            <div className="relative z-10 container-main section-padding pt-32 sm:pt-36 lg:pt-40">
                <div className="max-w-4xl">
                    {/* Eyebrow */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm 
                       border border-white/20 mb-6 sm:mb-8 animate-fade-up">
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-white/80 text-sm font-inter font-medium tracking-wide">
                            Kolhapur&apos;s Premium Healthcare
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-up delay-100">
                        Ved Skin &amp;{" "}
                        <span className="text-accent">Dental</span>{" "}
                        Clinic
                    </h1>

                    {/* Subheadline */}
                    <p className="text-lg sm:text-xl text-white/70 font-inter max-w-2xl leading-relaxed mb-8 sm:mb-10 animate-fade-up delay-200">
                        Advanced dermatology, aesthetic laser treatments, and modern dental care
                        — delivered with clinical precision.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16 animate-fade-up delay-300">
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-accent text-white 
                         font-inter font-semibold text-base rounded-xl hover:bg-accent-500 
                         transition-all duration-300 hover:shadow-2xl hover:shadow-accent/30 active:scale-[0.98]"
                        >
                            <Calendar className="w-5 h-5" />
                            Book Consultation
                        </a>
                        <a
                            href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 border-2 border-white/25 
                         text-white font-inter font-semibold text-base rounded-xl hover:border-accent 
                         hover:text-accent hover:bg-accent/5 transition-all duration-300 active:scale-[0.98]
                         backdrop-blur-sm"
                        >
                            <MessageCircle className="w-5 h-5" />
                            WhatsApp Appointment
                        </a>
                    </div>

                    {/* Trust Signals */}
                    <div className="flex flex-wrap gap-4 sm:gap-6 animate-fade-up delay-500">
                        {trustSignals.map((signal) => (
                            <div
                                key={signal.label}
                                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 backdrop-blur-sm 
                           border border-white/10"
                            >
                                <signal.icon className="w-4 h-4 text-accent flex-shrink-0" />
                                <span className="text-sm text-white/80 font-inter font-medium">
                                    {signal.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tagline ribbon */}
            <div className="absolute bottom-8 left-0 right-0 z-10 text-center animate-fade-in">
                <p className="text-xs sm:text-sm text-white/40 dark:text-gray-600 font-inter tracking-[0.25em] uppercase">
                    Clinical Excellence · Aesthetic Precision · Trusted Care
                </p>
            </div>
        </section>
    );
}
