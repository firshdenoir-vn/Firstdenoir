export interface Product {
  id: number;
  name: string;
  collection: string;
  price: number;
  image: string;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  volume: string;
  rating: number;
  reviews: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Midnight Elegance",
    collection: "Signature",
    price: 299,
    image: "https://images.unsplash.com/photo-1595437113033-63cd102402fd?w=500&h=500&fit=crop",
    description: "A captivating fragrance that embodies the essence of sophistication and mystery. Rich amber and sensual musk create an unforgettable signature.",
    notes: {
      top: ["Bergamot", "Grapefruit", "Pink Pepper"],
      heart: ["Jasmine", "Rose", "Iris"],
      base: ["Amber", "Musk", "Sandalwood"],
    },
    volume: "100ml",
    rating: 4.8,
    reviews: 324,
    featured: true,
  },
  {
    id: 2,
    name: "Golden Hour",
    collection: "Timeless",
    price: 259,
    image: "https://images.unsplash.com/photo-1626211249799-a45e3f6e5dd3?w=500&h=500&fit=crop",
    description: "Inspired by the magical moment when day transitions to night. A harmonious blend of floral and woody notes that dance on the skin.",
    notes: {
      top: ["Mandarin", "Cardamom", "Saffron"],
      heart: ["Orange Blossom", "Ylang-Ylang", "Geranium"],
      base: ["Cedar", "Vetiver", "Peru Balsam"],
    },
    volume: "100ml",
    rating: 4.7,
    reviews: 287,
    featured: true,
  },
  {
    id: 3,
    name: "Noir Essence",
    collection: "Signature",
    price: 289,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=500&fit=crop",
    description: "A mysterious fragrance for the bold and daring. Deep, intoxicating notes of oud and leather form the heart of this luxurious composition.",
    notes: {
      top: ["Incense", "Oud", "Cinnamon"],
      heart: ["Agarwood", "Leather", "Tobacco"],
      base: ["Black Musk", "Patchouli", "vanilla"],
    },
    volume: "100ml",
    rating: 4.9,
    reviews: 412,
    featured: true,
  },
  {
    id: 4,
    name: "Baroque Rose",
    collection: "Floral",
    price: 249,
    image: "https://images.unsplash.com/photo-1577318810282-6c922ee3ae3f?w=500&h=500&fit=crop",
    description: "A celebration of the fragrant rose enhanced with precious spices. Elegant, feminine, and absolutely mesmerizing.",
    notes: {
      top: ["Lemon", "Coriander", "Anise"],
      heart: ["Damask Rose", "Peony", "Osmanthus"],
      base: ["Vanilla", "Musk", "Sandalwood"],
    },
    volume: "100ml",
    rating: 4.6,
    reviews: 203,
  },
  {
    id: 5,
    name: "Citrus Nobility",
    collection: "Fresh",
    price: 229,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&h=500&fit=crop",
    description: "A fresh and vibrant fragrance that captures the brightness of citrus fruits with an elegant woody base. Perfect for daytime sophistication.",
    notes: {
      top: ["Neroli", "Lemon", "Ginger"],
      heart: ["Petitgrain", "Black Currant", "Violet"],
      base: ["Cedar", "Maié Wood", "Cashmere"],
    },
    volume: "100ml",
    rating: 4.5,
    reviews: 156,
  },
  {
    id: 6,
    name: "Pearl Moonlight",
    collection: "Timeless",
    price: 279,
    image: "https://images.unsplash.com/photo-1583206003318-f6c4ee9b1b59?w=500&h=500&fit=crop",
    description: "A luminous fragrance inspired by moonlit nights. Soft flowers and gentle musks create an intimate and sensual aura.",
    notes: {
      top: ["Tuberose", "Freesia", "Lilac"],
      heart: ["Gardenia", "Magnolia", "White Musk"],
      base: ["Amber", "Sandalwood", "Talc Musk"],
    },
    volume: "100ml",
    rating: 4.7,
    reviews: 298,
  },
  {
    id: 7,
    name: "Spice & Smoke",
    collection: "Signature",
    price: 269,
    image: "https://images.unsplash.com/photo-1601425260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
    description: "An intriguing blend of exotic spices and smoky undertones. A bold statement for those who appreciate complexity and depth.",
    notes: {
      top: ["Clove", "Nutmeg", "Pink Pepper"],
      heart: ["Incense", "Cumin", "Black Cardamom"],
      base: ["Smoky Oud", "Charcoal", "Leather"],
    },
    volume: "100ml",
    rating: 4.8,
    reviews: 267,
  },
  {
    id: 8,
    name: "Silk Dreams",
    collection: "Floral",
    price: 239,
    image: "https://images.unsplash.com/photo-1547887537-6435dcf9b432?w=500&h=500&fit=crop",
    description: "Whisper-soft florals with creamy vanilla, creating a dreamy, comforting fragrance. Like wearing a cloud of pure luxury.",
    notes: {
      top: ["Lily of the Valley", "Neroli", "Bergamot"],
      heart: ["Peach", "Almond Blossom", "Tuberose"],
      base: ["Vanilla Bourbon", "Sandalwood", "Creamy Musk"],
    },
    volume: "100ml",
    rating: 4.6,
    reviews: 189,
  },
];
