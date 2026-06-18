import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, Heart } from "lucide-react";

const FEATURES = [
    { icon: Users, title: "Family Owned", desc: "Local business built on trust and community values" },
    { icon: Award, title: "Quality Craftsmanship", desc: "Expert installations that stand the test of time" },
    { icon: ShieldCheck, title: "Bonded & Insured", desc: "Your home and investment are always protected" },
    { icon: Heart, title: "Customer First", desc: "Your satisfaction is our top priority" },
];

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 bg-background">
            <div className="max-w-6xl mx-auto px-5">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
          <span className="font-body text-accent text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                        Built on Trust, Driven by Quality
                    </h2>
                    <p className="font-body text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
                        At Padilla's Windows & Doors, we're a local, family-oriented business dedicated
                        to providing homeowners with exceptional window and door installations. With years
                        of hands-on experience, we take pride in every project — treating your home with
                        the same care we'd give our own. We are fully bonded and insured, so you can trust
                        that your investment is protected from start to finish. Our commitment to quality
                        craftsmanship, honest communication, and dependable service has made us a trusted
                        name in the community.
                    </p>
                </motion.div>

                {/* Feature cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURES.map((feat, i) => (
                        <motion.div
                            key={feat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-card border border-border rounded-xl p-7 text-center hover:shadow-lg hover:border-accent/30 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                                <feat.icon className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="font-heading text-lg font-bold text-foreground mb-2">{feat.title}</h3>
                            <p className="font-body text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}