"use client";

const projects = [
  {
    title: "The Heights",
    category: "Residential",
    image: "https://images.pexels.com/photos/6890242/pexels-photo-6890242.jpeg?w=1000&h=1200&fit=crop",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
  },
  {
    title: "Sanctuary",
    category: "Art Studio",
    image: "https://images.unsplash.com/photo-1733471754436-a7b293256c43?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Oak Atelier",
    category: "",
    image: "https://images.pexels.com/photos/20557234/pexels-photo-20557234.jpeg?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Azure Waters",
    category: "",
    image: "https://images.unsplash.com/photo-1771292936423-193216209053?w=600&h=1200&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-2",
  },
  {
    title: "Obsidian",
    category: "",
    image: "https://images.pexels.com/photos/2881752/pexels-photo-2881752.jpeg?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Nordic House",
    category: "",
    image: "https://images.pexels.com/photos/7101234/pexels-photo-7101234.jpeg?w=1000&h=600&fit=crop",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
  },
  {
    title: "Velvet Lounge",
    category: "",
    image: "https://images.pexels.com/photos/6301170/pexels-photo-6301170.jpeg?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "The Marble Hall",
    category: "",
    image: "https://images.pexels.com/photos/7722157/pexels-photo-7722157.jpeg?w=1000&h=1200&fit=crop",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
  },
  {
    title: "Glass Pavilion",
    category: "",
    image: "https://images.pexels.com/photos/7263952/pexels-photo-7263952.jpeg?w=600&h=1200&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-2",
  },
  {
    title: "Ebony Suite",
    category: "",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
  {
    title: "The Loft",
    category: "",
    image: "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?w=600&h=600&fit=crop",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 lg:px-20 bg-neutral-50">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div data-animation-on-scroll="" data-animation-direction="left">
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-brand-primary/60 mb-4 block">
              Our Work
            </span>
            <h2
              className="text-4xl md:text-6xl font-secondary uppercase tracking-tight leading-[0.9] text-brand-primary"
              style={{ letterSpacing: "-0.05em" }}
            >
              Selected Projects
            </h2>
          </div>
          <p
            data-animation-on-scroll=""
            data-animation-direction="right"
            className="max-w-md text-text-primary/60 italic"
          >
            A collection of spaces defined by light, texture, and silence. Each
            project is a unique response to the site and the inhabitant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[280px]">
          {projects.map((project, index) => (
            <div
              key={project.title}
              data-animation-on-scroll=""
              className={`group relative overflow-hidden ${project.colSpan} ${project.rowSpan} cursor-pointer`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6">
                {project.category && (
                  <span className="text-brand-secondary text-[8px] uppercase tracking-[0.3em] font-bold mb-1">
                    {project.category}
                  </span>
                )}
                <h3
                  className={`text-white font-secondary uppercase italic leading-none ${
                    project.rowSpan.includes("row-span-2")
                      ? "text-2xl"
                      : "text-lg"
                  }`}
                >
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="px-12 py-4 border border-brand-primary text-brand-primary uppercase tracking-[0.3em] font-bold text-xs hover:bg-brand-primary hover:text-white transition-all">
            Explore Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
