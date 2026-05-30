/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { INSTAGRAM_GALLERY } from "../data";
import { Camera, Eye, X, ChevronLeft, ChevronRight, HelpCircle, Instagram } from "lucide-react";

export default function InstagramGallery() {
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  const openLightbox = (idx: number) => {
    setSelectedImageIdx(idx);
  };

  const closeLightbox = () => {
    setSelectedImageIdx(null);
  };

  const nextImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx + 1) % INSTAGRAM_GALLERY.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((selectedImageIdx - 1 + INSTAGRAM_GALLERY.length) % INSTAGRAM_GALLERY.length);
    }
  };

  // We define a set of custom height presets to simulate a stunning magazine masonry effect
  const positionClasses = [
    "lg:col-span-8 lg:row-span-2 h-[340px] lg:h-[480px]", // Wide hero arch facade
    "lg:col-span-4 lg:row-span-1 h-[230px]",             // Coffee brew
    "lg:col-span-4 lg:row-span-1 h-[230px]",             // Sunlit Corner
    "lg:col-span-4 lg:row-span-2 h-[340px] lg:h-[480px]", // Baked Pasta Ziti
    "lg:col-span-4 lg:row-span-1 h-[230px]",             // Cooler cocktail
    "lg:col-span-4 lg:row-span-1 h-[230px]",             // Margherita Sourdough
    "lg:col-span-8 lg:row-span-1 h-[230px]",             // Romantic lit twilight
    "lg:col-span-4 lg:row-span-1 h-[230px]",             // Dried Herbal tea
  ];

  return (
    <section id="gallery" className="py-24 bg-cream relative overflow-hidden">
      
      {/* Decorative leaf design */}
      <div className="absolute right-[-5%] bottom-[15%] w-72 h-72 rounded-full bg-botanical/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold flex items-center justify-center gap-1.5">
            <Camera size={14} className="text-gold animate-pulse" />
            BOTANICAL ESSENCES
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Our Instagram Gallery
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            A visual anthology of our glass dome architecture, botanical ecosystems, and award-winning culinary moments. 
            Share your experiences using our digital handle <span className="font-bold text-forest">#GlassHouseVista</span>.
          </p>
        </div>

        {/* Magazine-Style Masonry Grid */}
        <div id="masonry-gallery-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[230px]">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => openLightbox(idx)}
              className={`relative rounded-2xl overflow-hidden border border-gold/10 group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-700 bg-forest ${positionClasses[idx]}`}
            >
              {/* Image with zoom element */}
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Sophisticated Dark Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6" />

              {/* Zoom Hover Icon center */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-550">
                <div className="w-11 h-11 rounded-full glass text-gold border border-gold/45 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-500">
                  <Eye size={16} />
                </div>
              </div>

              {/* Category & Title label bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 flex flex-col pointer-events-none">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold mb-1">
                  {item.category}
                </span>
                <span className="font-display text-sm font-bold text-cream font-semibold leading-tight">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant Social Action Footer */}
        <div className="mt-16 text-center">
          <a
            id="instagram-instagram-handle-btn"
            href="https://www.instagram.com/coffeeprojectofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 glass-light hover:bg-forest text-forest hover:text-gold text-xs font-bold tracking-widest uppercase rounded-xl border border-gold/30 hover:border-gold transition-all card-hover shadow-md duration-300"
          >
            <Instagram size={14} />
            Follow @coffeeprojectofficial
          </a>
        </div>

      </div>

      {/* FULL SCREEN LIGHTBOX VIEWER */}
      {selectedImageIdx !== null && (
        <div id="gallery-lightbox-overlay" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4">
          
          {/* Close button top right */}
          <button
            id="close-lightbox-btn"
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-gold transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X size={24} />
          </button>

          {/* Lightbox Central Layout */}
          <div className="relative max-w-5xl w-full flex items-center justify-between gap-4">
            
            {/* Prev Trigger */}
            <button
              id="lightbox-prev-btn"
              onClick={prevImage}
              className="p-3 rounded-full hover:bg-white/10 text-gold transition-colors shrink-0 z-10"
              aria-label="Previous Image"
            >
              <ChevronLeft size={36} />
            </button>

            {/* Central Stage */}
            <div className="flex-grow flex flex-col items-center max-h-[75vh] justify-center relative">
              <img
                src={INSTAGRAM_GALLERY[selectedImageIdx].image}
                alt={INSTAGRAM_GALLERY[selectedImageIdx].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[65vh] object-contain rounded-lg border border-gold/20 shadow-2xl"
              />
              
              {/* Caption details underneath image */}
              <div className="text-center mt-6 space-y-1">
                <span className="text-xs uppercase font-bold tracking-widest text-gold text-[10px]">
                  {INSTAGRAM_GALLERY[selectedImageIdx].category}
                </span>
                <h4 className="font-display text-lg text-cream font-bold leading-tight">
                  {INSTAGRAM_GALLERY[selectedImageIdx].title}
                </h4>
              </div>
            </div>

            {/* Next Trigger */}
            <button
              id="lightbox-next-btn"
              onClick={nextImage}
              className="p-3 rounded-full hover:bg-white/10 text-gold transition-colors shrink-0 z-10"
              aria-label="Next Image"
            >
              <ChevronRight size={36} />
            </button>

          </div>

          {/* Picture indicator dot carousel */}
          <div className="mt-8 flex gap-1.5">
            {INSTAGRAM_GALLERY.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  selectedImageIdx === idx ? "bg-gold w-6" : "bg-white/30"
                }`}
              />
            ))}
          </div>

        </div>
      )}

    </section>
  );
}
