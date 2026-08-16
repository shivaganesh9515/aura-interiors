"use client";

import { ExternalLink, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer
        id="footer"
        className="border-t border-brand-primary bg-white"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 min-h-[400px]">
          {/* Logo Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 p-10 border-b md:border-b-0 lg:border-r border-brand-primary flex flex-col justify-between bg-gradient-to-b from-transparent to-brand-secondary/10">
            <div>
              <h2
                className="text-5xl md:text-6xl font-primary italic tracking-tight mb-8 leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                aura.
                <br />
                <span className="not-italic font-secondary font-bold uppercase text-2xl tracking-[0.2em] text-brand-accent">
                  interiors
                </span>
              </h2>
            </div>
            <div className="space-y-8">
              <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-brand-secondary text-2xl animate-spin-slow">
                ✦
              </div>
              <p className="font-secondary text-sm leading-tight text-text-secondary uppercase tracking-widest font-bold">
                Architecting silence and light since 2009.
              </p>
            </div>
          </div>

          {/* Socials Column */}
          <div className="p-10 border-b md:border-b-0 border-r border-brand-primary">
            <div className="flex items-center justify-between mb-8 border-b border-brand-primary pb-2">
              <h4 className="font-secondary font-bold uppercase tracking-widest text-xs">
                Socials
              </h4>
              <ExternalLink size={16} />
            </div>
            <ul className="space-y-4 font-secondary font-medium text-sm uppercase tracking-widest">
              {["instagram", "linkedin", "pinterest", "behance"].map(
                (social) => (
                  <li
                    key={social}
                    className="hover:translate-x-2 transition-transform cursor-pointer hover:text-brand-accent"
                  >
                    {social}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="p-10 border-b md:border-b-0 lg:border-r border-brand-primary">
            <div className="flex items-center justify-between mb-8 border-b border-brand-primary pb-2">
              <h4 className="font-secondary font-bold uppercase tracking-widest text-xs">
                Resources
              </h4>
              <ExternalLink size={16} />
            </div>
            <ul className="space-y-4 font-secondary font-medium text-sm uppercase tracking-widest">
              {[
                "portfolio pdf",
                "material guide",
                "studio journal",
                "process book",
              ].map((resource) => (
                <li
                  key={resource}
                  className="hover:translate-x-2 transition-transform cursor-pointer hover:text-brand-accent"
                >
                  {resource}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="p-10">
            <div className="flex items-center justify-between mb-8 border-b border-brand-primary pb-2">
              <h4 className="font-secondary font-bold uppercase tracking-widest text-xs">
                Let&apos;s Talk
              </h4>
              <ExternalLink size={16} />
            </div>
            <div className="space-y-6">
              <a
                href="mailto:studio@aurainteriors.com"
                className="block text-lg font-secondary font-bold hover:text-brand-accent transition-colors tracking-tight"
              >
                studio@aurainteriors.com
              </a>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-text-secondary leading-relaxed">
                12 Bruton Place, Mayfair
                <br />
                London, W1J 6NP
              </p>

              <div className="pt-8 flex gap-4">
                <button className="w-12 h-12 border border-brand-primary rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                  <Mail size={18} />
                </button>
                <button className="w-12 h-12 border border-brand-primary rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                  <MessageCircle size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright Bar */}
      <div className="border-t border-brand-primary bg-white">
        <div className="max-w-[1280px] mx-auto p-6 flex flex-col md:flex-row justify-between items-center text-[10px] font-secondary font-bold uppercase tracking-[0.3em] text-text-secondary px-6 md:px-12 lg:px-20">
          <span>© 2024 Aura Interiors Design.</span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-accent transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-brand-accent transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
