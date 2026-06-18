import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, MapPin, Star } from "lucide-react";

const TRUST_ITEMS = [
    { icon: ShieldCheck, label: "Bonded & Insured", desc: "Full protection for your peace of mind" },
    { icon: MapPin, label: "Locally Trusted", desc: "Proudly serving our local community" },
    { icon: Star, label: "Quality Guaranteed", desc: "Craftsmanship you can count on" },
];

export default function Trust() {
    return (
        <section className="py-20 md:py-28 bg-primary">
            <div className="max-w-6xl mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                        Why Homeowners Trust Us
                    </h2>
                    <p className="font-body text-white/60 text-lg max-w-xl mx-auto">
                        Serving our community with dependable, high-quality work.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TRUST_ITEMS.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/20 flex items-center justify-center mx-auto mb-5">
                                <item.icon className="w-8 h-8 text-accent" />
                            </div>
                            <h3 className="font-heading text-xl font-bold text-white mb-2">{item.label}</h3>
                            <p className="font-body text-white/60 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}