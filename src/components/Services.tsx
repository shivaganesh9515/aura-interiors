"use client";

import { useEffect, useRef } from "react";

const phases = [
  {
    phase: "Phase I",
    title: "Spatial Strategy",
    description: '"Defining the architectural bones and the flow of natural light."',
    button: "Details",
    bgClass: "bg-white border border-brand-primary/10 shadow-lg",
    accentClass: "text-brand-accent",
    titleClass: "text-brand-primary",
    descClass: "text-text-primary/70",
    btnClass: "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white",
    icon: (
      <div className="relative w-16 h-16 flex items-center justify-center text-brand-accent text-4xl font-primary italic animate-spin-slow">
        ✦
      </div>
    ),
    originalPos: "translateX(-380px) translateY(-20px) rotate(-6deg)",
  },
  {
    phase: "Phase II",
    title: "Material Alchemy",
    description: '"Sourcing tactile finishes that age with grace and intention."',
    button: "Sourcing",
    bgClass: "bg-brand-primary shadow-2xl",
    accentClass: "text-brand-secondary/60",
    titleClass: "text-white",
    descClass: "text-white/70",
    btnClass: "bg-brand-secondary text-brand-primary hover:bg-white",
    icon: (
      <div className="flex gap-2">
        <div className="w-[1px] h-12 bg-brand-accent/60" />
        <div className="w-[1px] h-12 bg-brand-accent/40 rotate-12" />
        <div className="w-[1px] h-12 bg-brand-accent/40 -rotate-12" />
      </div>
    ),
    originalPos: "translateX(-200px) translateY(10px) rotate(2deg)",
  },
  {
    phase: "Phase III",
    title: "Bespoke Curation",
    description: '"Custom furniture and fine art tailored to the client\'s rhythm."',
    button: "Advisory",
    bgClass: "bg-white border border-brand-primary/10 shadow-lg",
    accentClass: "text-brand-accent",
    titleClass: "text-brand-primary",
    descClass: "text-text-primary/70",
    btnClass: "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white",
    icon: (
      <div className="w-12 h-12 border border-brand-accent/30 rounded-full flex items-center justify-center">
        <div className="w-8 h-8 border border-brand-accent/60 rounded-full animate-ping" />
      </div>
    ),
    originalPos: "translateX(-20px) translateY(-30px) rotate(-3deg)",
  },
  {
    phase: "Phase IV",
    title: "Technical Rigor",
    description: '"Precision project management from foundation to final finish."',
    button: "Management",
    bgClass: "bg-brand-accent shadow-2xl",
    accentClass: "text-white/60",
    titleClass: "text-white",
    descClass: "text-white/80",
    btnClass: "bg-white text-brand-accent hover:bg-brand-primary hover:text-white",
    icon: (
      <div className="grid grid-cols-2 gap-1">
        <div className="w-2 h-2 bg-white/60" />
        <div className="w-2 h-2 border border-white/60" />
        <div className="w-2 h-2 border border-white/60" />
        <div className="w-2 h-2 bg-white/60" />
      </div>
    ),
    originalPos: "translateX(160px) translateY(20px) rotate(4deg)",
  },
  {
    phase: "Phase V",
    title: "The Handover",
    description: '"The unveiling of a sanctuary that reflects your soul."',
    button: "Completion",
    bgClass: "bg-white border border-brand-primary/10 shadow-lg",
    accentClass: "text-brand-accent",
    titleClass: "text-brand-primary",
    descClass: "text-text-primary/70",
    btnClass: "border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white",
    icon: (
      <div className="w-16 h-1 w-full bg-brand-primary/10 flex items-center justify-center">
        <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping" />
      </div>
    ),
    originalPos: "translateX(340px) translateY(-10px) rotate(-1deg)",
  },
];

export default function Services() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const showcase = showcaseRef.current;
    if (!showcase) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cardsRef.current.forEach((card, index) => {
              if (card) {
                setTimeout(() => {
                  card.style.opacity = "1";
                  card.style.pointerEvents = "auto";
                  if (window.innerWidth > 768) {
                    card.style.transform = card.getAttribute("data-original-pos") || "";
                  } else {
                    card.style.transform = "none";
                  }
                }, index * 150);
              }
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(showcase);

    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = (card: HTMLDivElement) => {
    if (window.innerWidth > 768 && card.style.opacity === "1") {
      const originalPos = card.getAttribute("data-original-pos") || "";
      card.style.zIndex = "100";
      card.style.transform =
        originalPos.replace(/rotate\(.*?\)/, "rotate(0deg)") +
        " translateY(-40px) scale(1.1)";
    }
  };

  const handleMouseLeave = (card: HTMLDivElement) => {
    if (window.innerWidth > 768 && card.style.opacity === "1") {
      const originalPos = card.getAttribute("data-original-pos") || "";
      card.style.zIndex = "";
      card.style.transform = originalPos;
    }
  };

  return (
    <section
      id="services"
      className="pt-12 pb-32 px-6 md:px-12 lg:px-20 bg-neutral-background overflow-visible relative"
    >
      <div className="max-w-[1280px] mx-auto mb-12">
        <div
          className="text-center space-y-4"
          data-animation-on-scroll=""
          data-animation-direction="left"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-accent block">
            Our Methodology
          </span>
          <h2
            className="text-4xl md:text-6xl font-secondary uppercase tracking-tight leading-[0.9] text-brand-primary"
            style={{ letterSpacing: "-0.05em" }}
          >
            The Studio Foundation
          </h2>
          <p className="text-lg font-secondary text-text-primary/60 max-w-2xl mx-auto italic">
            &quot;Timeless design emerges where architectural rigor meets human
            intuition.&quot;
          </p>
        </div>
      </div>

      <div
        id="project-showcase"
        ref={showcaseRef}
        className="relative w-full flex items-center justify-center overflow-visible py-10 min-h-[600px] md:min-h-[800px]"
      >
        <div className="relative w-full max-w-5xl flex flex-wrap justify-center gap-4 px-10">
          {phases.map((phase, index) => (
            <div
              key={phase.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="project-card absolute cursor-pointer select-none z-[1] transition-all duration-700 ease-out w-[240px] h-[340px] md:w-[260px] md:h-[360px] opacity-0 pointer-events-none"
              style={{ transform: "translateY(-300px) rotate(12deg)" }}
              data-original-pos={phase.originalPos}
              onMouseEnter={(e) => handleMouseEnter(e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
            >
              <div
                className={`relative overflow-hidden rounded-[24px] ${phase.bgClass} w-full h-full p-6 flex flex-col group`}
              >
                <div
                  className={`w-full h-32 mb-6 overflow-hidden rounded-none border border-brand-primary bg-neutral-background relative flex items-center justify-center`}
                >
                  <div className="relative z-10">{phase.icon}</div>
                </div>
                <div className="relative z-10 flex-grow">
                  <span
                    className={`text-[10px] uppercase tracking-[0.3em] ${phase.accentClass} font-bold mb-2 block`}
                  >
                    {phase.phase}
                  </span>
                  <h3
                    className={`card-title font-secondary font-bold text-xl leading-tight ${phase.titleClass} uppercase tracking-tighter transition-all duration-500`}
                  >
                    {phase.title.split(" ").map((word, i) => (
                      <span key={i}>
                        {word}
                        {i < phase.title.split(" ").length - 1 && <br />}
                      </span>
                    ))}
                  </h3>
                  <p
                    className={`card-description mt-4 text-[13px] leading-relaxed ${phase.descClass} opacity-0 transform translate-y-4 transition-all duration-500 italic`}
                  >
                    {phase.description}
                  </p>
                </div>
                <div className="project-cta opacity-0 invisible transform translate-y-8 transition-all duration-500 mt-auto pt-4">
                  <button
                    className={`w-full py-3 ${phase.btnClass} text-[10px] font-bold uppercase tracking-widest transition-all`}
                  >
                    {phase.button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
