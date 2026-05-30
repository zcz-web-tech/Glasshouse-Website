/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { IMAGES } from "../data";
import { Feather, Facebook, Instagram, Anchor, HelpCircle, ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenReservation: () => void;
}

export default function Footer({ onOpenReservation }: FooterProps) {
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer id="main-brand-footer" className="relative bg-forest text-white overflow-hidden">
      
      {/* SECTION 9 — FINAL CTA BANNER (Nested perfectly inside the footer stack for fluid rhythm) */}
      <div id="final-cta-banner" className="relative py-28 px-4 sm:px-6 lg:px-8 border-b border-gold/10 overflow-hidden">
        
        {/* Background Image with dark botanical overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.22] pointer-events-none scale-105"
          style={{ backgroundImage: `url(${IMAGES.hero})` }}
        />
        
        {/* Central glowing gradient to make layout premium */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(49,67,56,0.85)_0%,#1D2C23_100%)] pointer-events-none z-0" />

        <div className="relative max-w-4xl mx-auto text-center space-y-8 z-10">
          
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/15 border border-gold/40 text-gold mb-2">
            <Feather size={20} className="animate-pulse" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-cream">
            Experience Coffee, Comfort, and Elegance
          </h2>
          
          <p className="font-sans text-white/80 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover one of the most beautiful botanical cafés in the Philippines and create unforgettable memories surrounded by nature.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="final-cta-reserve-btn"
              onClick={onOpenReservation}
              className="w-full sm:w-auto px-8 py-3.5 bg-gold hover:bg-white text-forest font-bold uppercase text-xs tracking-widest rounded-lg border border-gold transition-all duration-300 gold-glow hover:shadow-[0_0_20px_rgba(199,168,107,0.55)] hover:scale-[1.02]"
            >
              Reserve a Table
            </button>
            <a
              id="final-cta-menu-btn"
              href="#menu"
              onClick={(e) => handleLinkClick(e, "menu")}
              className="w-full sm:w-auto px-8 py-3.5 glass hover:bg-white/10 text-cream hover:text-gold font-bold uppercase text-xs tracking-widest rounded-lg border border-white/30 hover:border-gold transition-all duration-350 text-center"
            >
              View Menu
            </a>
          </div>

        </div>
      </div>

      {/* CORE FOOTER NAVIGATION & INTEL */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-gold/10">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a
              id="footer-brand-logo"
              href="#home"
              onClick={(e) => handleLinkClick(e, "home")}
              className="inline-flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-full glass flex items-center justify-center text-gold border border-gold/45">
                <Feather size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  Glass House
                </span>
                <span className="text-[9px] tracking-[0.25em] text-gold uppercase font-serif font-bold">
                  by Coffee Project
                </span>
              </div>
            </a>
            
            <p className="font-sans text-white/70 text-xs leading-relaxed max-w-sm">
              Established as an botanical sanctuary inside the picturesque, gothic environments of Palazzo Verde. We cultivate artisanal hospitality, gourmet cuisines, and specialty micro-lot espresso blends.
            </p>

            {/* Social Icons (Facebook, Instagram, TikTok) */}
            <div className="flex items-center gap-3.5 pt-2">
              <a
                id="social-link-facebook"
                href="https://facebook.com/coffeeprojectofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass text-white/80 hover:text-gold hover:border-gold hover:bg-white/10 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook Profile"
              >
                <Facebook size={16} />
              </a>
              <a
                id="social-link-instagram"
                href="https://instagram.com/coffeeprojectofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass text-white/80 hover:text-gold hover:border-gold hover:bg-white/10 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
              <a
                id="social-link-tiktok"
                href="https://tiktok.com/@coffeeprojectph"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass text-white/80 hover:text-gold hover:border-gold hover:bg-white/10 flex items-center justify-center transition-all duration-300"
                aria-label="TikTok Account"
              >
                {/* Custom simulated bold TikTok icon as vector */}
                <span className="font-sans font-black text-xs tracking-none leading-none select-none">
                  d
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-semibold text-gold tracking-widest uppercase">
              Sanctuary Maps
            </h4>
            <div className="flex flex-col gap-2 font-sans text-xs text-white/75">
              <a
                id="footer-nav-link-home"
                href="#home"
                onClick={(e) => handleLinkClick(e, "home")}
                className="hover:text-gold transition-colors w-fit"
              >
                Home
              </a>
              <a
                id="footer-nav-link-about"
                href="#about"
                onClick={(e) => handleLinkClick(e, "about")}
                className="hover:text-gold transition-colors w-fit"
              >
                About
              </a>
              <a
                id="footer-nav-link-favorites"
                href="#favorites"
                onClick={(e) => handleLinkClick(e, "favorites")}
                className="hover:text-gold transition-colors w-fit"
              >
                Signature Favorites
              </a>
              <a
                id="footer-nav-link-experience"
                href="#experience"
                onClick={(e) => handleLinkClick(e, "experience")}
                className="hover:text-gold transition-colors w-fit"
              >
                Experience Sets
              </a>
            </div>
          </div>

          {/* Column 3: Secondary Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-semibold text-gold tracking-widest uppercase">
              Gourmet Links
            </h4>
            <div className="flex flex-col gap-2 font-sans text-xs text-white/75">
              <a
                id="footer-nav-link-menu"
                href="#menu"
                onClick={(e) => handleLinkClick(e, "menu")}
                className="hover:text-gold transition-colors w-fit"
              >
                Our Selected Menu
              </a>
              <a
                id="footer-nav-link-gallery"
                href="#gallery"
                onClick={(e) => handleLinkClick(e, "gallery")}
                className="hover:text-gold transition-colors w-fit"
              >
                Instagram Gallery
              </a>
              <a
                id="footer-nav-link-reviews"
                href="#reviews"
                onClick={(e) => handleLinkClick(e, "reviews")}
                className="hover:text-gold transition-colors w-fit"
              >
                Guest Reviews
              </a>
              <a
                id="footer-nav-link-visitus"
                href="#visit-us"
                onClick={(e) => handleLinkClick(e, "visit-us")}
                className="hover:text-gold transition-colors w-fit"
              >
                Visit Us & Route Guide
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM METRICS BAR */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50 font-sans">
          <p>© {new Date().getFullYear()} Glass House by Coffee Project. Nestled inside Palazzo Verde, Las Piñas. All Rights Reserved.</p>
          
          <button
            id="scroll-to-top-footer-btn"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-gold transition-colors font-semibold group focus:outline-none"
            aria-label="Scroll back to top of page"
          >
            <span>Back to Summit</span>
            <ArrowUp size={12} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>

    </footer>
  );
}
