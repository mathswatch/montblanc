import React from "react";
import { Hammer, Sparkles, MapPin } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

const CRAFT_IMG =
  "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/43d836c2c_generated_80d31c14.png";
const ICONS = [Hammer, Sparkles, MapPin];

export default function ExperienceSection() {
  const { get, getJSON } = useContent();
  const eyebrow = get("experience.eyebrow", CONTENT_DEFAULTS["experience.eyebrow"]);
  const title = get("experience.title", CONTENT_DEFAULTS["experience.title"]);
  const body = get("experience.body", CONTENT_DEFAULTS["experience.body"]);
  const points = getJSON("experience.points", CONTENT_DEFAULTS["experience.points"]);

  return (
    <section id="experience" className="scroll-mt-24 bg-[var(--bone)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src={CRAFT_IMG}
                alt="Freestanding bath in a Montblanc renovation"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="absolute -right-4 -top-4 h-24 w-24 border-r-2 border-t-2 border-[var(--brand-red)]" />
              <div className="absolute -bottom-4 -left-4 h-24 w-24 border-b-2 border-l-2 border-[var(--brand-navy)]" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--brand-red)]" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-heading text-4xl font-medium leading-tight text-[var(--brand-navy)] lg:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--arch-grey)]">{body}</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {points.map((p, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <div key={i} className="border-t border-primary/15 pt-5">
                    <Icon size={22} className="text-[var(--brand-red)]" strokeWidth={1.5} />
                    <h3 className="mt-3 font-heading text-lg text-[var(--brand-navy)]">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--arch-grey)]">{p.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}