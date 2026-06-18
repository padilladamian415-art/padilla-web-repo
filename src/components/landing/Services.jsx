import React from "react";
import { motion } from "framer-motion";
import { DoorOpen, Columns2 } from "lucide-react";

const DOOR_SERVICES = [
    "Entry Doors",
    "Sliding Doors",
    "Interior Doors",
    "Shower Doors",
    "French Doors",
    "Closet Doors",
    "Patio Doors",
];

const WINDOW_SERVICES = [
    "Bay Windows",
    "Sliding Windows",
    "Casement Windows",
    "Single Hung Windows",
    "Double Hung Windows",
    "Fixed Windows",
];

function ServiceCategory({ icon: Icon, title, services, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className="bg-card border border-border rounded-2xl p-8 md:p-10"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
                    <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{title}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service, i) => (
                    <div
                        key={service}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors duration-200"
                    >
                        <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        <span className="font-body text-foreground font-medium text-base">{service}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

export default function Services() {
    return (
        <section id="services" className="py-24 md:py-32 bg-muted/50">
            <div className="max-w-6xl mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
          <span className="font-body text-accent text-sm font-semibold tracking-widest uppercase">
            What We Do
          </span>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                        Our Services
                    </h2>
                    <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
                        From entry doors to bay windows, we provide expert installation services
                        for every part of your home.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <ServiceCategory icon={DoorOpen} title="Door Services" services={DOOR_SERVICES} delay={0} />
                    <ServiceCategory icon={Columns2} title="Window Services" services={WINDOW_SERVICES} delay={0.15} />
                </div>
            </div>
        </section>
    );
}