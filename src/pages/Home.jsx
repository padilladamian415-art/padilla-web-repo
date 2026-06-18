import React from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import Services from "@/components/landing/Services";
import Gallery from "@/components/landing/Gallery";
import Trust from "@/components/landing/Trust";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function Home() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Gallery />
            <Trust />
            <Contact />
            <Footer />
        </div>
    );
}