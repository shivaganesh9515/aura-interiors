"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-12 lg:px-20 bg-neutral-background border-t border-brand-secondary/10"
    >
      <div
        className="max-w-[1280px] mx-auto text-center space-y-8"
        data-animation-on-scroll=""
        data-animation-direction="left"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary/60 block">
          Begin Your Journey
        </span>
        <h2
          className="text-4xl md:text-6xl font-secondary uppercase tracking-tight leading-[0.9] text-brand-primary"
          style={{ letterSpacing: "-0.05em" }}
        >
          Let&apos;s create something timeless
        </h2>
        <p className="text-text-primary/60 text-base max-w-lg mx-auto">
          Currently accepting select commissions for residential and commercial
          projects worldwide.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
          <button className="w-full md:w-auto px-10 py-4 bg-brand-primary text-white uppercase tracking-[0.3em] font-bold text-xs hover:bg-black transition-all shadow-lg">
            Book a Consultation
          </button>
          <button className="w-full md:w-auto px-10 py-4 border border-brand-primary text-brand-primary uppercase tracking-[0.3em] font-bold text-xs hover:bg-brand-secondary/10 transition-all">
            Download Brochure
          </button>
        </div>
      </div>
    </section>
  );
}
