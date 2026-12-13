import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

const DEFAULT_GALLERY = [
  { title: "Marble & Gold", tag: "Modern", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/c843ea608_generated_969f4111.png" },
  { title: "Brushed Brassware", tag: "Detail", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/3beb1d4d2_generated_e5f4123a.png" },
  { title: "Freestanding Sanctuary", tag: "Modern", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/43d836c2c_generated_80d31c14.png" },
  { title: "Stone & Light", tag: "Wetroom", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/104ed0dcb_generated_5fc89a56.png" },
  { title: "Heritage Renovation", tag: "Traditional", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/131264e26_generated_23b205db.png" },
  { title: "Ensuite Vanity", tag: "Ensuite", src: "https://media.base44.com/images/public/6a783a6c05c8ecf01ed6fbb9/af2105bd7_generated_f97b0133.png" },
];

const tags = ["All", "Modern", "Traditional", "Ensuite", "Wetroom", "Detail"];

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const { get } = useContent();
  const eyebrow = get("gallery.eyebrow", CONTENT_DEFAULTS["gallery.eyebrow"]);
  const title = get("gallery.title", CONTENT_DEFAULTS["gallery.title"]);

  useEffect(() => {
    let active = true;
    base44.entities.GalleryImage
      .list("-order", 50)
      .then((rows) => { if (active) setImages(rows); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const showDefaults = !loading && images.length === 0;
  const source = showDefaults
    ? DEFAULT_GALLERY
    : images.map((i) => ({ title: i.title, tag: i.tag, src: i.image_url }));
  const filtered = filter === "All" ? source : source.filter((i) => i.tag === filter);

  return (
    <section id="gallery" className="scroll-mt-24 bg-[var(--onyx)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--brand-red)]" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-heading text-4xl font-medium text-[var(--bone)] lg:text-5xl">
              {title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                  filter === t
                    ? "bg-[var(--brand-red)] text-white"
                    : "border border-background/20 text-background/70 hover:border-background/60"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {filtered.map((img, i) => (
            <figure key={i} className="group relative break-inside-avoid overflow-hidden">
              <img
                src={img.src}
                alt={img.title || "Montblanc renovation"}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 border border-transparent transition-all duration-500 group-hover:border-[var(--brand-red)]" />
              <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-foreground/90 to-transparent px-5 py-4">
                <span className="font-heading text-sm text-[var(--bone)]">{img.title || "Recent Project"}</span>
                {img.tag && (
                  <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[var(--brand-red)]">{img.tag}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
        {showDefaults && (
          <p className="mt-10 text-center text-xs uppercase tracking-[0.25em] text-background/40">
            [Placeholder: High-End Bathroom Reno Photo] — owner can replace via the admin portal
          </p>
        )}
      </div>
    </section>
  );
}