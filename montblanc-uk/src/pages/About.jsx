import React from "react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import ScrollProgress from "@/components/site/ScrollProgress";

export default function About() {
  return (
    <div className="bg-[var(--bone)]">
      <ScrollProgress />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-32 lg:px-12">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-12 bg-[var(--brand-red)]" />
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--brand-red)]">Our Studio</span>
        </div>
        <h1 className="font-heading text-4xl font-medium text-[var(--brand-navy)] lg:text-5xl">
          About Montblanc Bathrooms
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-foreground/75">
          <p>
            Montblanc Bathrooms is a specialist bathroom design and installation studio serving homeowners across
            Northern England. We transform ordinary bathrooms into serene, meticulously crafted spaces — from modern
            ensuites and wetrooms to traditional family bathrooms and compact cloakrooms. Every project begins with
            a one-to-one consultation to understand how you live, the aesthetic you are drawn to, and the practical
            realities of your home, before moving through detailed design, precise installation, and a flawless
            finishing stage.
          </p>
          <p>
            Our work is built for homeowners who value longevity and craft over trends. Whether you are renovating a
            single ensuite, reimagining a master bathroom, or fitting out a new-build, we tailor every tile, fitting,
            and finish to suit the way your household uses the space. We work across Manchester, Newcastle, Edinburgh
            and the wider North of England, and we pride ourselves on clean, considerate site work that respects your
            home throughout the build.
          </p>
          <p>
            Montblanc Bathrooms is built and run by a small, dedicated team of designers, tilers, plumbers and
            finishers. We manage the full process in-house — from the first sketch and product selection through to the
            final inspection — so the standard of work never depends on a third party. The result is bathrooms that
            feel considered, cohesive, and built to last.
          </p>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}