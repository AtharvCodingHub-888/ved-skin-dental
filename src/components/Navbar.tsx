"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
    { label: "Treatments", href: "#treatments" },
    { label: "About Doctor", href: "#doctor" },
    { label: "Results", href: "#results" },
    { label: "Location", href: "#location" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "glass-strong shadow-lg shadow-black/5 dark:shadow-black/20"
                    : "bg-transparent"
                    }`}
            >
                <div className="container-main">
                    <div className="flex items-center justify-between h-16 sm:h-20 px-4 sm:px-6 lg:px-8">
                        {/* Logo */}
                        <a href="#" className="flex items-center gap-2 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-teal-400 flex items-center justify-center shadow-lg shadow-accent/20">
                                <span className="text-white font-playfair font-bold text-sm">V</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-playfair font-bold text-lg text-primary dark:text-white leading-none">
                                    Ved Clinic
                                </span>
                                <span className="text-[10px] text-text-muted dark:text-gray-500 font-inter tracking-widest uppercase">
                                    Skin &amp; Dental
                                </span>
                            </div>
                        </a>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="px-4 py-2 text-sm font-inter font-medium text-text-dark/70 dark:text-gray-300 
                             hover:text-accent dark:hover:text-accent transition-colors duration-200 rounded-lg
                             hover:bg-accent/5 dark:hover:bg-accent/10"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <button
                                onClick={toggleTheme}
                                className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/15 
                           transition-all duration-200"
                                aria-label="Toggle theme"
                            >
                                {theme === "dark" ? (
                                    <Sun className="w-4 h-4 text-yellow-400" />
                                ) : (
                                    <Moon className="w-4 h-4 text-primary" />
                                )}
                            </button>

                            <a
                                href="#contact"
                                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm 
                           font-inter font-semibold rounded-xl hover:bg-accent-500 transition-all duration-300 
                           hover:shadow-lg hover:shadow-accent/25 active:scale-[0.98]"
                            >
                                <Phone className="w-3.5 h-3.5" />
                                Book Appointment
                            </a>

                            <button
                                onClick={() => setMobileOpen(true)}
                                className="lg:hidden p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 
                           dark:hover:bg-white/15 transition-all duration-200"
                                aria-label="Open menu"
                            >
                                <Menu className="w-5 h-5 text-primary dark:text-white" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-white dark:bg-dark-bg flex flex-col"
                    >
                        <div className="flex items-center justify-between px-4 h-16">
                            <span className="font-playfair font-bold text-lg text-primary dark:text-white">
                                Ved Clinic
                            </span>
                            <button
                                onClick={() => setMobileOpen(false)}
                                className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10"
                                aria-label="Close menu"
                            >
                                <X className="w-5 h-5 text-primary dark:text-white" />
                            </button>
                        </div>

                        <div className="flex-1 flex flex-col items-center justify-center gap-6">
                            {navLinks.map((link, i) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-2xl font-playfair font-semibold text-primary dark:text-white 
                             hover:text-accent transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileOpen(false)}
                                className="mt-4 btn-primary text-lg"
                            >
                                <Phone className="w-5 h-5" />
                                Book Appointment
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
