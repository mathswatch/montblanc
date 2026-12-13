import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Send, Check, AlertCircle } from "lucide-react";
import { useContent } from "@/lib/ContentContext";
import { CONTENT_DEFAULTS } from "@/lib/contentDefaults";

const bathroomTypes = [
  "Walk-in shower",
  "Wet-room style",
  "Bath only",
  "Bath with shower",
  "Full renovation",
  "Ensuite",
  "Cloakroom",
  "Other",
];
const locations = ["Manchester", "Newcastle", "Edinburgh", "Other (North of England)"];

const inputCls =
  "w-full border-b border-primary/25 bg-transparent py-3 text-primary placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none transition-colors";
const selectCls =
  "w-full border-b border-primary/25 bg-background py-3 text-primary focus:border-accent focus:outline-none transition-colors";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-[0.25em] text-[var(--arch-grey)]">{label}</span>
      {children}
    </label>
  );
}

export default function ContactForm() {
  const { get } = useContent();
  const eyebrow = get("contact.eyebrow", CONTENT_DEFAULTS["contact.eyebrow"]);
  const title = get("contact.title", CONTENT_DEFAULTS["contact.title"]);
  const body = get("contact.body", CONTENT_DEFAULTS["contact.body"]);
  const serviceAreasLabel = get("contact.serviceAreasLabel", CONTENT_DEFAULTS["contact.serviceAreasLabel"]);
  const serviceAreasText = get("contact.serviceAreasText", CONTENT_DEFAULTS["contact.serviceAreasText"]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    bathroom_type: "Full renovation",
    timeline: 4,
    notes: "",
  });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const timelineLabel =
    form.timeline <= 1 ? "ASAP" : form.timeline <= 3 ? "1–3 months" : form.timeline <= 6 ? "3–6 months" : "6+ months";

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.location) {
      setStatus("error");
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      await base44.entities.Lead.create({ ...form, timeline: timelineLabel });
      setStatus("success");
      setForm({ name: "", phone: "", location: "", bathroom_type: "Full renovation", timeline: 4, notes: "" });
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquire" className="scroll-mt-24 bg-[var(--bone)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--brand-red)]" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-heading text-4xl font-medium leading-tight text-[var(--brand-navy)] lg:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--arch-grey)]">{body}</p>
            <div className="mt-10 space-y-2 text-sm text-[var(--arch-grey)]">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--brand-navy)]">{serviceAreasLabel}</p>
              <p>{serviceAreasText}</p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-7 lg:pl-8">
            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Name">
                <input value={form.name} onChange={set("name")} placeholder="Your full name" className={inputCls} />
              </Field>
              <Field label="Phone Number">
                <input type="tel" value={form.phone} onChange={set("phone")} placeholder="07xxx xxxxxx" className={inputCls} />
              </Field>
              <Field label="Location / City">
                <select value={form.location} onChange={set("location")} className={selectCls}>
                  <option value="">Select…</option>
                  {locations.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </Field>
              <Field label="Bathroom Type">
                <select value={form.bathroom_type} onChange={set("bathroom_type")} className={selectCls}>
                  {bathroomTypes.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-8">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-[var(--arch-grey)]">Project Timeline</span>
                <span className="font-heading text-sm text-[var(--brand-navy)]">{timelineLabel}</span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                value={form.timeline}
                onChange={(e) => setForm((f) => ({ ...f, timeline: Number(e.target.value) }))}
                className="w-full accent-[var(--brand-red)]"
              />
            </div>

            <div className="mt-8">
              <Field label="Project Notes">
                <textarea
                  value={form.notes}
                  onChange={set("notes")}
                  rows={4}
                  placeholder="Tell us about your space, ideas, materials you love…"
                  className={`${inputCls} resize-none`}
                />
              </Field>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-3 bg-[var(--brand-navy)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Send size={16} /> {submitting ? "Sending…" : "Submit Enquiry"}
              </button>
              {status === "success" && (
                <span className="flex items-center gap-2 text-sm text-[var(--brand-navy)]">
                  <Check size={18} className="text-[var(--brand-red)]" /> Thank you — we'll be in touch within one working day.
                </span>
              )}
              {status === "error" && (
                <span className="flex items-center gap-2 text-sm text-[var(--brand-red)]">
                  <AlertCircle size={18} /> Please complete your name, phone and location.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}