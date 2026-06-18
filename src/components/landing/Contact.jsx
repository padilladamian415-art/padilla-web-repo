import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ExternalLink, Send, CheckCircle, Phone } from "lucide-react";

const PHONE = "(555) 123-4567";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        await base44.integrations.Core.SendEmail({
            to: "Padilladamian415@gmail.com",
            subject: `New Quote Request from ${form.name}`,
            body: `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
            from_name: "Padilla's Windows & Doors Website",
        });
        setSending(false);
        setSent(true);
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-muted/50">
            <div className="max-w-6xl mx-auto px-5">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
          <span className="font-body text-accent text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </span>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
                        Get a Free Quote
                    </h2>
                    <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
                        Ready to upgrade your windows or doors? We'd love to hear from you.
                        Fill out the form below and we'll get back to you promptly.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-3"
                    >
                        {sent ? (
                            <div className="bg-card border border-border rounded-2xl p-12 text-center">
                                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
                                <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                                    Message Sent!
                                </h3>
                                <p className="font-body text-muted-foreground mb-6">
                                    Thank you for reaching out. We'll get back to you as soon as possible.
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => setSent(false)}
                                    className="font-body"
                                >
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 md:p-10 space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <Label className="font-body text-sm font-medium mb-2 block">Your Name</Label>
                                        <Input
                                            required
                                            placeholder="John Smith"
                                            className="font-body"
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <Label className="font-body text-sm font-medium mb-2 block">Email Address</Label>
                                        <Input
                                            required
                                            type="email"
                                            placeholder="john@example.com"
                                            className="font-body"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label className="font-body text-sm font-medium mb-2 block">Your Message</Label>
                                    <Textarea
                                        required
                                        placeholder="Tell us about your project — what kind of windows or doors are you looking for?"
                                        className="font-body min-h-[140px]"
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={sending}
                                    size="lg"
                                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-body font-semibold w-full sm:w-auto px-10"
                                >
                                    {sending ? (
                                        <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin mr-2" />
                                    ) : (
                                        <Send className="w-4 h-4 mr-2" />
                                    )}
                                    {sending ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </motion.div>

                    {/* Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="lg:col-span-2 flex flex-col gap-6"
                    >
                        <div className="bg-card border border-border rounded-2xl p-7">
                            <Mail className="w-7 h-7 text-accent mb-4" />
                            <h4 className="font-heading text-lg font-bold text-foreground mb-1">Email Us</h4>
                            <a
                                href="mailto:Padilladamian415@gmail.com"
                                className="font-body text-muted-foreground hover:text-accent transition-colors text-sm"
                            >
                                Padilladamian415@gmail.com
                            </a>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-7">
                            <ExternalLink className="w-7 h-7 text-accent mb-4" />
                            <h4 className="font-heading text-lg font-bold text-foreground mb-1">See Our Work</h4>
                            <a
                                href="https://nextdoor.com/profile/01jydbBXF2Hjtk-pG"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-body text-muted-foreground hover:text-accent transition-colors text-sm"
                            >
                                View More of Our Work on Nextdoor →
                            </a>
                        </div>

                        <div className="bg-card border border-border rounded-2xl p-7">
                            <Phone className="w-7 h-7 text-accent mb-4" />
                            <h4 className="font-heading text-lg font-bold text-foreground mb-1">Call Us</h4>
                            <a
                                href={`tel:${PHONE}`}
                                className="font-body text-muted-foreground hover:text-accent transition-colors text-sm"
                            >
                                {PHONE}
                            </a>
                        </div>

                        <div className="bg-primary rounded-2xl p-7 flex-1 flex flex-col justify-center">
                            <h4 className="font-heading text-xl font-bold text-white mb-3">
                                Ready to Get Started?
                            </h4>
                            <p className="font-body text-white/60 text-sm mb-5 leading-relaxed">
                                Whether it's a single door or a full window replacement, we're here to help.
                                Reach out today for a free, no-obligation quote.
                            </p>
                            <div className="flex items-center gap-2 text-accent text-sm font-body font-medium">
                                <ShieldCheckIcon />
                                Bonded & Insured
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function ShieldCheckIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
    );
}