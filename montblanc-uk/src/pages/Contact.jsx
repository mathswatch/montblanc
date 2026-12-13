import React from "react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ContactForm from "@/components/site/ContactForm";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import ScrollProgress from "@/components/site/ScrollProgress";
import { MessageCircle, Mail } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

export default function Contact() {
  const { get } = useContent();
  const whatsapp = get("business.whatsapp", CONTENT_DEFAULTS["business.whatsapp"]);
  const email = get("business.email", CONTENT_DEFAULTS["business.email"]);

  return (
    <div className="bg-[var(--bone)]">
      <ScrollProgress />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-32 lg:px-12">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-12 bg-[var(--brand-red)]" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">Get in Touch</span>
        </div>
        <h1 className="font-heading text-4xl font-medium text-[var(--brand-navy)] lg:text-5xl">Contact Us</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/70">
          Tell us about your project and we'll be in touch to arrange a consultation. Prefer to talk now? Reach us
          directly on WhatsApp or by email.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--brand-red)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--brand-red)] transition-colors hover:bg-[var(--brand-red)] hover:text-white"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-foreground/70 transition-colors hover:border-[var(--brand-navy)] hover:text-[var(--brand-navy)]"
          >
            <Mail size={18} /> {email}
          </a>
        </div>

        <div className="mt-14">
          <ContactForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}