"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const carouselData = [
  {
    tag: "The Curation",
    title: "Tailored spatial design services",
    description:
      "We craft environments that reflect your identity through the meticulous selection of material, form, and light.",
    image:
      "https://images.pexels.com/photos/4968580/pexels-photo-4968580.jpeg?w=600&h=800&fit=crop",
  },
  {
    tag: "The Vision",
    title: "Harmonizing form and function",
    description:
      "Our architectural approach ensures that every square foot serves a purpose while maintaining aesthetic purity.",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=600&h=800&fit=crop",
  },
  {
    tag: "The Detail",
    title: "Meticulous finish & textures",
    description:
      "From Italian marble to reclaimed wood, we source global materials that tell a unique story in every room.",
    image:
      "https://images.pexels.com/photos/6301170/pexels-photo-6301170.jpeg?w=600&h=800&fit=crop",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % carouselData.length);
        setIsTransitioning(false);
      }, 700);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const data = carouselData[currentIndex];

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden flex flex-col items-center bg-neutral-background pb-32 pt-12"
    >
      {/* Dynamic Top Heading */}
      <div className="w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-16">
        <h1
          data-animation-on-scroll=""
          data-animation-direction="left"
          className="text-[42px] md:text-[80px] lg:text-[120px] font-secondary uppercase leading-[0.9] tracking-tight text-brand-primary mb-2 pl-1"
          style={{ letterSpacing: "-0.04em", fontFamily: "'Inter Tight', sans-serif" }}
        >
          Aura Interiors
        </h1>
        <div
          data-animation-on-scroll=""
          data-animation-direction="left"
          className="flex items-center gap-4 ml-1 md:ml-2"
        >
          <div className="h-[1px] w-12 bg-brand-primary" />
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] font-semibold text-brand-primary/60">
            Bespoke Architectural Spaces
          </p>
        </div>
      </div>

      {/* Hero Container with Cutout Image */}
      <div className="relative w-full max-w-[1280px] mx-auto px-6 md:px-12 lg:px-20 mb-32 group">
        {/* Large Cutout Background Image */}
        <div
          data-animation-on-scroll=""
          className="hero-cutout relative w-full h-[400px] md:h-[580px] overflow-hidden shadow-2xl"
        >
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/27059629/pexels-photo-27059629.jpeg?w=1920&h=1080&fit=crop')",
            }}
          >
            <div className="absolute inset-0 bg-brand-primary/5 mix-blend-multiply" />
          </div>
        </div>

        {/* Floating Content Card */}
        <div
          data-animation-on-scroll=""
          className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 md:left-auto md:right-16 md:translate-x-0 bg-white p-3 md:p-4 flex items-center gap-4 md:gap-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] w-[92%] md:w-[480px] z-20 border border-brand-secondary/20"
        >
          {/* Card Image */}
          <div className="flex-shrink-0 w-[100px] md:w-[160px] h-[140px] md:h-[220px] border-[1px] border-brand-secondary/30 overflow-hidden shadow-inner bg-neutral-100">
            <img
              src={data.image}
              alt="Material Textures"
              className={`w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-opacity duration-700 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            />
          </div>

          {/* Card Text and CTA */}
          <div className="flex flex-col justify-between py-1 md:py-4 pr-2 overflow-hidden">
            <div
              className={`space-y-2 md:space-y-3 transition-all duration-700 ${
                isTransitioning
                  ? "opacity-0 translate-y-4"
                  : "opacity-100 translate-y-0"
              }`}
            >
              <p className="text-[10px] md:text-[12px] uppercase tracking-[0.2em] font-bold text-brand-primary/40">
                {data.tag}
              </p>
              <h2
                className="text-[18px] md:text-[26px] font-secondary text-brand-primary leading-[1.1] font-bold uppercase italic tracking-tighter"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                {data.title}
              </h2>
              <p className="text-sm text-text-primary/60 hidden md:block">
                {data.description}
              </p>
            </div>

            <a
              href="#portfolio"
              className="mt-4 md:mt-6 group flex items-center justify-between border-b border-brand-primary pb-1 md:pb-2 w-max gap-4 md:gap-8 hover:gap-12 transition-all duration-500"
            >
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">
                View Portfolio
              </span>
              <ArrowRight className="w-6 h-6 text-brand-primary" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
