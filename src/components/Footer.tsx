"use client";

import { Heart } from "lucide-react";

const footerLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Contact", href: "#contact" },
    { label: "Instagram", href: "https://instagram.com" },
];

export default function Footer() {
    return (
        <footer className="bg-primary dark:bg-dark-card border-t border-white/5">
            <div className="container-main px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-teal-400 flex items-center justify-center">
                                <span className="text-white font-playfair font-bold text-sm">V</span>
                            </div>
                            <div>
                                <p className="font-playfair font-bold text-lg text-white leading-none">
                                    Ved Clinic
                                </p>
                                <p className="text-[10px] text-gray-500 font-inter tracking-widest uppercase">
                                    Skin &amp; Dental
                                </p>
                            </div>
                        </div>
                        <p className="text-gray-400 font-inter text-sm leading-relaxed max-w-xs">
                            Ved Skin &amp; Dental Clinic<br />
                            Kolhapur, Maharashtra, India
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-inter font-bold text-sm text-white mb-4 uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <div className="space-y-2.5">
                            {footerLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.href.startsWith("http") ? "_blank" : undefined}
                                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                    className="block text-sm text-gray-400 hover:text-accent transition-colors font-inter"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Tagline */}
                    <div>
                        <h4 className="font-inter font-bold text-sm text-white mb-4 uppercase tracking-wider">
                            Our Promise
                        </h4>
                        <p className="text-gray-400 text-sm font-inter leading-relaxed italic">
                            &ldquo;Clinical Excellence. Aesthetic Precision. Trusted Care.&rdquo;
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/10 mb-6" />

                {/* Bottom */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500 font-inter">
                        © {new Date().getFullYear()} Ved Skin &amp; Dental Clinic. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-600 font-inter flex items-center gap-1">
                        Digital Experience by{" "}
                        <span className="text-gray-400 font-semibold">Mythos AI Agency</span>
                        <Heart className="w-3 h-3 text-accent inline-block ml-1" />
                    </p>
                </div>
            </div>
        </footer>
    );
}
