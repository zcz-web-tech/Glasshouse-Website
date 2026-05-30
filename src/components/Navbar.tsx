/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles, Feather, CalendarDays } from "lucide-react";

interface NavbarProps {
  onOpenReservation: () => void;
}

export default function Navbar({ onOpenReservation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const menuLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Signature Favorites", href: "#favorites" },
    { label: "Experience", href: "#experience" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Visit Us", href: "#visit-us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background glassmorphism transition on scroll
      setIsScrolled(window.scrollY > 50);

      // Simple intersection observer state for menu link highlights
      const scrollPosition = window.scrollY + 200;
      for (const link of menuLinks) {
        const id = link.href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
      setActiveSection(id);
    }
  };

  return (
    <nav
      id="main-glass-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        isScrolled
          ? "glass-dark gold-glow shadow-lg border-b border-gold/30 py-3"
          : "glass border-b border-white/15 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a
            id="navbar-brand-logo"
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="relative w-9 h-9 rounded-full bg-gold/10 border border-gold/45 flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:rotate-12">
              <Feather className="text-gold h-4 w-4" />
              <div className="absolute inset-0 bg-gold/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg lg:text-xl font-bold tracking-tight text-white group-hover:text-gold transition-colors">
                Glass House
              </span>
              <span className="text-[9px] tracking-[0.25em] text-gold uppercase font-serif">
                by Coffee Project
              </span>
            </div>
          </a>

          {/* Desktop Menu Links */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5">
            {menuLinks.map((link) => {
              const cleanedId = link.href.substring(1);
              const isActive = activeSection === cleanedId;
              return (
                <a
                  key={link.href}
                  id={`navlink-${cleanedId}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 relative group ${
                    isActive ? "text-gold" : "text-white/80 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {/* Subtle hover background capsule */}
                  <span className="absolute inset-0 rounded-md bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Underline for active state */}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Header Controls / CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="header-cta-reserve-btn"
              onClick={onOpenReservation}
              className="px-5 py-2.5 bg-[#C7A86B] text-white hover:bg-white hover:text-forest text-xs font-bold tracking-widest uppercase rounded-lg border border-gold transition-all duration-500 gold-glow hover:shadow-[0_0_20px_rgba(199,168,107,0.6)] flex items-center gap-1.5 hover:scale-[1.03] active:scale-95"
            >
              <CalendarDays size={14} />
              Reserve a Table
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg text-white hover:bg-white/10 text-gold transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer (Fades/Slides down) */}
      <div
        id="navbar-mobile-drawer"
        className={`fixed inset-x-0 top-[60px] bg-forest border-b border-gold/20 shadow-2xl transition-all duration-500 ease-in-out lg:hidden z-30 ${
          isMobileMenuOpen ? "opacity-100 max-h-[500px]" : "opacity-0 max-h-0 pointer-events-none"
        } overflow-hidden`}
      >
        <div className="p-6 space-y-4 bg-gradient-to-b from-forest to-botanical">
          <div className="flex flex-col gap-1">
            {menuLinks.map((link) => {
              const cleanedId = link.href.substring(1);
              const isActive = activeSection === cleanedId;
              return (
                <a
                  key={link.href}
                  id={`mobile-navlink-${cleanedId}`}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`py-3 px-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-200 flex items-center justify-between ${
                    isActive ? "bg-gold/15 text-gold" : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <Sparkles size={14} className="text-gold" />}
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-gold/10">
            <button
              id="mobile-drawer-reserve-cta"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 bg-gold hover:bg-white text-forest text-xs font-semibold tracking-widest uppercase rounded-lg border border-gold transition-colors flex items-center justify-center gap-2"
            >
              <CalendarDays size={14} />
              Reserve a Table
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
