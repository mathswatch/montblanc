import React from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import ExperienceSection from "@/components/site/ExperienceSection";
import Gallery from "@/components/site/Gallery";
import BeforeAfter from "@/components/site/BeforeAfter";
import Services from "@/components/site/Services";
import Testimonials from "@/components/site/Testimonials";
import ContactForm from "@/components/site/ContactForm";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import ScrollProgress from "@/components/site/ScrollProgress";

export default function Home() {
  return (
    <div className="bg-[var(--bone)]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <Services />
        <Gallery />
        <BeforeAfter />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}