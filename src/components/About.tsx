/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sprout, Coffee, Utensils, Camera, Feather, Leaf } from "lucide-react";
import { IMAGES } from "../data";

export default function About() {
  const highlights = [
    {
      id: "hl-botanical",
      icon: <Sprout className="text-gold" size={24} />,
      title: "Botanical Interiors",
      description: "Hanging cascading ferns, towering indoor monsteras, and emerald foliage layers.",
    },
    {
      id: "hl-coffee",
      icon: <Coffee className="text-gold" size={24} />,
      title: "Handcrafted Coffee",
      description: "Artisanal specialty espresso roasts distilled meticulously by professional baristas.",
    },
    {
      id: "hl-dining",
      icon: <Utensils className="text-gold" size={24} />,
      title: "Elevated Dining",
      description: "Gourmet sourdough pizzas, hand-turned pasta dishes, and luxury dinner specialties.",
    },
    {
      id: "hl-instagram",
      icon: <Camera className="text-gold" size={24} />,
      title: "Instagram-Worthy Spaces",
      description: "Perfect sun-drenched skylights, romantic evenings, and vintage marble tables.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      {/* Delicate floating background leaves or shapes */}
      <div className="absolute top-10 left-10 text-botanical/5 pointer-events-none">
        <Leaf size={140} className="transform rotate-12" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Story Content (Left side in desktop direction for beautiful layout) */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-gold flex items-center gap-1.5">
                <Feather size={14} className="text-gold animate-bounce" />
                OUR STORY
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-forest leading-tight tracking-tight">
                A Wonderland Story of a <br />
                <span className="font-serif italic font-normal text-gold">House That Coffee Built</span>
              </h2>
              <div className="w-16 h-[2.5px] bg-gold mt-2" />
            </div>

            <p className="font-sans text-dark/90 text-sm sm:text-base leading-relaxed">
              Glass House by Coffee Project is a botanical-inspired café and restaurant known for its stunning glasshouse architecture, lush greenery, handcrafted beverages, and elevated dining experience. Designed as an escape from the city, it offers a unique setting where guests can enjoy memorable meals and meaningful conversations surrounded by nature.
            </p>

            <blockquote className="border-l-2 border-gold pl-4 py-1 italic font-display text-lg text-botanical/90">
              "An architectural marvel in Las Piñas where every glass tile reflects the romantic light of morning brunches and late-night whispers."
            </blockquote>

            {/* Highlights Grid */}
            <div id="about-highlights-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((hl) => (
                <div
                  key={hl.id}
                  id={hl.id}
                  className="glass-light p-5 rounded-2xl border border-gold/15 card-hover shadow-md flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-white/40 rounded-xl flex items-center justify-center shrink-0 border border-gold/15 group-hover:bg-forest transition-colors duration-300">
                    <span className="group-hover:text-gold group-hover:scale-110 transition-all duration-300">
                      {hl.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-forest mb-1 group-hover:text-gold transition-colors">
                      {hl.title}
                    </h4>
                    <p className="font-sans text-xs text-forest/80 leading-relaxed">
                      {hl.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Large Visual Showcase (Right side) */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative group">
              {/* Outer floating golden frame wrapper */}
              <div className="absolute -inset-3 rounded-2xl border border-gold/30 pointer-events-none transform translate-x-1 translate-y-1 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
              
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gold/25 aspect-[4/5] bg-forest">
                <img
                  src={IMAGES.about}
                  alt="Glass House cozy elegant botanical corner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.06]"
                />
                {/* Visual shade gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent opacity-80" />
                
                {/* Embedded luxury caption over image */}
                <div className="absolute bottom-6 left-6 right-6 glass-light p-4 rounded-xl border border-gold/30 flex justify-between items-center shadow-lg">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold font-bold">Palazzo Verde</span>
                    <h5 className="font-display text-sm font-bold text-forest leading-none mt-0.5">Inner Sanctuary Garden</h5>
                  </div>
                  <span className="text-[10px] text-gold bg-forest px-2.5 py-1 rounded inline-flex uppercase font-bold tracking-wider">
                    EST. 2021
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
