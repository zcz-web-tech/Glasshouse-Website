/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Favorites from "./components/Favorites";
import Experience from "./components/Experience";
import MenuPreview from "./components/MenuPreview";
import InstagramGallery from "./components/InstagramGallery";
import Reviews from "./components/Reviews";
import VisitUs from "./components/VisitUs";
import Footer from "./components/Footer";
import ReservationModal from "./components/ReservationModal";
import { Sparkles, Flower2 } from "lucide-react";

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const openReservation = () => setIsReservationOpen(true);
  const closeReservation = () => setIsReservationOpen(false);

  return (
    <div id="app-root-container" className="bg-cream selection:bg-gold selection:text-forest min-h-screen relative flex flex-col justify-between">
      
      {/* Immersive Golden Botanical Decorative Elements (Floating along bounds of page) */}
      <div className="fixed left-4 bottom-4 z-30 pointer-events-none opacity-40 hover:opacity-100 transition-opacity duration-500">
        <div className="glass-dark border border-gold/30 text-gold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl backdrop-blur-md">
          <Flower2 size={12} className="text-gold animate-spin-slow animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-gold font-bold">
            Las Piñas Sanctuary
          </span>
        </div>
      </div>

      {/* Sticky Glassmorphic Navbar */}
      <Navbar onOpenReservation={openReservation} />

      {/* Main Page Sections Container */}
      <main className="flex-grow">
        
        {/* Section 1: Hero Segment */}
        <Hero onOpenReservation={openReservation} />

        {/* Section 2: About the Café Story */}
        <About />

        {/* Section 3: Signature Favorites */}
        <Favorites onOpenReservation={openReservation} />

        {/* Section 4: The Experience */}
        <Experience onOpenReservation={openReservation} />

        {/* Section 5: Menu Preview toggles */}
        <MenuPreview onOpenReservation={openReservation} />

        {/* Section 6: Instagram Photo Grid */}
        <InstagramGallery />

        {/* Section 7: Testimonials & Reviews */}
        <Reviews />

        {/* Section 8: Location map and instructions */}
        <VisitUs />

      </main>

      {/* Section 9 / Footer: Final branding block & references */}
      <Footer onOpenReservation={openReservation} />

      {/* Golden booking modal drawer sheet */}
      <ReservationModal isOpen={isReservationOpen} onClose={closeReservation} />
      
    </div>
  );
}
