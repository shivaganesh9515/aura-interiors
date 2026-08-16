"use client";

import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-brand-primary text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-secondary/5 -skew-x-12 transform translate-x-1/2" />
      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div data-animation-on-scroll="" data-animation-direction="left">
            <Quote className="w-16 h-16 text-brand-secondary opacity-30 mb-8" />
            <p
              className="text-3xl md:text-5xl font-secondary italic leading-tight mb-12 pl-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              &quot;Aura Interiors didn&apos;t just design a house; they curated a
              sanctuary. Their attention to material textures and the play of
              light transformed our daily living experience.&quot;
            </p>
            <div>
              <h4 className="text-xl font-bold uppercase tracking-widest text-brand-secondary">
                Eleanor Vane
              </h4>
              <p className="text-xs uppercase tracking-[0.2em] font-medium opacity-60 mt-1">
                Founding Partner, Vane &amp; Associates
              </p>
            </div>
          </div>
          <div
            className="grid grid-cols-2 gap-4"
            data-animation-on-scroll=""
            data-animation-direction="right"
          >
            <img
              src="https://images.pexels.com/photos/6263039/pexels-photo-6263039.jpeg?w=400&h=500&fit=crop"
              alt="Testimonial Project 1"
              className="w-full h-64 md:h-80 object-cover rounded-sm shadow-xl mt-12"
            />
            <img
              src="https://images.unsplash.com/photo-1576698483491-8c43f0862543?w=400&h=500&fit=crop"
              alt="Testimonial Project 2"
              className="w-full h-64 md:h-80 object-cover rounded-sm shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
