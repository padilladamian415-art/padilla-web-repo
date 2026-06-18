import React from "react";
import { motion } from "framer-motion";

const GALLERY_IMAGES = [
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/6ba301c81_generated_68fff4f8.png", alt: "Entry door installation" },
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/e784abc4a_generated_77c53c8d.png", alt: "Bay window installation" },
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/ccf73f48f_generated_2e7afdc7.png", alt: "French doors installation" },
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/58262599e_generated_3bc8b9e4.png", alt: "Sliding patio door" },
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/4a5075527_generated_5df46e35.png", alt: "Casement windows" },
    { src: "https://media.base44.com/images/public/69e15aa7c11b6c2176868906/78bda5602_generated_60e87082.png", alt: "Exterior window installation" },
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 md:py-32 bg-background">
            <div className="max-w-6xl mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
          <span className="font-body text-accent text-sm font-semibold tracking-widest uppercase">
            Our Work
          </span>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                        Recent Projects
                    </h2>
                    <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
                        Quality installations that speak for themselves. See some of our recent residential work.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {GALLERY_IMAGES.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500 flex items-end">
                                <div className="p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <p className="text-white font-body font-medium text-sm">{img.alt}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}