import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_BG = "https://media.base44.com/images/public/user_6996ef10ede8c3d77c899509/0b5c3ff95_3cb0ac62-c4eb-460d-b08d-4bd7de915a7d.png";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <img
                    src={HERO_BG}
                    alt="Beautiful home exterior"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-5 text-center pt-24 pb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
                >
                    Professional Window & Door
                    <br />
                    <span className="text-accent">Installation You Can Trust</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-body text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed"
                >
                    Serving homeowners and local properties with quality craftsmanship
                    and reliable service.
                </motion.p>

                {/* Trust badge */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-10"
                >
                    <ShieldCheck className="w-5 h-5 text-accent" />
                    <span className="text-white font-body text-sm font-medium tracking-wide">
            Bonded & Insured
          </span>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a href="#contact">
                        <Button
                            size="lg"
                            className="bg-accent hover:bg-accent/90 text-accent-foreground font-body font-semibold text-base px-8 py-6 shadow-lg shadow-accent/20"
                        >
                            Request a Quote
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                    </a>
                    <a href="#services">
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 font-body font-semibold text-base px-8 py-6"
                        >
                            View Services
                        </Button>
                    </a>
                    <a
                        href="https://nextdoor.com/profile/01jydbBXF2Hjtk-pG"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Button
                            size="lg"
                            variant="ghost"
                            className="text-white/70 hover:text-white hover:bg-white/10 font-body text-base px-6 py-6"
                        >
                            Visit Our Nextdoor
                            <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-accent rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}