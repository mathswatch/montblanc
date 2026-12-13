import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import BlurFillImage from "./BlurFillImage";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

export default function BeforeAfter() {
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { get } = useContent();
  const eyebrow = get("beforeafter.eyebrow", CONTENT_DEFAULTS["beforeafter.eyebrow"]);
  const title = get("beforeafter.title", CONTENT_DEFAULTS["beforeafter.title"]);
  const body = get("beforeafter.body", CONTENT_DEFAULTS["beforeafter.body"]);

  useEffect(() => {
    let active = true;
    base44.entities.BeforeAfter
      .list("-order", 50)
      .then((rows) => { if (active) setPairs(rows); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const showPlaceholder = !loading && pairs.length === 0;
  const source = showPlaceholder
    ? [{ id: "demo", title: "A renovation, revealed", before_image_url: null, after_image_url: null }]
    : pairs;

  return (
    <section id="before-after" className="scroll-mt-24 bg-[var(--bone)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--brand-red)]" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-heading text-4xl font-medium text-foreground lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-sm text-foreground/60">
            {body}
          </p>
        </div>

        <div className="space-y-10">
          {source.map((p) => (
            <figure key={p.id} className="overflow-hidden border border-foreground/10 bg-white shadow-sm">
              <div className="grid grid-cols-2">
                <Panel label="Before" tone="muted" src={p.before_image_url} />
                <Panel label="After" tone="brand" src={p.after_image_url} />
              </div>
              <figcaption className="flex items-center justify-between px-5 py-4">
                <span className="font-heading text-sm text-foreground">{p.title || "Recent Project"}</span>
                <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[var(--brand-red)]">Before / After</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {showPlaceholder && (
          <p className="mt-8 text-center text-xs uppercase tracking-[0.25em] text-foreground/40">
            [Placeholder: Before &amp; After photo pair] — owner can add real pairs via the admin portal
          </p>
        )}
      </div>
    </section>
  );
}

function Panel({ label, tone, src }) {
  return (
    <div className="relative">
      <BlurFillImage
        src={src}
        alt={`${label} — Montblanc renovation`}
        aspect="4 / 3"
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/60">
            <span className="font-heading text-xl text-foreground/30">{label}</span>
          </div>
        }
      />
      <span
        className={`absolute left-3 top-3 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${
          tone === "brand" ? "bg-[var(--brand-red)] text-white" : "bg-foreground/85 text-[var(--bone)]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}