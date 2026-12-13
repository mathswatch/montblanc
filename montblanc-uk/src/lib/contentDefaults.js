// All owner-editable text content on the public site.
// `key` is stored in the Content entity; `default` is used until the owner sets a value,
// so the public site looks identical until edited.
export const CONTENT_FIELDS = [
  { group: "Hero", key: "hero.eyebrow", label: "Eyebrow", type: "text", default: "Bespoke Bathroom Design & Installation" },
  { group: "Hero", key: "hero.title", label: "Headline", type: "text", default: "Bathrooms, crafted like monuments to serenity." },
  { group: "Hero", key: "hero.body", label: "Body text", type: "textarea", default: "With over 20 years of experience offering expert bathroom service, Montblanc Bathrooms is proud to be your professional and reliable local bathroom company. Being your local choice has its benefits." },
  { group: "Hero", key: "hero.ctaPrimaryLabel", label: "Primary button label", type: "text", default: "Request a Consultation" },
  { group: "Hero", key: "hero.ctaPrimaryLink", label: "Primary button link", type: "text", default: "#enquire" },
  { group: "Hero", key: "hero.ctaSecondaryLabel", label: "Secondary button label", type: "text", default: "View Collections" },
  { group: "Hero", key: "hero.ctaSecondaryLink", label: "Secondary button link", type: "text", default: "#gallery" },
  { group: "Hero", key: "hero.locationLine", label: "Location line", type: "text", default: "Serving the North of England & surrounding regions" },
  { group: "Hero", key: "hero.cities", label: "Rotating cities (JSON array)", type: "json", default: ["MANCHESTER", "NEWCASTLE", "EDINBURGH"] },

  { group: "Experience", key: "experience.eyebrow", label: "Eyebrow", type: "text", default: "The Montblanc Standard" },
  { group: "Experience", key: "experience.title", label: "Title", type: "text", default: "The Monolithic Minimalist approach." },
  { group: "Experience", key: "experience.body", label: "Body text", type: "textarea", default: "With over 20 years of experience offering expert bathroom service, Montblanc Bathrooms treats every project as a domestic monument to serenity and precision — light, space and materiality, composed with the intention of a master stonemason." },
  { group: "Experience", key: "experience.points", label: "Points (JSON: [{title,text}])", type: "json", default: [
    { title: "Master Craftsmanship", text: "Every installation is executed with the precision of a stonemason — from first fix to final seal." },
    { title: "Bespoke Design", text: "We curate materials, brassware and layouts around the way you live, not a catalogue." },
    { title: "Local & Reliable", text: "Being your local choice has its benefits — prompt site visits, trusted tradespeople, lasting accountability." }
  ] },

  { group: "Services", key: "services.eyebrow", label: "Eyebrow", type: "text", default: "Services & Pricing" },
  { group: "Services", key: "services.title", label: "Title", type: "text", default: "Bespoke services, transparently priced." },
  { group: "Services", key: "services.body", label: "Body text", type: "textarea", default: "" },

  { group: "Gallery", key: "gallery.eyebrow", label: "Eyebrow", type: "text", default: "The Curation Gallery" },
  { group: "Gallery", key: "gallery.title", label: "Title", type: "text", default: "A portfolio in light and material." },

  { group: "Before & After", key: "beforeafter.eyebrow", label: "Eyebrow", type: "text", default: "Transformations" },
  { group: "Before & After", key: "beforeafter.title", label: "Title", type: "text", default: "Before. And after." },
  { group: "Before & After", key: "beforeafter.body", label: "Body text", type: "textarea", default: "Every Montblanc renovation begins with a space full of possibility. A selection of our completed transformations." },

  { group: "Testimonials", key: "testimonials.eyebrow", label: "Eyebrow", type: "text", default: "Client Words" },
  { group: "Testimonials", key: "testimonials.title", label: "Title", type: "text", default: "What our clients say." },

  { group: "Contact", key: "contact.eyebrow", label: "Eyebrow", type: "text", default: "The Consultation Portal" },
  { group: "Contact", key: "contact.title", label: "Title", type: "text", default: "Begin your project." },
  { group: "Contact", key: "contact.body", label: "Body text", type: "textarea", default: "Share a few details and our team will arrange a private consultation. No pressure, no obligation — just considered craft." },
  { group: "Contact", key: "contact.serviceAreasLabel", label: "Service areas label", type: "text", default: "Service Areas" },
  { group: "Contact", key: "contact.serviceAreasText", label: "Service areas text", type: "textarea", default: "Manchester • Newcastle • Edinburgh — and across the North of England & surrounding regions." },

  { group: "Navigation", key: "nav.links", label: "Nav links (JSON: [{label,href}])", type: "json", default: [
    { label: "Experience", href: "#experience" },
    { label: "Collections", href: "#gallery" },
    { label: "Before & After", href: "#before-after" },
    { label: "Enquire", href: "#enquire" },
    { label: "Service Areas", href: "#footer" }
  ] },
  { group: "Navigation", key: "nav.ctaLabel", label: "Nav button label", type: "text", default: "Consultation" },

  { group: "Business Info", key: "business.name", label: "Business name", type: "text", default: "Montblanc Bathrooms" },
  { group: "Business Info", key: "business.tagline", label: "Footer tagline", type: "textarea", default: "Bespoke luxury bathrooms, designed and installed with precision across the North." },
  { group: "Business Info", key: "business.phone", label: "Phone", type: "text", default: "" },
  { group: "Business Info", key: "business.whatsapp", label: "WhatsApp number (intl, no +)", type: "text", default: "447301237069" },
  { group: "Business Info", key: "business.email", label: "Email", type: "text", default: "hello@montblancbathrooms.co.uk" },
  { group: "Business Info", key: "business.serviceAreas", label: "Service areas list (JSON array)", type: "json", default: ["Manchester", "Newcastle", "Edinburgh", "North of England & surrounding regions"] }
];

export const CONTENT_DEFAULTS = Object.fromEntries(
  CONTENT_FIELDS.map((f) => [f.key, f.default])
);