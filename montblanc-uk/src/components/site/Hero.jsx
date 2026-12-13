import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

const DEFAULT_HERO =
  "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/e97d2f95c_generated_7f4ff531.png";

export default function Hero() {
  const { get, getJSON } = useContent();
  const [hero, setHero] = useState(DEFAULT_HERO);
  const [idx, setIdx] = useState(0);

  const eyebrow = get("hero.eyebrow", CONTENT_DEFAULTS["hero.eyebrow"]);
  const title = get("hero.title", CONTENT_DEFAULTS["hero.title"]);
  const body = get("hero.body", CONTENT_DEFAULTS["hero.body"]);
  const ctaPrimaryLabel = get("hero.ctaPrimaryLabel", CONTENT_DEFAULTS["hero.ctaPrimaryLabel"]);
  const ctaPrimaryLink = get("hero.ctaPrimaryLink", CONTENT_DEFAULTS["hero.ctaPrimaryLink"]);
  const ctaSecondaryLabel = get("hero.ctaSecondaryLabel", CONTENT_DEFAULTS["hero.ctaSecondaryLabel"]);
  const ctaSecondaryLink = get("hero.ctaSecondaryLink", CONTENT_DEFAULTS["hero.ctaSecondaryLink"]);
  const locationLine = get("hero.locationLine", CONTENT_DEFAULTS["hero.locationLine"]);
  const cities = getJSON("hero.cities", CONTENT_DEFAULTS["hero.cities"]);

  useEffect(() => {
    base44.entities.SiteAsset
      .list()
      .then((rows) => {
        const a = rows.find((r) => r.key === "hero");
        if (a?.image_url) setHero(a.image_url);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!cities.length) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % cities.length), 2600);
    return () => clearInterval(t);
  }, [cities.length]);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('${hero}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-primary/75 to-primary/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 py-32 lg:px-12">
        <div className="max-w-2xl border-l-2 border-accent bg-foreground/45 px-7 py-10 backdrop-blur-md sm:px-10">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-accent" />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{eyebrow}</span>
          </div>
          <h1
            className="font-heading text-[2.8rem] font-medium leading-[1.05] text-white sm:text-6xl lg:text-7xl"
            style={{ textShadow: "0 2px 24px rgba(0,0,0,0.55)" }}
          >
            {title}
          </h1>
          <p
            className="mt-8 max-w-xl text-lg leading-relaxed text-white"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.6)" }}
          >
            {body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={ctaPrimaryLink}
              className="bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:scale-[1.03]"
            >
              {ctaPrimaryLabel}
            </a>
            <a
              href={ctaSecondaryLink}
              className="border border-white/50 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
            >
              {ctaSecondaryLabel}
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/15 bg-foreground/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center lg:px-12">
          <span className="text-xs uppercase tracking-[0.25em] text-white/85">{locationLine}</span>
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-accent" />
            <span key={idx} className="animate-fadeIn font-heading text-lg tracking-[0.15em] text-white">
              {cities[idx] || ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}