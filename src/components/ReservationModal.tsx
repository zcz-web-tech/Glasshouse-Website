/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, Users, MapPin, Feather, CheckCircle, Sparkles, Award } from "lucide-react";
import { ReservationData } from "../types";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState<ReservationData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    seatingPreference: "glass-terrace",
    specialRequests: "",
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const seatingRooms = [
    {
      id: "glass-terrace" as const,
      name: "The Glass Terrace",
      description: "Direct skylight views with hanging baskets, premium romantic atmosphere.",
      availability: "Highly Coveted",
    },
    {
      id: "botanical-lounge" as const,
      name: "The Botanical Lounge",
      description: "Cosy velvet armchairs surrounded by giant monsteras and rare ferns.",
      availability: "Limited Spaces",
    },
    {
      id: "private-alcove" as const,
      name: "Imperial Private Alcove",
      description: "Separated by glass-and-brass screens, absolute luxury for intimate dates.",
      availability: "Booking Required",
    },
    {
      id: "garden-patio" as const,
      name: "Palazzo Garden Patio",
      description: "Al fresco dining under climbing white roses and night twilight sky.",
      availability: "Open-Air Comfort",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectRoom = (roomId: ReservationData["seatingPreference"]) => {
    setFormData((prev) => ({ ...prev, seatingPreference: roomId }));
  };

  const handleGuestsChange = (increment: boolean) => {
    setFormData((prev) => {
      const current = prev.guests;
      const next = increment ? current + 1 : current - 1;
      return { ...prev, guests: Math.max(1, Math.min(12, next)) };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      alert("Please fill in all primary fields so we can curate your reservation.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);
    }, 1200);
  };

  const resetForm = () => {
    setBookingConfirmed(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 2,
      seatingPreference: "glass-terrace",
      specialRequests: "",
    });
    onClose();
  };

  // Generate a random high-end booking reference
  const bookingReference = `GH-${Math.floor(1000 + Math.random() * 9000)}-${formData.date.slice(-2) || '26'}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="reservation-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
          {/* Overlay to close */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            id="reservation-container"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl glass-light border border-gold/40 rounded-2xl shadow-2xl overflow-hidden z-10 my-8"
          >
            {/* Header branding */}
            <div className="glass-dark px-6 py-6 text-white border-b border-gold/20 relative">
              <button
                id="close-reservation-btn"
                onClick={onClose}
                className="absolute right-6 top-6 p-1.5 rounded-full hover:bg-white/10 text-gold transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-2 mb-1">
                <Feather className="text-gold h-5 w-5 animate-pulse" />
                <span className="font-sans text-xs tracking-widest text-gold uppercase font-bold">
                  Botanical Table Curation
                </span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl text-cream tracking-tight font-bold">
                Glass House Reservation
              </h3>
              <p className="font-sans text-xs text-white/70 italic mt-1">
                Complementary valet parking and personalized floral centerpiece curations included.
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 max-h-[70vh] overflow-y-auto bg-transparent">
              {!bookingConfirmed ? (
                <form id="reservation-form" onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Dining Lounge Selection */}
                  <div>
                    <h4 className="font-display text-lg text-forest font-semibold mb-3 flex items-center gap-2">
                      <span className="text-gold">I.</span> Select Your Dining Lounge
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {seatingRooms.map((room) => {
                        const isSelected = formData.seatingPreference === room.id;
                        return (
                          <div
                            key={room.id}
                            id={`room-selection-${room.id}`}
                            onClick={() => selectRoom(room.id)}
                            className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                              isSelected
                                ? "bg-forest text-gold border-gold/70 shadow-md ring-1 ring-gold"
                                : "bg-white/20 border-gold/15 hover:border-gold/35 hover:bg-white/50"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <span className={`font-display text-base font-bold ${
                                isSelected ? "text-gold" : "text-forest"
                              }`}>
                                {room.name}
                              </span>
                              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                                isSelected ? "bg-gold text-forest" : "bg-forest/10 text-forest"
                              }`}>
                                {room.availability}
                              </span>
                            </div>
                            <p className={`font-sans text-xs leading-relaxed ${
                              isSelected ? "text-cream/90" : "text-forest/85"
                            }`}>
                              {room.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Date, Time, Guests */}
                  <div>
                    <h4 className="font-display text-lg text-forest font-semibold mb-3 flex items-center gap-2">
                      <span className="text-gold">II.</span> Timing & Seating Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Date selection */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider flex items-center gap-1.5">
                          <Calendar size={13} className="text-gold" />
                          Choose Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full px-3 py-2 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        />
                      </div>

                      {/* Time selection */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider flex items-center gap-1.5">
                          <Clock size={13} className="text-gold" />
                          Choose Time *
                        </label>
                        <select
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        >
                          <option value="">Select Time</option>
                          <option value="08:00 AM">08:00 AM (Breakfast)</option>
                          <option value="10:00 AM">10:00 AM (Brunch)</option>
                          <option value="12:00 PM">12:00 PM (Lunch)</option>
                          <option value="02:00 PM">02:00 PM (Afternoon Tea)</option>
                          <option value="04:00 PM">04:00 PM (Sunset Drinks)</option>
                          <option value="06:00 PM">06:00 PM (Dinner Sunset)</option>
                          <option value="08:00 PM">08:00 PM (Late-Night Dining)</option>
                        </select>
                      </div>

                      {/* Guests Selection */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider flex items-center gap-1.5">
                          <Users size={13} className="text-gold" />
                          Total Guests *
                        </label>
                        <div className="flex items-center justify-between px-3 py-1.5 bg-white/40 rounded-lg border border-gold/20">
                          <button
                            type="button"
                            onClick={() => handleGuestsChange(false)}
                            className="w-8 h-8 rounded-full border border-gold/25 text-forest hover:bg-forest hover:text-white font-bold flex items-center justify-center transition-all"
                            disabled={formData.guests <= 1}
                          >
                            -
                          </button>
                          <span className="font-sans text-sm font-bold text-forest">
                            {formData.guests} Guest{formData.guests > 1 ? "s" : ""}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleGuestsChange(true)}
                            className="w-8 h-8 rounded-full border border-gold/25 text-forest hover:bg-forest hover:text-white font-bold flex items-center justify-center transition-all"
                            disabled={formData.guests >= 12}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Guest details */}
                  <div className="space-y-4">
                    <h4 className="font-display text-lg text-forest font-semibold flex items-center gap-2">
                      <span className="text-gold">III.</span> High-Prestige Guest Registry
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Lord/Lady Dela Cruz"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest placeholder-[#1D2C23]/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="guest@domain.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest placeholder-[#1D2C23]/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider">
                          Contact Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="+63 9XX XXX XXXX"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest placeholder-[#1D2C23]/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        />
                      </div>

                      {/* Special arrangements */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-forest uppercase tracking-wider">
                          Aesthetic Preparations / Dietaries
                        </label>
                        <input
                          type="text"
                          name="specialRequests"
                          placeholder="e.g., Birthday roses, dietary allergies, vegan menu"
                          value={formData.specialRequests}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2.5 bg-white/40 focus:bg-white rounded-lg border border-gold/20 text-sm text-forest placeholder-[#1D2C23]/40 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submission buttons */}
                  <div className="pt-4 border-t border-gold/20 flex justify-end gap-3">
                    <button
                      id="cancel-reservation-btn"
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-lg text-sm text-forest hover:bg-gold/15 uppercase tracking-wider font-bold transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      id="submit-reservation-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="relative px-8 py-2.5 bg-forest text-gold font-bold uppercase text-xs tracking-widest rounded-lg border border-gold hover:bg-gold hover:text-white transition-all duration-550 overflow-hidden group shadow-md gold-glow"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin"></span>
                            Refining Seat...
                          </>
                        ) : (
                          <>
                            <Sparkles size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                            Secure VIP Table
                          </>
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Interactive Luxury Confirmation Ticket */
                <motion.div
                  id="reservation-confirmation-ticket"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-4 px-2"
                >
                  <div className="mx-auto max-w-md glass-light border border-gold/40 rounded-2xl shadow-xl overflow-hidden relative">
                    {/* Golden luxury strip */}
                    <div className="glass-dark border-b border-gold/20 text-center py-4 px-4 text-cream relative">
                      <Award className="mx-auto text-gold mb-1 animate-bounce" size={24} />
                      <h5 className="font-display text-lg tracking-widest uppercase text-gold font-bold">
                        Glass House Admission Card
                      </h5>
                      <span className="text-[10px] text-gold/80 italic font-mono font-bold">
                        {bookingReference}
                      </span>
                    </div>

                    {/* Ticket details */}
                    <div className="p-6 space-y-4 font-sans text-sm relative">
                      {/* Delicate watermark effect decorative circle */}
                      <div className="absolute right-4 bottom-4 w-28 h-28 border border-gold/15 rounded-full flex items-center justify-center opacity-40">
                        <div className="w-20 h-20 border border-dotted border-gold/25 rounded-full flex items-center justify-center">
                          <CheckCircle className="text-gold" size={32} />
                        </div>
                      </div>

                      <div className="text-center pb-4 border-b border-gold/20">
                        <p className="text-xs text-forest/70 tracking-wider uppercase font-bold">Esteemed Guest Registered</p>
                        <h4 className="font-display text-xl text-forest font-bold mt-1">
                          {formData.name}
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gold/15">
                        <div>
                          <span className="text-[10px] text-forest/60 uppercase tracking-widest font-bold block">Lounge Venue</span>
                          <span className="font-bold text-forest text-xs">
                            {seatingRooms.find((r) => r.id === formData.seatingPreference)?.name || "The Glass Terrace"}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-forest/60 uppercase tracking-widest font-bold block">Party Count</span>
                          <span className="font-bold text-forest text-xs">
                            {formData.guests} Seats Allocated
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gold/15">
                        <div>
                          <span className="text-[10px] text-forest/60 uppercase tracking-widest font-bold block">Selected Date</span>
                          <span className="font-bold text-forest text-xs flex items-center gap-1">
                            <Calendar size={12} className="text-gold" />
                            {new Date(formData.date).toLocaleDateString("en-US", {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-forest/60 uppercase tracking-widest font-bold block">Appointment Time</span>
                          <span className="font-bold text-forest text-xs flex items-center gap-1">
                            <Clock size={12} className="text-gold" />
                            {formData.time}
                          </span>
                        </div>
                      </div>

                      {formData.specialRequests && (
                        <div className="pb-2 text-xs">
                          <span className="text-[10px] text-forest/60 uppercase tracking-widest font-bold block">Aesthetic Notes</span>
                          <p className="text-forest italic bg-white/30 p-2 rounded-lg border border-gold/15">
                            "{formData.specialRequests}"
                          </p>
                        </div>
                      )}

                      <div className="bg-white/40 p-3 rounded-lg flex items-start gap-2.5 border border-gold/15 text-xs text-forest/90">
                        <MapPin className="text-gold shrink-0 mt-0.5" size={14} />
                        <div>
                          <span className="font-bold">Palazzo Verde Entrance Gate</span>
                          <p className="text-[10px] text-forest/80">
                            Present this digital ticket at the Vista Alabang main entrance validation booth for complimentary valet parking.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Footer decoration */}
                    <div className="bg-white/30 text-center py-3 border-t border-dotted border-gold/30">
                      <p className="text-[10px] text-forest/80 uppercase tracking-widest font-bold">
                        We look forward to welcoming you.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <button
                      id="reset-reservation-btn"
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-forest text-gold font-bold uppercase text-xs tracking-widest rounded-lg border border-gold hover:bg-gold hover:text-white transition-all duration-300 gold-glow"
                    >
                      Done & Close
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
