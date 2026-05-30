/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SIGNATURE_FAVORITES } from "../data";
import { Sparkles, ArrowUpRight, ChefHat } from "lucide-react";

interface FavoritesProps {
  onOpenReservation: () => void;
}

export default function Favorites({ onOpenReservation }: FavoritesProps) {
  return (
    <section id="favorites" className="py-24 bg-beige/35 relative overflow-hidden">
      {/* Decorative vector arches mimicking Glasshouse domes */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="arch-pattern" width="80" height="120" patternUnits="userSpaceOnUse">
              <path d="M 0 120 L 0 40 A 40 40 0 0 1 80 40 L 80 120 Z" fill="none" stroke="#1D2C23" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#arch-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold flex items-center justify-center gap-1.5">
            <ChefHat size={14} className="text-gold" />
            EPICUREAN SPOTLIGHTS
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Our Signature Favorites
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            A curated showcase of our most celebrated dishes and handcrafted beverage creations. 
            Meticulously sourced, beautifully plated, and cooked to absolute perfection.
          </p>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SIGNATURE_FAVORITES.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="glass-light rounded-2xl overflow-hidden border border-gold/20 card-hover shadow-md flex flex-col justify-between group"
            >
              <div className="relative">
                {/* Image Container with precise aspect ratios */}
                <div className="relative aspect-[4/3] bg-forest overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Subtle dark layout overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-80" />
                </div>

                {/* Left Floating Tags */}
                {item.tags && (
                  <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-forest/90 backdrop-blur-md text-gold border border-gold/25 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Right Float Price */}
                <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-lg text-xs font-bold text-gold font-mono">
                  {item.price}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-forest mb-2 group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <p className="font-sans text-xs text-forest/80 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Reservation Action triggers directly onto modal */}
                <button
                  id={`favorite-engage-${item.id}`}
                  onClick={onOpenReservation}
                  className="w-full py-2.5 bg-forest text-gold hover:bg-gold hover:text-white text-[10px] font-bold tracking-wider uppercase rounded-xl border border-gold/30 hover:border-gold transition-all duration-300 flex items-center justify-center gap-1 shadow-sm"
                >
                  <Sparkles size={11} />
                  Book Table & Try
                  <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Master CTA Bar */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 glass-light p-4 sm:p-5 rounded-2xl border border-gold/30 shadow-lg">
            <span className="font-sans text-xs sm:text-sm text-forest font-semibold">
              Eager to experience all culinary selections inside our botanical domes?
            </span>
            <button
              id="favorites-footer-cta"
              onClick={onOpenReservation}
              className="px-6 py-2.5 bg-forest text-gold text-xs font-bold uppercase tracking-widest rounded-lg border border-gold hover:bg-gold hover:text-white transition-all gold-glow duration-300 flex items-center gap-2"
            >
              Reserve a Table
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
