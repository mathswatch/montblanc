import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const { get } = useContent();
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const eyebrow = get("testimonials.eyebrow", CONTENT_DEFAULTS["testimonials.eyebrow"]);
  const title = get("testimonials.title", CONTENT_DEFAULTS["testimonials.title"]);

  useEffect(() => {
    let active = true;
    base44.entities.Testimonial
      .list("-order", 50)
      .then((rows) => { if (active) setItems(rows); })
      .catch(() => {})
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  if (!loaded || items.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-24 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--brand-red)]" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">{eyebrow}</span>
          </div>
          <h2 className="font-heading text-4xl font-medium text-foreground lg:text-5xl">{title}</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <figure key={t.id} className="flex flex-col border-l-2 border-[var(--brand-red)] bg-[var(--bone)] p-8">
              <Quote size={26} className="text-[var(--brand-red)]/40" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/75">“{t.quote}”</blockquote>
              <figcaption className="mt-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < (t.rating || 5) ? "fill-[var(--brand-red)] text-[var(--brand-red)]" : "text-foreground/20"}
                    />
                  ))}
                </div>
                <p className="mt-2 font-heading text-base text-[var(--brand-navy)]">{t.name}</p>
                {t.role && <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">{t.role}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}