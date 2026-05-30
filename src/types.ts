/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "coffee" | "tea" | "frappe" | "main" | "mocktail";
  image: string;
  rating?: number;
  tags?: string[];
}

export interface ExperienceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  tagline: string;
}

export interface Review {
  id: string;
  name: string;
  reviewText: string;
  rating: number;
  avatar: string;
  role: string;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: "glass-terrace" | "botanical-lounge" | "private-alcove" | "garden-patio";
  specialRequests?: string;
}
