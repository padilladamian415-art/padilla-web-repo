import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_URL = "./logo.png";

const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-primary/95 backdrop-blur-md shadow-lg, px-5"
                    : "bg-transparent, px-5"
            }`}
        >
            <div className="flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3">
                    <img src={LOGO_URL} alt="Padilla's Windows & Doors" className="h-32 w-auto object-contain"/>
                    
                </a>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-white/80 hover:text-accent text-sm font-body font-medium tracking-wide transition-colors duration-300"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="#contact">
                        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-body font-semibold text-sm px-6">
                            Get a Free Quote
                        </Button>
                    </a>
                </div>

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-primary/98 backdrop-blur-md border-t border-white/10 overflow-hidden"
                    >
                        <div className="px-5 py-6 flex flex-col gap-4">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="text-white/90 hover:text-accent text-base font-body font-medium py-2 transition-colors"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a href="#contact" onClick={() => setMobileOpen(false)}>
                                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-body font-semibold w-full mt-2">
                                    Get a Free Quote
                                </Button>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}