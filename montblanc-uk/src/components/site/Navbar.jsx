import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import UnionFlag from "./UnionFlag";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

export default function Navbar() {
  const { get, getJSON } = useContent();
  const links = getJSON("nav.links", CONTENT_DEFAULTS["nav.links"]);
  const ctaLabel = get("nav.ctaLabel", CONTENT_DEFAULTS["nav.ctaLabel"]);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const linkColor = scrolled ? "var(--brand-navy)" : "#F4F4F2";

  return (
    <>
      <header
        className={`fixed top-0 z-40 w-full transition-all duration-500 ${
          scrolled ? "bg-background/90 shadow-sm backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          <a href="#top" aria-label="Montblanc Bathrooms home">
            <Logo variant={scrolled ? "dark" : "light"} />
          </a>
          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-xs font-medium uppercase tracking-[0.2em] transition-colors"
                style={{ color: linkColor }}
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--brand-red)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#enquire"
              className="border border-[var(--brand-red)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)] transition-colors hover:bg-[var(--brand-red)] hover:text-white"
            >
              {ctaLabel}
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <UnionFlag className="h-5 w-9 flex-shrink-0 rounded-[2px] shadow-sm ring-1 ring-black/10" />
            <button
              className="md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              style={{ color: linkColor }}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-[var(--onyx)] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)] ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <Logo variant="light" />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-[var(--bone)]">
            <X size={28} />
          </button>
        </div>
        <nav className="mt-10 flex flex-col items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-heading text-4xl font-medium text-[var(--bone)] transition-colors hover:text-[var(--brand-red)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="mt-2 border border-[var(--brand-red)] px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--brand-red)]"
          >
            {ctaLabel}
          </a>
        </nav>
      </div>
    </>
  );
}