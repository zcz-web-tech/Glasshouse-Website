/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MENU_PREVIEW_DATA } from "../data";
import { Coffee, Sprout, Soup, Wine, Eye, ChevronRight, X, Heart, Sparkles, Flame } from "lucide-react";

interface MenuPreviewProps {
  onOpenReservation: () => void;
}

type CategoryType = "coffee" | "tea" | "frappe" | "main" | "mocktail";

export default function MenuPreview({ onOpenReservation }: MenuPreviewProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("coffee");
  const [isFullMenuOpen, setIsFullMenuOpen] = useState(false);

  // Category descriptors
  const categories = [
    { id: "coffee" as const, label: "Artisan Coffee", icon: <Coffee size={14} />, desc: "Micro-lot double shots brewed over botanical infusions." },
    { id: "tea" as const, label: "Artisan Tea Blend", icon: <Sprout size={14} />, desc: "Whole herbal leaves muddled with freshly cold-brewed kiwi & sweet basil." },
    { id: "frappe" as const, label: "Signature Frappes", icon: <Flame size={14} className="rotate-180 text-gold" />, desc: "Ice-blended sweet delights crowned with hand-folded vanilla cream." },
    { id: "main" as const, label: "Gourmet Main Courses", icon: <Soup size={14} />, desc: "Decadent aligue pasta, crispy confits, and steak Diane flambés." },
    { id: "mocktail" as const, label: "Signature Mocktails", icon: <Wine size={14} />, desc: "Zero-proof colorful elixirs designed after our glasshouse atmosphere." },
  ];

  // Filter items based on selected category
  const filteredItems = MENU_PREVIEW_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-beige/30 relative overflow-hidden">
      {/* Decorative floral layouts in backgrounds */}
      <div className="absolute right-[5%] top-[10%] w-[350px] h-[350px] bg-botanical/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-[5%] bottom-[10%] w-[350px] h-[350px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold">
            CULINARY CONNOISSEURS
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Our Selected Menu
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            A premium preview of our gourmet recipes. From hand-roasted coffees to five-cheese baked pasta, 
            each creation is tailored for high-prestige gastronomic delight.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div id="menu-categories-navbar" className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`menu-cat-btn-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-forest text-gold border border-gold/45 shadow-lg scale-[1.02] gold-glow"
                    : "glass-light text-forest hover:bg-white hover:text-[#1D2C23] border border-gold/20"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Descriptor */}
        <div className="text-center mb-8 max-w-md mx-auto">
          <p className="font-display text-xs text-gold uppercase tracking-widest font-bold">
            {categories.find((c) => c.id === activeCategory)?.label} Collection
          </p>
          <p className="font-sans text-xs italic text-forest/70 mt-1">
            "{categories.find((c) => c.id === activeCategory)?.desc}"
          </p>
        </div>

        {/* Menu Items List (Elegantly split into Two Columns) */}
        <div id={`menu-grid-${activeCategory}`} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="glass-light p-5 rounded-2xl border border-gold/15 flex items-center gap-4 group card-hover shadow-sm"
            >
              {/* Left thumbnail image */}
              <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-gold/20 relative">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Central text & Price */}
              <div className="flex-grow">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="font-display text-base font-bold text-forest group-hover:text-gold transition-colors leading-tight">
                    {item.name}
                  </h4>
                  <div className="flex-grow border-b border-dotted border-gold/30 mx-2 self-end h-[2px]" />
                  <span className="font-display font-mono text-xs font-bold text-gold whitespace-nowrap bg-forest px-2 py-0.5 rounded border border-gold/10">
                    {item.price}
                  </span>
                </div>
                <p className="font-sans text-xs text-forest/80 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA Button */}
        <div className="mt-16 text-center">
          <button
            id="view-full-menu-action-btn"
            onClick={() => setIsFullMenuOpen(true)}
            className="px-8 py-4 bg-forest text-gold hover:bg-gold hover:text-white text-xs font-bold tracking-widest uppercase rounded-xl border border-gold transition-all duration-500 gold-glow hover:shadow-[0_0_20px_rgba(199,168,107,0.6)] inline-flex items-center gap-2"
          >
            <Eye size={14} />
            View Full Digital Menu
          </button>
        </div>

      </div>

      {/* FULL DIGITAL MENU OVERLAY (Drawer modal for true hospitality depth) */}
      {isFullMenuOpen && (
        <div id="full-menu-drawer-overlay" className="fixed inset-0 z-50 flex items-center justify-end bg-black/70 backdrop-blur-sm">
          {/* Close Backdrop click */}
          <div className="absolute inset-0" onClick={() => setIsFullMenuOpen(false)} />

          {/* Drawer container body */}
          <div className="relative w-full max-w-xl h-full glass-dark shadow-2xl border-l border-gold/30 flex flex-col justify-between z-10">
            
            {/* Header */}
            <div className="bg-forest px-6 py-6 text-cream border-b border-gold/30 flex justify-between items-center shrink-0">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold block font-bold">
                  Glass House Bistro & Grill
                </span>
                <h3 className="font-display text-2xl font-bold">
                  La Carte Gastronomique
                </h3>
              </div>
              <button
                id="close-full-menu-drawer-btn"
                onClick={() => setIsFullMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-gold transition-colors"
                aria-label="Close menu drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable list items */}
            <div className="p-6 overflow-y-auto space-y-8 flex-grow">
              {categories.map((cat) => {
                const categoryItems = MENU_PREVIEW_DATA.filter((i) => i.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-4">
                    <h4 className="font-display text-base font-bold text-gold tracking-wider uppercase border-b border-gold/25 pb-2 flex items-center gap-2">
                      {cat.icon}
                      {cat.label}
                    </h4>
                    
                    <div className="space-y-4">
                      {categoryItems.map((item) => (
                        <div key={item.id} className="flex justify-between items-start gap-4">
                          <div>
                            <h5 className="font-display text-sm font-bold text-cream">
                              {item.name}
                            </h5>
                            <p className="text-[11px] text-cream/70 italic">
                              {item.description}
                            </p>
                          </div>
                          <span className="font-mono text-xs text-gold bg-white/5 px-2.5 py-0.5 rounded border border-gold/20">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Bottom */}
            <div className="p-6 bg-forest/80 border-t border-gold/25 shrink-0">
              <button
                id="full-menu-reserve-table-btn"
                onClick={() => {
                  setIsFullMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-4 bg-gold hover:bg-white text-white hover:text-forest text-xs font-bold tracking-widest uppercase rounded-xl border border-gold transition-colors flex items-center justify-center gap-2 shadow gold-glow"
              >
                <Sparkles size={14} />
                Reserve a Table to Dine
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
