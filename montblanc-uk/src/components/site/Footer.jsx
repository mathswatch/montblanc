import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

export default function Footer() {
  const { get, getJSON } = useContent();
  const tagline = get("business.tagline", CONTENT_DEFAULTS["business.tagline"]);
  const name = get("business.name", CONTENT_DEFAULTS["business.name"]);
  const whatsapp = get("business.whatsapp", CONTENT_DEFAULTS["business.whatsapp"]);
  const serviceAreas = getJSON("business.serviceAreas", CONTENT_DEFAULTS["business.serviceAreas"]);

  return (
    <footer id="footer" className="scroll-mt-24 bg-[var(--onyx)] text-[var(--bone)]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-background/60">{tagline}</p>
          </div>
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--brand-red)]">Company</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/about" className="transition-colors hover:text-[var(--brand-red)]">About</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[var(--brand-red)]">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--brand-red)]">Service Areas</h4>
            <ul className="space-y-2 text-sm text-background/70">
              {serviceAreas.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--brand-red)]">Get in Touch</h4>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--brand-red)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--brand-red)] transition-colors hover:bg-[var(--brand-red)] hover:text-white"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-12 border-t border-background/10 pt-6 text-xs uppercase tracking-[0.2em] text-background/40">
          © {name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}