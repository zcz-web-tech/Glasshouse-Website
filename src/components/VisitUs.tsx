/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MapPin, Clock, PhoneCall, Car, Compass, Sparkles, Check } from "lucide-react";

interface RoutingInfo {
  start: string;
  directions: string[];
  duration: string;
  distance: string;
}

export default function VisitUs() {
  const [activeRoute, setActiveRoute] = useState<string>("alabang");

  const routePresets: Record<string, RoutingInfo> = {
    alabang: {
      start: "Alabang / Filinvest Area",
      duration: "12-15 mins",
      distance: "8.4 km",
      directions: [
        "Head west on Alabang-Zapote Road toward Daang Hari Road.",
        "Turn left onto Daang Hari Road and continue straight for 5 km.",
        "Make a right turn into Evia City/Vista Alabang Boulevard.",
        "Take the second exit at the roundabout toward Palazzo Verde entrance.",
        "Show your pre-booking reservation at the Vista Alabang Gate for priority valet access.",
      ],
    },
    makati: {
      start: "Makati / BGC via MCX",
      duration: "25-30 mins",
      distance: "24.5 km",
      directions: [
        "Take SLEX southbound from Makati and exit at MCX (Muntinlupa-Cavite Expressway).",
        "Merge onto Daang Hari Road toward Las Piñas.",
        "Continue for 3.5 km, then turn left at the Palazzo Verde Boulevard.",
        "Follow signs toward the towering glass domes of Palazzo Verde on your left.",
        "Pull directly up to the Glass House main gates for complimentary valet parking.",
      ],
    },
    cavite: {
      start: "Cavite (Bacoor/Imus)",
      duration: "15-20 mins",
      distance: "10.2 km",
      directions: [
        "Take Molino Boulevard eastbound toward Daang Hari Road.",
        "Turn left onto Daang Hari Road and continue for 4 km.",
        "Make a left turn at the Vista Avenue entrance leading to Palazzo Verde.",
        "The Glass House dome is clearly visible through the private estates on your right.",
      ],
    },
  };

  const infoCards = [
    {
      id: "info-loc",
      icon: <MapPin className="text-gold" size={24} />,
      title: "Our Sanctuary",
      lines: ["Glass House by Coffee Project", "Palazzo Verde, Vista Alabang,", "Las Piñas, Philippines"],
      actionLabel: "Google Maps directions",
      link: "https://maps.google.com/?q=Glass+House+by+Coffee+Project+Palazzo+Verde+Las+Piñas",
    },
    {
      id: "info-hours",
      icon: <Clock className="text-gold" size={24} />,
      title: "Opening Hours",
      lines: ["Monday - Thursday: 7:00 AM - 10:00 PM", "Friday - Sunday: 7:00 AM - 11:00 PM", "Holiday hours may vary."],
      actionLabel: "View Holiday schedule",
    },
    {
      id: "info-reserve",
      icon: <PhoneCall className="text-gold" size={24} />,
      title: "Reservations",
      lines: ["Direct: +63 917 888 4744", "Events: events@glasshousevista.com", "Walk-ins are warmly accommodated."],
      actionLabel: "Call Concierge",
      link: "tel:+639178884744",
    },
    {
      id: "info-parking",
      icon: <Car className="text-gold" size={24} />,
      title: "Parking Options",
      lines: ["Free Dedicated Café Parking", "Complimentary Valet Services Available", "Secured Palazzo Verde Grounds"],
      actionLabel: "Valet specifications",
    },
  ];

  return (
    <section id="visit-us" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative foliage elements */}
      <div className="absolute right-[-10%] top-[15%] w-96 h-96 rounded-full bg-botanical/5 blur-3xl pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[10%] w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold">
            DIRECTIONS & DETAILS
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Visit Our Botanical Oasis
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            Beautifully nestled within the grand gothic surroundings of Palazzo Verde along Daang Hari Road, 
            the Glass House stands as a glowing sanctuary of warmth and tranquility.
          </p>
        </div>

        {/* Map and Routing Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Map Frame (Left 7-columns) */}
          <div id="visitus-map-section" className="lg:col-span-7 glass-light p-3 rounded-2xl border border-gold/30 shadow-xl overflow-hidden flex flex-col h-[480px]">
            <div className="relative w-full h-full rounded-xl overflow-hidden">
              {/* Premium map frame with dark custom overlay capability */}
              <iframe
                title="Glass House by Coffee Project Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3864.2185566373854!2d121.01160357591605!3d14.414704381395563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397d1e8a93cb337%3A0xcb1b59f77f52f3af!2sGlass%20House%20by%20Coffee%20Project!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(10%) contrast(105%) brightness(98%)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Compass Routing (Right 5-columns) */}
          <div id="routing-engine-section" className="lg:col-span-5 glass-light border border-gold/35 rounded-2xl p-6 lg:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Compass className="text-gold h-5 w-5 animate-spin-slow" />
                <h3 className="font-display text-xl lg:text-2xl font-bold text-forest">
                  Aesthetic Route Guide
                </h3>
              </div>
              <p className="font-sans text-xs text-forest/80 mb-6 leading-relaxed">
                Choose a general starting perimeter to compute driving recommendations to the café:
              </p>

              {/* Start selection triggers */}
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(routePresets).map(([key, value]) => {
                  const isActive = activeRoute === key;
                  return (
                    <button
                      key={key}
                      id={`preset-btn-${key}`}
                      onClick={() => setActiveRoute(key)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider transition-all duration-300 ${
                        isActive
                          ? "bg-forest text-gold border border-gold/50 shadow gold-glow scale-[1.02]"
                          : "bg-white/40 text-forest border border-gold/15 hover:bg-white"
                      }`}
                    >
                      {value.start}
                    </button>
                  );
                })}
              </div>

              {/* Driving details */}
              <div className="space-y-4 bg-white/40 p-5 rounded-xl border border-gold/15 mb-6">
                <div className="flex justify-between items-center text-xs font-bold font-mono tracking-wide text-forest pb-3 border-b border-gold/20">
                  <span className="flex items-center gap-1.5 uppercase text-[10px]">
                    <Sparkles size={11} className="text-gold" /> Estimated Duration
                  </span>
                  <span className="text-gold font-bold">{routePresets[activeRoute].duration}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold font-mono tracking-wide text-forest pb-3 border-b border-gold/20">
                  <span className="flex items-center gap-1.5 uppercase text-[10px]">
                    Distance
                  </span>
                  <span className="text-forest/85">{routePresets[activeRoute].distance}</span>
                </div>

                {/* Steps */}
                <div className="space-y-2 lg:space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-forest/70 block">
                    Step-by-Step Navigation
                  </span>
                  <ol className="list-decimal pl-4 text-xs text-forest/90 space-y-1.5 leading-relaxed font-sans">
                    {routePresets[activeRoute].directions.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <a
              id="get-directions-action-btn"
              href="https://maps.google.com/?q=Glass+House+by+Coffee+Project+Palazzo+Verde+Las+Piñas"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-block text-center py-3.5 bg-forest text-gold font-sans font-bold uppercase text-xs tracking-widest rounded-xl hover:bg-gold hover:text-white transition-all duration-350 border border-gold/40 shadow gold-glow"
            >
              Get Directions in Google Maps
            </a>
          </div>
        </div>

        {/* Dynamic Details Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card) => (
            <div
              key={card.id}
              id={card.id}
              className="glass-light border border-gold/20 p-6 rounded-2xl shadow-md card-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-white/40 rounded-xl flex items-center justify-center mb-4 border border-gold/15">
                  {card.icon}
                </div>
                <h4 className="font-display text-lg font-bold text-forest mb-2">
                  {card.title}
                </h4>
                <div className="space-y-1.5 font-sans text-xs text-forest/80">
                  {card.lines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Bottom trigger label */}
              {card.link ? (
                <a
                  id={`${card.id}-link`}
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-gold hover:text-forest font-bold border-b border-transparent hover:border-forest transition-colors w-fit pt-2"
                >
                  {card.actionLabel} &rarr;
                </a>
              ) : (
                <span className="mt-4 text-[10px] text-forest/40 uppercase tracking-widest font-bold block pt-2 border-t border-gold/10">
                  ✓ {card.actionLabel}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
