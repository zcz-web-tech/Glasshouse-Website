/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EXPERIENCES } from "../data";
import { Sparkles, Landmark, Coffee, Heart } from "lucide-react";

interface ExperienceProps {
  onOpenReservation: () => void;
}

export default function Experience({ onOpenReservation }: ExperienceProps) {
  // Let's pair each category with an icon for added aesthetic value
  const categoryIcons = [
    <Landmark className="text-gold" size={20} />,
    <Coffee className="text-gold" size={20} />,
    <Sparkles className="text-gold" size={20} />,
    <Heart className="text-gold" size={20} />,
  ];

  return (
    <section id="experience" className="py-24 bg-cream relative overflow-hidden">
      {/* Botanical ambiance background glows */}
      <div className="absolute left-[5%] top-[10%] w-[400px] h-[400px] rounded-full bg-botanical/5 blur-3xl pointer-events-none" />
      <div className="absolute right-[5%] bottom-[10%] w-[400px] h-[400px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold">
            ATMOSPHERES & MOMENTS
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Curated Experiences
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            From the sun-soaked glass dome of active morning coffee chats to the candlelit romantic twilights, 
            every hour reveals a pristine setting of comfort and relaxation.
          </p>
        </div>

        {/* Alternating Experience Rows */}
        <div className="space-y-24">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                id={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Column 1: Image element */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "order-1" : "order-1 lg:order-2"
                  }`}
                >
                  <div className="relative group">
                    {/* Shadow decor rectangle */}
                    <div className="absolute -inset-2.5 rounded-2xl border border-gold/20 pointer-events-none transform translate-x-1.5 translate-y-1.5 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                    
                    <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden shadow-xl border border-gold/15 bg-forest">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Column 2: Text content */}
                <div
                  className={`lg:col-span-6 space-y-5 lg:p-4 ${
                    isEven ? "order-2" : "order-2 lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 glass-light border border-gold/30 rounded-md text-xs font-semibold tracking-wider text-forest font-serif italic shadow-sm">
                    {categoryIcons[idx]}
                    {exp.tagline}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-forest font-bold leading-tight">
                    {exp.title}
                  </h3>
                  
                  <div className="w-12 h-[2px] bg-gold" />
                  
                  <p className="font-sans text-dark/90 text-sm sm:text-base leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="pt-2">
                    <button
                      id={`experience-book-${exp.id}`}
                      onClick={onOpenReservation}
                      className="px-6 py-3 bg-forest text-gold text-[10px] font-bold uppercase tracking-widest rounded-lg border border-gold hover:bg-gold hover:text-white transition-all gold-glow duration-300 flex items-center gap-2"
                    >
                      Reserve This Setting
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
