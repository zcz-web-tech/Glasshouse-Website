/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CUSTOMER_REVIEWS } from "../data";
import { Star, Quote, Heart, Sparkles, Send, CheckCircle } from "lucide-react";
import { Review } from "../types";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(CUSTOMER_REVIEWS);
  const [newReview, setNewReview] = useState({
    name: "",
    reviewText: "",
    rating: 5,
    role: "Aesthetic Connoisseur"
  });
  
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Render Star elements
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        size={14}
        className={idx < rating ? "text-gold fill-gold" : "text-dark/20"}
      />
    ));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating: number) => {
    setNewReview((prev) => ({ ...prev, rating }));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.reviewText) {
      alert("Please provide your name and some words to express your experience.");
      return;
    }

    const createdReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name: newReview.name,
      reviewText: newReview.reviewText,
      rating: newReview.rating,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80", // Elegant high quality portrait placeholder
      role: newReview.role
    };

    setReviews((prev) => [createdReview, ...prev]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setShowForm(false);
      setNewReview({ name: "", reviewText: "", rating: 5, role: "Aesthetic Connoisseur" });
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-beige/35 relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute left-[-10%] top-[40%] w-[500px] h-[500px] bg-botanical/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold">
            ESTEEMED EXPERIENCES
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-forest mt-2 mb-4">
            Guest Testimonials
          </h2>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-dark/80 text-sm lg:text-base leading-relaxed">
            Discover recommendations and warm reviews from customers who have stepped inside our botanical dome sanctuary.
          </p>
        </div>

        {/* Reviews Cards Deck */}
        <div id="reviews-cards-deck" className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              id={rev.id}
              className="glass-light rounded-2xl p-8 border border-gold/20 card-hover shadow-md flex flex-col justify-between relative group"
            >
              {/* Delicate top quotation mark icon */}
              <div className="absolute right-6 top-6 text-gold/20 group-hover:text-gold/35 transition-colors">
                <Quote size={52} className="rotate-180" />
              </div>

              <div className="space-y-4">
                {/* Visual rating stars */}
                <div className="flex gap-1">
                  {renderStars(rev.rating)}
                </div>

                <p className="font-sans text-sm text-forest/90 leading-relaxed italic relative z-10">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Reviewer Details Footer */}
              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-gold/20 relative z-10">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-gold/25 shrink-0 bg-white/40">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h5 className="font-display text-sm font-bold text-forest leading-none">
                    {rev.name}
                  </h5>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gold block mt-1">
                    {rev.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Toggleable Luxury Review Drafting Drawer Panel */}
        <div className="text-center">
          {!showForm ? (
            <button
              id="draft-review-opener-btn"
              onClick={() => setShowForm(true)}
              className="px-6 py-3.5 bg-forest text-gold hover:bg-gold hover:text-white text-xs font-bold tracking-widest uppercase rounded-lg border border-gold transition-all duration-300 gold-glow hover:shadow-[0_0_20px_rgba(199,168,107,0.5)] inline-flex items-center gap-2"
            >
              <Sparkles size={14} className="text-gold" />
              Express Your Experience
            </button>
          ) : (
            <div className="max-w-lg mx-auto glass-light rounded-2xl border border-gold/30 p-8 text-left shadow-2xl">
              
              <div className="flex justify-between items-center pb-4 border-b border-gold/25 mb-6">
                <h4 className="font-display text-lg font-bold text-forest flex items-center gap-1.5">
                  <Heart className="text-gold" size={18} />
                  Ambiance Registry
                </h4>
                <button
                  id="cancel-review-btn"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-forest/60 hover:text-gold font-bold"
                >
                  Cancel
                </button>
              </div>

              {isSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 bg-forest rounded-full flex items-center justify-center mx-auto text-gold border border-gold/20 shadow">
                    <CheckCircle size={28} />
                  </div>
                  <h5 className="font-display text-xl text-forest font-bold">Registry Updated</h5>
                  <p className="font-sans text-xs text-forest/80">
                    Thank you. Your aesthetic review is compiled and published in real-time.
                  </p>
                </div>
              ) : (
                <form id="express-review-form" onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  {/* Rating choose */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-forest/90 block">
                      Rating Star Selection
                    </label>
                    <div className="flex gap-1.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <button
                          key={idx}
                          id={`rating-star-btn-${idx}`}
                          type="button"
                          onClick={() => handleRatingChange(idx + 1)}
                          className="focus:outline-none"
                        >
                          <Star
                            size={20}
                            className={
                              idx < newReview.rating
                                ? "text-gold fill-gold transform hover:scale-110 transition-transform cursor-pointer"
                                : "text-forest/20 cursor-pointer"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-forest/90 block">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={newReview.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Patron Dela Cruz"
                        className="w-full px-3 py-2 bg-white/45 focus:bg-white rounded-lg border border-gold/20 text-xs text-forest placeholder-[#1D2C23]/40 focus:border-gold outline-none transition-all"
                      />
                    </div>

                    {/* Role descriptor */}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-forest/90 block">
                        Status / Profession
                      </label>
                      <input
                        type="text"
                        name="role"
                        value={newReview.role}
                        onChange={handleInputChange}
                        placeholder="Local Guide / Coffee Lover"
                        className="w-full px-3 py-2 bg-white/45 focus:bg-white rounded-lg border border-gold/20 text-xs text-forest placeholder-[#1D2C23]/40 focus:border-gold outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Message body */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-forest/90 block">
                      Your Guest Experience
                    </label>
                    <textarea
                      name="reviewText"
                      rows={3}
                      value={newReview.reviewText}
                      onChange={handleInputChange}
                      required
                      placeholder="Share details of food taste, garden seating, service warmth..."
                      className="w-full px-3 py-2 bg-white/45 focus:bg-white rounded-lg border border-gold/20 text-xs text-forest placeholder-[#1D2C23]/40 focus:border-gold outline-none resize-none transition-all"
                    />
                  </div>

                  {/* Trigger */}
                  <div className="pt-2 flex justify-end">
                    <button
                      id="submit-review-btn"
                      type="submit"
                      className="px-6 py-2.5 bg-forest text-gold font-sans font-bold uppercase text-[10px] tracking-widest rounded-lg border border-gold hover:bg-gold hover:text-white transition-all gold-glow duration-300 flex items-center gap-1.5 shadow"
                    >
                      <Send size={11} />
                      Transmit Review
                    </button>
                  </div>

                </form>
              )}

            </div>
          )}
        </div>

      </div>
    </section>
  );
}
