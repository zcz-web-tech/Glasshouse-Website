/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, ExperienceCategory, Review } from "./types";

// Images generated or curated
export const IMAGES = {
  hero: "/src/assets/images/glasshouse_hero_1780129245750.png",
  about: "/src/assets/images/glasshouse_about_1780129274499.png",
  roseLatte: "/src/assets/images/rose_latte_1780129295496.png",
  zitiPasta: "/src/assets/images/pasta_dish_1780129318723.png",
  rubyVelvet: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
  margherita: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80",
  squidInk: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
  steakDiane: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
  strawberryFrappe: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
  sunriseCooler: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
  spanishLatte: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
  frenchVanilla: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  matchaFrappe: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
  chocolateFrappe: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80",
  cappuccinoFrappe: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  chickenConfit: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80",
  salmonBelly: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=600&q=80",
  glasshouseMocktail: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80",
  tea1: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80", // ruby velvet style
  tea2: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80",
  tea3: "https://images.unsplash.com/photo-1563887920054-911183578227?auto=format&fit=crop&w=600&q=80",
};

// Signature Favorites (Hero menu cards)
export const SIGNATURE_FAVORITES: MenuItem[] = [
  {
    id: "fav-rose-latte",
    name: "Rose Latte",
    description: "A floral and creamy signature latte featuring delicate organic petaled rose foam over our artisan espresso blend.",
    price: "₱245",
    category: "coffee",
    image: IMAGES.roseLatte,
    tags: ["Signature", "Best Seller"],
  },
  {
    id: "fav-ruby-velvet",
    name: "Ruby Velvet Latte",
    description: "A rich, smooth, and visually stunning espresso creations blended with hints of red-velvet indulgence and sweet cream.",
    price: "₱255",
    category: "coffee",
    image: IMAGES.rubyVelvet,
    tags: ["Signature", "Creamy"],
  },
  {
    id: "fav-margherita",
    name: "Margherita Pizza",
    description: "Classic Italian flavors with a housemade sourdough crust, San Marzano tomato reduction, fresh buffalo mozzarella, and garden basil.",
    price: "₱510",
    category: "main",
    image: IMAGES.margherita,
    tags: ["Sourdough", "Vegetarian"],
  },
  {
    id: "fav-ziti",
    name: "Five Cheese Ziti Al Forno",
    description: "Rich, creamy baked pasta with five varieties of artisan cheeses, roasted garlic, marinara secret spices, topped with golden crispy mozzarella.",
    price: "₱485",
    category: "main",
    image: IMAGES.zitiPasta,
    tags: ["Customer Favorite", "Hot Baked"],
  },
  {
    id: "fav-squid-ink",
    name: "Squid Ink Spaghetti in Aligue Sauce",
    description: "Signature black squid ink noodles tossed in decadent Filipino crab fat (aligue) paste, accented by succulent fresh grilled prawns and lemon zest.",
    price: "₱580",
    category: "main",
    image: IMAGES.squidInk,
    tags: ["Chef's Special", "Seafood"],
  },
  {
    id: "fav-steak-diane",
    name: "Steak Diane",
    description: "Premium pan-seared grain-fed tenderloin steak medallions smothered in rich cognac flambé cream, shallot, and truffled mushroom reduction.",
    price: "₱1,250",
    category: "main",
    image: IMAGES.steakDiane,
    tags: ["Premium", "Dinner Spotlight"],
  },
  {
    id: "fav-strawberry-frappe",
    name: "Strawberry Frappe",
    description: "Refreshing, ice-blended premium frappe layered with real strawberry preserve, rich milk, and hand-whipped vanilla bean cream toppings.",
    price: "₱260",
    category: "frappe",
    image: IMAGES.strawberryFrappe,
    tags: ["Cold Brewed", "Cooler Collection"],
  },
  {
    id: "fav-sunrise-cooler",
    name: "Sunrise Cooler",
    description: "A colorful, vibrant signature summer mocktail featuring cold-pressed orange, mango puree, layered grenadine splash, and mountain rosemary.",
    price: "₱220",
    category: "mocktail",
    image: IMAGES.sunriseCooler,
    tags: ["Botanical", "Zero-Proof"],
  },
];

// Experience Section Items
export const EXPERIENCES: ExperienceCategory[] = [
  {
    id: "exp-interiors",
    title: "Botanical Interiors",
    tagline: "Nature's Cathedral",
    description: "Step into structure of visual grace: floor-to-ceiling iron glass panels, towering skylights, and cascade arrays of lush foliage. The natural daylight floods the elegant space, orchestrating a sanctuary for relaxation.",
    image: IMAGES.about,
  },
  {
    id: "exp-craft",
    title: "Coffee & Artisan Tea",
    tagline: "Cultivated Roasts",
    description: "Every cup tells a journey. Our seasoned baristas blend world-class micro-lot espresso, utilizing specialized brewing apparatus to distill complex notes. Unwind with premium herbal floral teas curated to restore balance.",
    image: IMAGES.roseLatte,
  },
  {
    id: "exp-brunch",
    title: "Weekend Brunches",
    tagline: "Elegant Mornings",
    description: "Turn mornings into celebratory events. We offer an exquisite array of savory shakshukas, freshly baked morning pastries, fluffy sourdough toasts, and light mocktails ideal for sunlit family gatherings.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "exp-romance",
    title: "Romantic Date Nights",
    tagline: "Intimate Twilights",
    description: "As twilight settles, our dome morphs. Warm fairy lights glow, premium candles flutter, and background acoustic melodies set a spectacular, cinematic atmosphere perfect for special anniversaries or romantic dinners.",
    image: IMAGES.hero,
  },
];

// Full menu categorized preview list
export const MENU_PREVIEW_DATA: MenuItem[] = [
  // COFFEE
  { id: "cm-rose-latte", name: "Rose Latte", description: "Infused with organic rose water syrup and milk microfoam", price: "₱245", category: "coffee", image: IMAGES.roseLatte },
  { id: "cm-ruby-velvet", name: "Ruby Velvet Latte", description: "Rich chocolatey undertones, velvet cream, and high-grown espresso", price: "₱255", category: "coffee", image: IMAGES.rubyVelvet },
  { id: "cm-spanish", name: "Spanish Latte", description: "Artisan espresso paired with condensed milk and creamy textured foam", price: "₱235", category: "coffee", image: IMAGES.spanishLatte },
  { id: "cm-vanilla", name: "French Vanilla Latte", description: "Double espresso infused with absolute French vanilla bean extract", price: "₱235", category: "coffee", image: IMAGES.frenchVanilla },

  // ARTISAN TEA
  { id: "t-carnaval", name: "Carnaval Tea", description: "Robust green tea, mint leaves, dynamic tropical fruit infusion", price: "₱210", category: "tea", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80" },
  { id: "t-mixed-fruits", name: "Mixed Dried Fruits", description: "Warm botanical brew of organic dried peaches, berries, and apples", price: "₱220", category: "tea", image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" },
  { id: "t-earl-grey-kiwi", name: "Cold Brew Earl Grey Kiwi", description: "Citrusy iced black tea base with organic sweet kiwi pulps", price: "₱230", category: "tea", image: "https://images.unsplash.com/photo-1563887920054-911183578227?auto=format&fit=crop&w=600&q=80" },
  { id: "t-sweet-basil", name: "Cold Brew Carnaval & Sweet Basil", description: "Refreshing minty floral cold tea muddled with sweet garden basil leaves", price: "₱235", category: "tea", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80" },

  // FRAPPE
  { id: "f-strawberry", name: "Strawberry Frappe", description: "Premium sweet strawberries blended with frozen white-chocolate milk", price: "₱260", category: "frappe", image: IMAGES.strawberryFrappe },
  { id: "f-matcha", name: "Matcha Frappe", description: "Genuine organic Uji stoneground matcha blended with velvet ice cream cream", price: "₱270", category: "frappe", image: IMAGES.matchaFrappe },
  { id: "f-chocolate", name: "Chocolate Frappe", description: "Decadent Belgian fudge chocolate blend, salted cocoa drizzle, whipped cream", price: "₱265", category: "frappe", image: IMAGES.chocolateFrappe },
  { id: "f-cappuccino", name: "Cappuccino Frappe", description: "Espresso forward ice blend topped with cinnamon bark spice dust", price: "₱255", category: "frappe", image: IMAGES.cappuccinoFrappe },

  // MAIN COURSES
  { id: "m-squid-ink", name: "Squid Ink Spaghetti in Aligue Sauce", description: "Decadent crab cream sauce muddled with seafood medley", price: "₱580", category: "main", image: IMAGES.squidInk },
  { id: "m-ziti", name: "Five Cheese Ziti Al Forno", description: "Deliciously oven-baked pasta with dynamic premium creamy cheese blend", price: "₱485", category: "main", image: IMAGES.zitiPasta },
  { id: "m-chicken-confit", name: "Chicken Confit with Truffled Mushroom", description: "Crispy slow-braised duck fat chicken thigh resting on truffle mushroom mash", price: "₱640", category: "main", image: IMAGES.chickenConfit },
  { id: "m-steak", name: "Steak Diane", description: "Pan-seared premium beef medallions with chef's Diane brandy-reduction", price: "₱1250", category: "main", image: IMAGES.steakDiane },
  { id: "m-salmon", name: "Salmon Belly Salpicao", description: "Tender cubes of premium salmon seared with garlic cloves, olive oil, chili", price: "₱695", category: "main", image: IMAGES.salmonBelly },

  // MOCKTAILS
  { id: "mc-view", name: "Glasshouse View", description: "Vibrant blue butterfly pea tea, dynamic sparkling tonic, lime wedges", price: "₱215", category: "mocktail", image: IMAGES.glasshouseMocktail },
  { id: "mc-sunrise", name: "Sunrise Cooler", description: "Tropical mango juice, dynamic orange layers, botanical rosemary fragrance", price: "₱220", category: "mocktail", image: IMAGES.sunriseCooler },
];

export const INSTAGRAM_GALLERY = [
  {
    id: "g1",
    title: "Iconic Steel & Glass Facade",
    category: "Architecture",
    image: IMAGES.hero,
  },
  {
    id: "g2",
    title: "Artisanal Coffee Rituals",
    category: "Coffee Craft",
    image: IMAGES.roseLatte,
  },
  {
    id: "g3",
    title: "Aesthetic Sunlit Tables",
    category: "Interiors",
    image: IMAGES.about,
  },
  {
    id: "g4",
    title: "Golden Hour Baked Pasta",
    category: "Signature Dishes",
    image: IMAGES.zitiPasta,
  },
  {
    id: "g5",
    title: "Chilled Fruit Coolers & Greens",
    category: "Beverages",
    image: IMAGES.sunriseCooler,
  },
  {
    id: "g6",
    title: "Classic Woodfired Sourdough Margherita",
    category: "Gourmet Pizzas",
    image: IMAGES.margherita,
  },
  {
    id: "g7",
    title: "Botanical Fairy Lit Dinners",
    category: "Ambassador Experience",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "g8",
    title: "Freshly Harvested Herbal Tea",
    category: "Artisan Tea Collection",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80",
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Celestine Sy",
    reviewText: "One of the most beautiful cafés in the South. The architecture is majestic, and the natural lighting makes everything feel like a midsummer dream. The Squid Ink Aligue pasta is phenomenal! Every visit is absolutely worth it.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    role: "Verified Local Guide"
  },
  {
    id: "rev-2",
    name: "Timothy Valdez",
    reviewText: "Excellent food, stunning botanical interior, and handcrafted drinks that feel truly special. The signature Rose Latte is not just beautiful to look at, but absolutely delicious and soothing. A marvelous Alabang escape.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    role: "Culinary Enthusiast"
  },
  {
    id: "rev-3",
    name: "Patricia Roxas",
    reviewText: "Perfect for Sunday brunch dates, intimate celebrations, and premium family gatherings. The service is exceptionally warm and welcoming, capturing the true prestige of a high-end resort restaurant. My absolute favorite spot in Las Piñas.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    role: "Aesthetic Influencer"
  },
];
