import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";
import { Image } from "@/components/ui/image";

export default function Services() {
  const { get } = useContent();
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const eyebrow = get("services.eyebrow", CONTENT_DEFAULTS["services.eyebrow"]);
  const title = get("services.title", CONTENT_DEFAULTS["services.title"]);
  const body = get("services.body", CONTENT_DEFAULTS["services.body"]);

  useEffect(() => {
    let active = true;
    base44.entities.Service
      .list("-order", 50)
      .then((rows) => { if (active) setItems(rows); })
      .catch(() => {})
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  if (!loaded || items.length === 0) return null;

  return (
    <section id="services" className="scroll-mt-24 bg-[var(--bone)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--brand-red)]" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">{eyebrow}</span>
          </div>
          <h2 className="font-heading text-4xl font-medium text-foreground lg:text-5xl">{title}</h2>
          {body && <p className="mt-4 max-w-2xl text-sm text-foreground/60">{body}</p>}
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <article key={s.id} className="group overflow-hidden border border-foreground/10 bg-white shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden">
                {s.image_url ? (
                  <Image src={s.image_url} alt={s.title} className="h-full w-full" fittingType="fill" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <span className="font-heading text-xl text-foreground/30">{s.title}</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl text-[var(--brand-navy)]">{s.title}</h3>
                {s.description && <p className="mt-2 text-sm leading-relaxed text-foreground/60">{s.description}</p>}
                {s.price && <p className="mt-4 font-heading text-lg text-[var(--brand-red)]">{s.price}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}