export interface Place {
  _id: string;
  name: string;
  slug: { current: string };
  description: string;
  shortDescription: string;
  category: 'geothermal' | 'nature' | 'adventure' | 'culture' | 'food';
  isTrap: boolean;
  price: number;
  priceNote: string;
  rating: number;
  reviewCount: number;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: {
    url: string;
    alt: string;
  }[];
  highlights: string[];
  tips: string[];
  smellLevel: number;
  crowdLevel: 'low' | 'medium' | 'high';
  openingHours: string;
  website: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface Lake {
  _id: string;
  name: string;
  slug: { current: string };
  description: string;
  type: 'volcanic' | 'glacial' | 'reservoir';
  depth: number;
  area: number;
  activities: string[];
  waterQuality: 'excellent' | 'good' | 'fair';
  location: {
    lat: number;
    lng: number;
  };
  images: {
    url: string;
    alt: string;
  }[];
  bestTime: string;
  safetyNotes: string;
}

export interface Trail {
  _id: string;
  name: string;
  slug: { current: string };
  description: string;
  difficulty: 'easy' | 'moderate' | 'hard' | 'expert';
  distance: number;
  duration: number;
  elevation: number;
  type: 'loop' | 'out-and-back' | 'point-to-point';
  location: {
    lat: number;
    lng: number;
    startPoint: string;
  };
  images: {
    url: string;
    alt: string;
  }[];
  highlights: string[];
  warnings: string[];
  gpxUrl: string;
}

export interface Review {
  _id: string;
  author: string;
  avatar: string;
  rating: number;
  title: string;
  content: string;
  isVerified: boolean;
  isPaidPromotion: boolean;
  place: {
    _ref: string;
    _type: string;
  };
  createdAt: string;
  helpful: number;
}

export interface WindData {
  speed: number;
  direction: number;
  gust: number;
  timestamp: string;
}

export interface SmellData {
  level: number;
  description: string;
  direction: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavigationItem[];
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  manifest: string;
}

export type ContentType = 'places' | 'lakes' | 'trails' | 'reviews';