// src/components/sections/Gallery.jsx
import React, { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import useScrollAnimation from "../ui/useScrollAnimation";
import { galleryImages } from "../../data/siteData";
import { X } from "lucide-react";

const Gallery = () => {
  const sectionRef = useScrollAnimation();
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="section-padding bg-gray-50" ref={sectionRef}>
      <div className="container-max">
        <SectionTitle
          tag="Campus Life"
          title="Life at Apex"
          subtitle="A glimpse into our vibrant campus — modern infrastructure, rich culture, and endless opportunities."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="animate-on-scroll relative group overflow-hidden rounded-2xl cursor-pointer"
              style={{ transitionDelay: `${i * 0.08}s` }}
              onClick={() => setSelected(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white font-semibold text-sm">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gold-400 transition-colors"
            onClick={() => setSelected(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selected.src}
            alt={selected.alt}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 text-white font-semibold text-sm bg-black/50 px-4 py-2 rounded-full">
            {selected.label}
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
