export type RoomType = 'triple' | 'twin' | 'single' | 'studio';

export interface RoomFeature {
  icon: string;
  label: string;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  type: RoomType;
  typeLabel: string;
  occupancyLabel: string;
  tagline: string;
  description: string[];
  price: number;
  /** Monthly rent for the AC variant of the same room, if offered. */
  priceAc?: number;
  deposit: number;
  size: string;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  features: RoomFeature[];
  perks: string[];
  availability: 'Available' | 'Few beds left' | 'Waitlist';
  popular?: boolean;
}

export interface Amenity {
  icon: string;
  name: string;
  description: string;
  category: 'Comfort & rooms' | 'Safety & services';
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface Faq {
  q: string;
  a: string;
  category: 'General' | 'Booking & payments' | 'Living here' | 'Services';
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  span?: 'wide' | 'tall' | '';
}

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface NearbyPlace {
  icon: string;
  name: string;
  time: string;
  tag: string;
}

export interface WhyUsPoint {
  icon: string;
  title: string;
  text: string;
}

export type LocationId = 'rabale' | 'ghansoli';

export interface LocationPhone {
  label: string;
  href: string;
}

/** One Tridev Heights property. Rent and room types are the same at every location. */
export interface PgLocation {
  id: LocationId;
  name: string;
  /** Short label for chips and badges, e.g. "Ghansoli". */
  area: string;
  badge?: string;
  tagline: string;
  address: string;
  landmark: string;
  phones: LocationPhone[];
  /** Google Maps embed URL for the iframe. */
  mapEmbed: string;
  /** Opens the Google Maps listing (works in the Maps app on phones). */
  mapLink: string;
  /** Turn-by-turn directions from the visitor's current position. */
  directions: string;
  cover: string;
  highlights: string[];
  photos: GalleryImage[];
  nearby: NearbyPlace[];
}
