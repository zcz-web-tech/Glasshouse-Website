/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowDown, Calendar, Menu as MenuIcon, Landmark, Sparkles } from "lucide-react";
import { IMAGES } from "../data";

interface HeroProps {
  onOpenReservation: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-forest overflow-hidden"
    >
      {/* Immersive Parallax-like Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-[1.05] transition-transform duration-[10000ms]"
        style={{
          backgroundImage: `url(${IMAGES.hero})`,
          filter: "brightness(45%) contrast(105%)",
        }}
      />

      {/* Luxury Radial/Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-black/60 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#1D2C23_90%)] opacity-85 z-0" />

      {/* Floating Sparkly Botanical Accent Overlays */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent z-1" />

      <div className="relative max-w-4xl mx-auto px-6 sm:px-12 py-12 sm:py-16 rounded-[2rem] glass-dark border border-gold/30 shadow-[0_25px_60px_rgba(0,0,0,0.55)] text-center mt-20 sm:mt-24 mb-12 z-10 flex flex-col items-center">
        
        {/* Subtle top crest banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-gold mb-6"
        >
          <Landmark size={12} className="animate-pulse" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold text-gold">
            Palazzo Verde • Vista Alabang
          </span>
        </motion.div>

        {/* Big displaying heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream font-bold leading-tight tracking-tight max-w-4xl"
        >
          Glass House <br className="hidden sm:inline" />
          <span className="text-gold font-serif italic font-normal">by Coffee Project</span>
        </motion.h1>

        {/* Subtitle / Botanic tagline */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display text-xl sm:text-2xl lg:text-3xl text-beige italic mt-4 tracking-wide font-light"
        >
          A Botanical Café Experience in Las Piñas
        </motion.h3>

        {/* Supporting premium sales pitch */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sans text-white/80 text-sm md:text-base lg:text-lg max-w-2xl mt-6 leading-relaxed"
        >
          Step into a lush glasshouse retreat where handcrafted coffee, elevated dining, and beautiful surroundings create unforgettable experiences.
        </motion.p>

        {/* Action Triggers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-reserve-cta-btn"
            onClick={onOpenReservation}
            className="w-full sm:w-56 px-8 py-4 bg-[#C7A86B] hover:bg-[#F6F2EA] text-white hover:text-[#1D2C23] font-bold uppercase text-xs tracking-widest rounded-xl border border-gold transition-all duration-500 gold-glow hover:shadow-[0_0_25px_rgba(199,168,107,0.65)] flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-95 duration-200"
          >
            <Calendar size={14} />
            Reserve a Table
          </button>
          
          <button
            id="hero-menu-cta-btn"
            onClick={scrollToMenu}
            className="w-full sm:w-56 px-8 py-4 bg-transparent hover:bg-white/10 text-cream hover:text-gold font-semibold uppercase text-xs tracking-widest rounded-xl border border-white/30 hover:border-[#C7A86B] transition-all duration-500 flex items-center justify-center gap-2"
          >
            <MenuIcon size={14} />
            View Our Menu
          </button>
        </motion.div>

        {/* Floating details badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="mt-12 hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest text-gold/80"
        >
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} />
            Fine Gastronomy
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} />
            Breathtaking Skylights
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
          <div className="flex items-center gap-1.5">
            <Sparkles size={12} />
            European Gothic Estate
          </div>
        </motion.div>

        {/* Elegant Animated Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
          onClick={scrollToAbout}
          className="absolute bottom-8 cursor-pointer flex flex-col items-center gap-1.5 group"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-botanical hover:text-gold transition-colors">
            Discover Story
          </span>
          <div className="w-8 h-12 rounded-full border border-botanical flex items-start justify-center p-1.5 group-hover:border-gold transition-colors">
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-2.5 rounded-full bg-botanical group-hover:bg-gold transition-colors"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
