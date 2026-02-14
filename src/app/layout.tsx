import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClinicAssistant from "@/components/ClinicAssistant";
import { Phone, MessageCircle } from "lucide-react";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Ved Skin & Dental Clinic | Premium Dermatology & Dental Care in Kolhapur",
    description:
        "Advanced dermatology, aesthetic laser treatments, and modern dental care — delivered with clinical precision. Trusted clinic in Kolhapur, Maharashtra.",
    keywords: [
        "dermatologist kolhapur",
        "dental clinic kolhapur",
        "skin specialist kolhapur",
        "laser treatment kolhapur",
        "cosmetic dentistry kolhapur",
        "ved skin dental clinic",
        "PRP therapy kolhapur",
        "dental implants kolhapur",
    ],
    authors: [{ name: "Ved Skin & Dental Clinic" }],
    openGraph: {
        title: "Ved Skin & Dental Clinic | Kolhapur",
        description:
            "Advanced dermatology, aesthetic laser treatments, and modern dental care in Kolhapur.",
        type: "website",
        locale: "en_IN",
        siteName: "Ved Skin & Dental Clinic",
    },
    twitter: {
        card: "summary_large_image",
        title: "Ved Skin & Dental Clinic | Kolhapur",
        description:
            "Advanced dermatology, aesthetic laser treatments, and modern dental care in Kolhapur.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${playfair.variable} font-inter antialiased`}>
                <ThemeProvider>
                    <Navbar />
                    <main>{children}</main>
                    <Footer />


                    {/* Mobile Sticky Bottom Bar */}

                    <ClinicAssistant />
                </ThemeProvider>
            </body>
        </html>
    );
}
