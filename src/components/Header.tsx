"use client";

import { useState } from "react";
import { X, ExternalLink, Mail, MessageCircle } from "lucide-react";

const navItems = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Philosophy", href: "#process" },
];

const megaMenuContent = {
  portfolio: {
    title: "Design Portfolio",
    description:
      "A meticulous collection of international residential and commercial landmarks.",
    image:
      "https://images.pexels.com/photos/6890242/pexels-photo-6890242.jpeg?w=800",
    col1Title: "Residential",
    col1Links: [
      "Private Estates",
      "Luxury Penthouses",
      "Modern Lofts",
      "Holiday Villas",
    ],
    col2Title: "Commercial",
    col2Links: [
      "Boutique Hotels",
      "Art Galleries",
      "Concept Stores",
      "Executive Offices",
    ],
  },
  services: {
    title: "Our Expertise",
    description:
      "From conceptual sketches to the final placement of art, we manage every detail.",
    image:
      "https://images.pexels.com/photos/4968580/pexels-photo-4968580.jpeg?w=800",
    col1Title: "Interior Design",
    col1Links: [
      "Full Renovation",
      "Space Planning",
      "Material Sourcing",
      "Lighting Design",
    ],
    col2Title: "Curation",
    col2Links: [
      "Art Advisory",
      "Custom Furniture",
      "Textile Selection",
      "Fragrance Design",
    ],
  },
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const handleMenuEnter = (key: string) => {
    setActiveMegaMenu(key);
  };

  const handleMenuLeave = () => {
    setActiveMegaMenu(null);
  };

  return (
    <header
      id="nav-container"
      className="w-full flex flex-col items-center fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      {/* Main Navbar Wrapper */}
      <div className="w-full max-w-[1280px] mt-6 md:mt-12 px-6 md:px-12 lg:px-20 relative" id="nav-wrapper">
        <nav className="flex items-center justify-between border border-nav-divider h-[57.6px] bg-white overflow-visible transition-colors duration-300">
          {/* Brand Section */}
          <div className="flex items-center h-full px-6 border-r border-nav-divider shrink-0">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-3 h-3 bg-brand-accent rounded-full group-hover:scale-125 transition-transform duration-300" />
              <span className="font-bold text-[14px] md:text-[16px] tracking-[0.2em] uppercase text-brand-primary">
                Aura Interiors
              </span>
            </a>
          </div>

          {/* Expandable Navigation Links */}
          <div className="hidden lg:flex flex-grow h-full items-center overflow-visible">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="h-full flex items-center group cursor-pointer border-r border-nav-divider nav-flip-item"
                data-menu-trigger={item.label.toLowerCase()}
                onMouseEnter={() => handleMenuEnter(item.label.toLowerCase())}
              >
                <a
                  href={item.href}
                  className="h-full flex items-center px-[26.6px] relative z-10 overflow-hidden block w-full"
                >
                  <span className="nav-flip-text text-[12.8px] font-medium uppercase tracking-wide">
                    {item.label}
                  </span>
                  <div className="nav-flip-bg bg-brand-primary">
                    <span className="text-[12.8px] font-medium uppercase tracking-wide text-neutral-background">
                      {item.label}
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Action Section */}
          <div className="flex items-center h-full shrink-0">
            <a
              href="#contact"
              className="hidden md:flex items-center px-8 h-full text-[12.8px] font-medium uppercase tracking-wide border-l border-nav-divider hover:bg-gray-50 transition-colors"
            >
              Journal
            </a>

            {/* Consultation Button */}
            <div className="h-full flex items-center group cursor-pointer overflow-hidden border-l border-nav-divider min-w-[120px] md:min-w-[180px]">
              <a
                href="#contact"
                className="h-full w-full flex items-center justify-center relative z-10 overflow-hidden bg-brand-primary"
              >
                <span className="nav-flip-text text-[10px] md:text-[12.8px] font-bold uppercase tracking-wider text-white">
                  Consultation
                </span>
                <div className="nav-flip-bg bg-brand-accent justify-center">
                  <span className="text-[10px] md:text-[12.8px] font-bold uppercase tracking-wider text-white">
                    Let&apos;s Talk
                  </span>
                </div>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden flex items-center justify-center h-full px-5 border-l border-nav-divider bg-white hover:bg-gray-50 transition-colors"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className="w-full h-[2px] bg-brand-primary" />
                <span className="w-full h-[2px] bg-brand-primary" />
                <span className="w-full h-[2px] bg-brand-primary" />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Overlay */}
        <div
          className={`lg:hidden fixed inset-0 z-[60] bg-white transition-transform duration-500 ease-in-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between border-b border-nav-divider h-[57.6px] px-6 mt-6">
              <span className="font-bold text-[16px] tracking-[0.2em] uppercase text-brand-primary">
                Menu
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex-grow flex flex-col p-8 space-y-8">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-accent">
                  Navigation
                </p>
                {["Portfolio", "Services", "Philosophy", "Contact"].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-4xl font-primary italic tracking-tight border-b border-brand-secondary/30 pb-2 block"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {item}
                    </a>
                  )
                )}
              </div>

              <div className="pt-12 space-y-6">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-accent">
                  Studio
                </p>
                <div className="flex flex-col space-y-2 text-sm uppercase tracking-widest font-bold text-text-secondary">
                  <span>Instagram</span>
                  <span>LinkedIn</span>
                  <span>Journal</span>
                </div>
              </div>
            </nav>

            <div className="p-8 border-t border-nav-divider">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-brand-primary text-white py-6 flex items-center justify-center uppercase tracking-[0.3em] font-bold text-xs"
              >
                Start a Project
              </a>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        {activeMegaMenu && megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent] && (
          <div
            className="absolute left-6 right-6 z-40 bg-white border-x border-b border-nav-divider overflow-hidden origin-top transition-all duration-300"
            onMouseLeave={handleMenuLeave}
          >
            <div className="grid grid-cols-12 gap-0 overflow-hidden">
              {/* Left Sidebar: Featured Section */}
              <div className="col-span-4 bg-[#F9F9F7] p-12 border-r border-nav-divider flex flex-col justify-between">
                <div className="space-y-8">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-text-secondary">
                    {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].title}
                  </h3>
                  <div className="space-y-6">
                    <div
                      className="aspect-[16/9] bg-gray-200 rounded-sm overflow-hidden bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].image}')`,
                      }}
                    />
                    <p className="text-2xl font-primary italic leading-tight tracking-tight text-text-primary" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].description}
                    </p>
                    <a
                      href="#portfolio"
                      className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest border-b-2 border-brand-accent pb-1 hover:border-brand-primary transition-colors"
                    >
                      View Collections
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Content: Interactive Links Grid */}
              <div className="col-span-8 p-0 bg-white">
                <div className="grid grid-cols-2 h-full">
                  <div className="border-r border-nav-divider py-10">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-text-secondary mb-8 px-10">
                      {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].col1Title}
                    </h4>
                    <ul className="flex flex-col">
                      {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].col1Links.map(
                        (link) => (
                          <li
                            key={link}
                            className="relative h-[42px] border-b border-nav-divider last:border-b-0 overflow-hidden w-full"
                          >
                            <a
                              href="#"
                              className="group block h-full w-full"
                            >
                              <div className="h-full flex items-center px-10 relative z-10 transition-transform duration-500 group-hover:-translate-y-full">
                                <span className="text-[12px] uppercase tracking-[0.02em] text-text-primary font-medium">
                                  {link}
                                </span>
                              </div>
                              <div className="absolute inset-0 bg-brand-primary h-full flex items-center px-10 translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                                <span className="text-[12px] uppercase tracking-[0.02em] text-white font-medium flex justify-between w-full items-center">
                                  {link}
                                  <span className="text-[14px]">→</span>
                                </span>
                              </div>
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                  <div className="py-10">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-text-secondary mb-8 px-10">
                      {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].col2Title}
                    </h4>
                    <ul className="flex flex-col">
                      {megaMenuContent[activeMegaMenu as keyof typeof megaMenuContent].col2Links.map(
                        (link) => (
                          <li
                            key={link}
                            className="relative h-[42px] border-b border-nav-divider last:border-b-0 overflow-hidden w-full"
                          >
                            <a
                              href="#"
                              className="group block h-full w-full"
                            >
                              <div className="h-full flex items-center px-10 relative z-10 transition-transform duration-500 group-hover:-translate-y-full">
                                <span className="text-[12px] uppercase tracking-[0.02em] text-text-primary font-medium">
                                  {link}
                                </span>
                              </div>
                              <div className="absolute inset-0 bg-brand-primary h-full flex items-center px-10 translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                                <span className="text-[12px] uppercase tracking-[0.02em] text-white font-medium flex justify-between w-full items-center">
                                  {link}
                                  <span className="text-[14px]">→</span>
                                </span>
                              </div>
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
