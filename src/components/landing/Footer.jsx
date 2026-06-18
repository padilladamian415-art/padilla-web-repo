import React from "react";
import { ShieldCheck, ExternalLink, Mail, Phone } from "lucide-react";

const PHONE = "(555) 123-4567";

const LOGO_URL = "https://media.base44.com/images/public/user_6996ef10ede8c3d77c899509/1d508239b_556ca9ee-21c1-455c-94c4-665cb2cd1d24.png";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-primary py-16">
            <div className="max-w-6xl mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                           
                            <div>
                <span className="text-white font-heading text-lg font-bold block leading-none">
                  Padilla's
                </span>
                                <span className="text-accent text-xs font-body tracking-widest uppercase">
                  Windows & Doors
                </span>
                            </div>
                        </div>
                        <p className="font-body text-white/50 text-sm leading-relaxed max-w-xs">
                            Professional window and door installation for homeowners
                            who value quality, trust, and craftsmanship.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-body text-white text-sm font-semibold tracking-wider uppercase mb-5">
                            Quick Links
                        </h4>
                        <div className="flex flex-col gap-3">
                            {["About", "Services", "Gallery", "Contact"].map((link) => (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    className="font-body text-white/50 hover:text-accent text-sm transition-colors"
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-body text-white text-sm font-semibold tracking-wider uppercase mb-5">
                            Contact
                        </h4>
                        <div className="flex flex-col gap-4">
                            <a
                                href={`tel:${PHONE}`}
                                className="flex items-center gap-2 text-white/50 hover:text-accent transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="font-body text-sm">{PHONE}</span>
                            </a>
                            <a
                                href="mailto:Padilladamian415@gmail.com"
                                className="flex items-center gap-2 text-white/50 hover:text-accent transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                <span className="font-body text-sm">Padilladamian415@gmail.com</span>
                            </a>
                            <a
                                href="https://nextdoor.com/profile/01jydbBXF2Hjtk-pG"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-white/50 hover:text-accent transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span className="font-body text-sm">Nextdoor Profile</span>
                            </a>
                            <div className="flex items-center gap-2 text-accent">
                                <ShieldCheck className="w-4 h-4" />
                                <span className="font-body text-sm font-medium">Bonded & Insured</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="font-body text-white/30 text-xs">
                        © {year} Padilla's Windows & Doors. All rights reserved.
                    </p>
                    <p className="font-body text-white/30 text-xs">
                        Serving our community with quality and integrity
                    </p>
                </div>
            </div>
        </footer>
    );
}