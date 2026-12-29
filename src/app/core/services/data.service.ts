import { Injectable } from '@angular/core';
import {
  Amenity,
  Faq,
  GalleryImage,
  LocationId,
  PgLocation,
  Room,
  Stat,
  Testimonial,
  WhyUsPoint
} from '../models';

// All photography lives in public/images/ (rooms/, ghansoli/, hero/) — all real photos of the properties.

@Injectable({ providedIn: 'root' })
export class DataService {
  readonly contact = {
    phone: '+91 83190 23587',
    phoneHref: 'tel:+918319023587',
    phone2: '+91 82105 75533',
    phone2Href: 'tel:+918210575533',
    whatsapp: 'https://wa.me/918319023587',
    whatsappText: 'https://wa.me/918319023587?text=Hi%20Tridev%20Heights!%20I%27d%20like%20to%20know%20more%20about%20your%20rooms.',
    email: 'tridevheight@gmail.com',
    instagram: 'https://www.instagram.com/tridevheights1',
    instagramHandle: '@tridevheights1',
    tagline: 'A comfortable stay',
    address: 'Rabale & Ghansoli, Navi Mumbai 400701',
    hours: 'Visits daily, 9:00 AM – 8:00 PM'
  };

  /**
   * Our properties. Rent, deposit and room types are identical at both —
   * only the address changes. Add a new branch here and it shows up on the
   * home page, Locations page, contact page, footer and both forms.
   */
  readonly locations: PgLocation[] = [
    {
      id: 'rabale',
      name: 'Tridev Heights, Rabale',
      area: 'Rabale',
      tagline: 'Our first home — minutes from Rabale station and the MIDC belt.',
      address: 'Vatsalya Vithoba Heights, Khadan Talav Road, Gothivali, Rabale, Navi Mumbai 400701',
      landmark: '5 min from Rabale railway station',
      phones: [
        { label: '+91 83190 23587', href: 'tel:+918319023587' },
        { label: '+91 82105 75533', href: 'tel:+918210575533' }
      ],
      mapEmbed: 'https://maps.google.com/maps?q=19.1370638,72.9998913&z=16&output=embed',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Tridev+Heights+PG&query_place_id=ChIJLadS1I_B5zsR_vLqWA0HQQE',
      directions: 'https://www.google.com/maps/dir/?api=1&destination=Tridev+Heights+PG&destination_place_id=ChIJLadS1I_B5zsR_vLqWA0HQQE',
      cover: 'images/rooms/double-sharing-5.jpg',
      highlights: ['Triple, double & private rooms', 'AC & non-AC options', 'Boys & girls'],
      photos: [
        { src: 'images/rooms/triple-sharing-5.jpg', alt: 'Rabale — triple sharing room', category: 'Rabale' },
        { src: 'images/rooms/double-sharing-5.jpg', alt: 'Rabale — double sharing room', category: 'Rabale' },
        { src: 'images/rooms/double-sharing-7.jpg', alt: 'Rabale — double sharing room, window side', category: 'Rabale' },
        { src: 'images/rooms/single-room-1.jpg', alt: 'Rabale — private single room', category: 'Rabale' }
      ],
      nearby: [
        { icon: 'train', name: 'Rabale railway station', time: '5 min', tag: 'Connectivity' },
        { icon: 'factory', name: 'Rabale MIDC', time: '6 min', tag: 'Work' },
        { icon: 'apartment', name: 'Mindspace IT Park, Airoli', time: '10 min', tag: 'Work' },
        { icon: 'business_center', name: 'Reliance Corporate Park, Ghansoli', time: '12 min', tag: 'Work' },
        { icon: 'local_hospital', name: 'Terna Hospital, Nerul', time: '18 min', tag: 'Essentials' },
        { icon: 'shopping_bag', name: 'Inorbit Mall, Vashi', time: '20 min', tag: 'Shopping' }
      ]
    },
    {
      id: 'ghansoli',
      name: 'Tridev Heights, Ghansoli',
      area: 'Ghansoli',
      badge: 'New',
      tagline: 'Our newest home — right by Reliance Corporate Park and Ghansoli station.',
      address: 'Jai Malhar Apartment, B-Wing, near Maratha Motors, Sector 16, Talavali, Ghansoli, Navi Mumbai 400701',
      landmark: 'Near Maratha Motors, Sector 16',
      phones: [
        { label: '+91 83190 23587', href: 'tel:+918319023587' },
        { label: '+91 91373 17942', href: 'tel:+919137317942' }
      ],
      mapEmbed: 'https://maps.google.com/maps?q=19.1265056,72.9931825&z=16&output=embed',
      mapLink: 'https://www.google.com/maps/search/?api=1&query=Tridev+heights+pg&query_place_id=ChIJq2g4FADH5zsR_I73VJr8ltY',
      directions: 'https://www.google.com/maps/dir/?api=1&destination=Tridev+heights+pg&destination_place_id=ChIJq2g4FADH5zsR_I73VJr8ltY',
      cover: 'images/ghansoli/double-room-2.jpg',
      highlights: ['Same rent as Rabale', 'AC & non-AC options', 'Covered bike parking'],
      photos: [
        { src: 'images/ghansoli/building-front.jpg', alt: 'Ghansoli — Jai Malhar Apartment, front view', category: 'Ghansoli' },
        { src: 'images/ghansoli/triple-room-1.jpg', alt: 'Ghansoli — triple sharing room', category: 'Ghansoli' },
        { src: 'images/ghansoli/double-room-1.jpg', alt: 'Ghansoli — double sharing room', category: 'Ghansoli' },
        { src: 'images/ghansoli/double-room-2.jpg', alt: 'Ghansoli — double sharing room, window side', category: 'Ghansoli' },
        { src: 'images/ghansoli/triple-room-2.jpg', alt: 'Ghansoli — spacious triple sharing room', category: 'Ghansoli' },
        { src: 'images/ghansoli/entrance.jpg', alt: 'Ghansoli — B-Wing entrance', category: 'Ghansoli' },
        { src: 'images/ghansoli/parking.jpg', alt: 'Ghansoli — covered two-wheeler parking', category: 'Ghansoli' },
        { src: 'images/ghansoli/building-side.jpg', alt: 'Ghansoli — building and car parking', category: 'Ghansoli' }
      ],
      nearby: [
        { icon: 'train', name: 'Ghansoli railway station', time: '5 min', tag: 'Connectivity' },
        { icon: 'business_center', name: 'Reliance Corporate Park', time: '8 min', tag: 'Work' },
        { icon: 'add_road', name: 'Thane–Belapur Road', time: '3 min', tag: 'Connectivity' },
        { icon: 'factory', name: 'Rabale MIDC', time: '10 min', tag: 'Work' },
        { icon: 'apartment', name: 'Mindspace IT Park, Airoli', time: '15 min', tag: 'Work' },
        { icon: 'shopping_bag', name: 'Inorbit Mall, Vashi', time: '20 min', tag: 'Shopping' }
      ]
    }
  ];

  /**
   * Hero background slideshow — HD interior shots colour-graded to the site's
   * warm navy-and-gold palette. Swap any file in public/images/hero/ to change
   * what appears; the crossfade picks them up automatically.
   */
  readonly heroSlides = [
    'images/hero/hero-1.jpg',
    'images/hero/hero-2.jpg',
    'images/hero/hero-3.jpg',
    'images/hero/hero-4.jpg'
  ];

  /** Golden marquee ribbon items. */
  readonly marquee = [
    'Now open in Ghansoli',
    'Zero brokerage, always',
    'Washing machine access',
    '24×7 CCTV & caretaker',
    '500 Mbps Wi-Fi',
    'Daily cleaning included',
    'Gas stove on every floor',
    'Fully furnished rooms',
    '₹2,000 refundable token'
  ];

  readonly rooms: Room[] = [
    {
      id: 'r1',
      slug: 'triple-sharing-room',
      name: 'Triple Sharing Room',
      type: 'triple',
      typeLabel: 'Triple sharing',
      occupancyLabel: '3 sharing',
      tagline: 'The smart start — full comfort at the friendliest price in Navi Mumbai.',
      description: [
        'Our triple sharing rooms are built for young professionals who want a well-run home without stretching the budget. Three single beds, individual wardrobes and dedicated charging points for every resident.',
        'Prefer to sleep cool? The same room is available with air conditioning — just pick the AC option when you book. Available at both Rabale and Ghansoli, same rent.'
      ],
      price: 6500,
      priceAc: 8500,
      deposit: 6500,
      size: '220 sq ft',
      rating: 4.8,
      reviews: 96,
      image: 'images/rooms/triple-sharing-5.jpg',
      gallery: [
        'images/rooms/triple-sharing-5.jpg',
        'images/ghansoli/triple-room-1.jpg',
        'images/ghansoli/triple-room-2.jpg'
      ],
      features: [
        { icon: 'bed', label: '3 single beds' },
        { icon: 'ac_unit', label: 'AC option available' },
        { icon: 'checkroom', label: 'Personal wardrobes' },
        { icon: 'wifi', label: '500 Mbps Wi-Fi' },
        { icon: 'shower', label: 'Attached bathroom' },
        { icon: 'cleaning_services', label: 'Daily housekeeping' }
      ],
      perks: ['Washing machine access', 'Gas stove on floor', 'Geyser & personal fridge', 'CCTV-secured floor'],
      availability: 'Available',
      popular: false
    },
    {
      id: 'r2',
      slug: 'double-sharing-room',
      name: 'Double Sharing Room',
      type: 'twin',
      typeLabel: 'Double sharing',
      occupancyLabel: '2 sharing',
      tagline: 'The sweet spot — space of your own, one flatmate for company.',
      description: [
        'The most-loved room at Tridev Heights. Two single beds with premium mattresses, generous wardrobes, a shared study desk and big windows that keep the room bright all day.',
        'Choose the AC variant for year-round comfort — same room, same service, cooler nights. Available at both Rabale and Ghansoli, same rent.'
      ],
      price: 8000,
      priceAc: 10000,
      deposit: 8000,
      size: '180 sq ft',
      rating: 4.4,
      reviews: 132,
      image: 'images/rooms/double-sharing-5.jpg',
      gallery: [
        'images/rooms/double-sharing-5.jpg',
        'images/rooms/double-sharing-4.jpg',
        'images/rooms/double-sharing-7.jpg',
        'images/rooms/double-sharing-8.jpg',
        'images/ghansoli/double-room-1.jpg',
        'images/ghansoli/double-room-2.jpg'
      ],
      features: [
        { icon: 'bed', label: '2 single beds' },
        { icon: 'ac_unit', label: 'AC option available' },
        { icon: 'desk', label: 'Study desk & chair' },
        { icon: 'wifi', label: '500 Mbps Wi-Fi' },
        { icon: 'shower', label: 'Attached bathroom' },
        { icon: 'cleaning_services', label: 'Daily housekeeping' }
      ],
      perks: ['Washing machine access', 'Gas stove on floor', 'Geyser & personal fridge', 'Balcony access on select rooms'],
      availability: 'Few beds left',
      popular: true
    },
    {
      id: 'r3',
      slug: 'single-sharing-room',
      name: 'Single Room (Private)',
      type: 'single',
      typeLabel: 'Single sharing',
      occupancyLabel: 'Private room',
      tagline: 'Your own door, your own rules — complete privacy, fully serviced.',
      description: [
        'A fully private room for those who value their own space. Queen-size comfort, a full wardrobe, a work desk by the window and no one to share any of it with.',
        'Upgrade to the AC variant and come home to a perfectly cool room every evening.'
      ],
      price: 16000,
      priceAc: 18000,
      deposit: 16000,
      size: '140 sq ft',
      rating: 4.4,
      reviews: 74,
      image: 'images/rooms/single-room-1.jpg',
      gallery: [
        'images/rooms/single-room-1.jpg',
        'images/rooms/single-room-2.jpg',
        'images/rooms/single-room-3.jpg',
        'images/rooms/single-room-4.jpg'
      ],
      features: [
        { icon: 'king_bed', label: 'Queen-size bed' },
        { icon: 'ac_unit', label: 'AC option available' },
        { icon: 'desk', label: 'Dedicated work desk' },
        { icon: 'wifi', label: '500 Mbps Wi-Fi' },
        { icon: 'shower', label: 'Private bathroom' },
        { icon: 'cleaning_services', label: 'Daily housekeeping' }
      ],
      perks: ['Washing machine access', 'Gas stove on floor', 'Geyser & personal fridge', 'Priority maintenance'],
      availability: 'Available',
      popular: false
    }
  ];

  readonly amenities: Amenity[] = [
    { icon: 'wifi', name: 'Fibre Wi-Fi, 500 Mbps', description: 'High-speed internet in every room — built for calls, streaming and everything in between.', category: 'Comfort & rooms' },
    { icon: 'ac_unit', name: 'AC or non-AC — your call', description: 'Every room type comes in an AC variant. Units are serviced regularly and quiet by design.', category: 'Comfort & rooms' },
    { icon: 'shower', name: 'Instant geyser', description: 'Hot water on tap in every bathroom, round the clock.', category: 'Comfort & rooms' },
    { icon: 'local_laundry_service', name: 'Washing machine', description: 'Shared washing machines on every floor — do your own laundry on your own schedule.', category: 'Comfort & rooms' },
    { icon: 'door_sliding', name: 'Personal cupboard', description: 'A full-size lockable wardrobe for every resident, no sharing.', category: 'Comfort & rooms' },
    { icon: 'kitchen', name: 'Personal fridge', description: 'Your own refrigerator space — snacks and leftovers stay yours.', category: 'Comfort & rooms' },
    { icon: 'local_fire_department', name: 'Gas stove', description: 'A gas stove on every floor — cook a quick meal or chai whenever you like.', category: 'Comfort & rooms' },
    { icon: 'videocam', name: '24×7 CCTV', description: 'Cameras across every entrance and common area, monitored round the clock.', category: 'Safety & services' },
    { icon: 'support_agent', name: 'On-site caretaker', description: 'A dedicated caretaker on the property daily, for maintenance, deliveries or just a helping hand.', category: 'Safety & services' },
    { icon: 'cleaning_services', name: 'Daily cleaning', description: 'Common areas cleaned every day, rooms refreshed on a regular schedule.', category: 'Safety & services' }
  ];

  readonly testimonials: Testimonial[] = [
    {
      quote: 'I moved from Ahmedabad with two suitcases and a start date. Tridev Heights handled literally everything else — I was unpacked and having dinner with future friends by 8 PM.',
      name: 'Ananya Iyer',
      role: 'Moved from Ahmedabad · Works in Airoli',
      rating: 5
    },
    {
      quote: 'The Wi-Fi is genuinely faster than my office back in Delhi. Small things like the gas stove on our floor make working from home three days a week so much easier.',
      name: 'Rohan Deshmukh',
      role: 'Relocated from Delhi · Software Engineer',
      rating: 5
    },
    {
      quote: 'As a parent in Nagpur, the 24×7 CCTV and the caretaker on-site sold me. She sends me photos of her room — I finally stopped worrying.',
      name: 'Meera Kulkarni',
      role: 'Parent, Nagpur · Daughter lives here',
      rating: 5
    },
    {
      quote: 'Stayed in three PGs across Mumbai before this, after moving from Ahmedabad for work. The difference is that Tridev is run like a hotel but feels like a house share with your favourite people.',
      name: 'Arjun Nair',
      role: 'Moved from Ahmedabad · Chartered Accountant',
      rating: 5
    },
    {
      quote: 'Zero brokerage, one deposit, a proper agreement, and they returned my deposit in four days when I relocated back to Delhi. That honesty is rarer than it should be.',
      name: 'Sanya Malhotra',
      role: 'From Delhi · UX Designer, Remote',
      rating: 5
    },
    {
      quote: 'Nagpur to Navi Mumbai felt like a huge jump, but the community here made it easy — common area hangouts, festival nights, people who actually check in on you.',
      name: 'Kunal Bhattad',
      role: 'From Nagpur · Business Analyst',
      rating: 5
    }
  ];

  readonly faqs: Faq[] = [
    { q: 'Where are your PGs located?', a: 'We have two properties in Navi Mumbai: Rabale (Gothivali, 5 minutes from Rabale station) and Ghansoli (Jai Malhar Apartment, Sector 16, near Maratha Motors). Rent, deposit and room types are exactly the same at both — pick whichever is closer to your office or college.', category: 'General' },
    { q: 'What exactly is included in the monthly rent?', a: 'Your bed or room, Wi-Fi, geyser, washing machine access, gas stove, personal fridge and cupboard, daily cleaning, 24×7 CCTV and an on-site caretaker. Choose an AC room and AC is included in that rent too. No hidden "maintenance" line items.', category: 'General' },
    { q: 'Is there a lock-in period or notice period?', a: 'No lock-in. We ask for a 30-day notice before you move out, and your refundable deposit is returned within 7 working days of checkout.', category: 'Booking & payments' },
    { q: 'How do I book a bed?', a: 'Book a free visit at Rabale or Ghansoli (takes 30 minutes, chai included), pick your room, pay a token of ₹2,000 to reserve it, and complete the deposit before move-in. The token adjusts against your first month.', category: 'Booking & payments' },
    { q: 'Is Tridev Heights for men or women?', a: 'Both. We run separate, access-controlled wings for men and women on different floors.', category: 'General' },
    { q: 'Are there curfews or visitor restrictions?', a: 'No curfews — residents can come and go anytime. Visitors are welcome in common areas from 9 AM to 9 PM after a quick sign-in with the caretaker; overnight guests are not permitted.', category: 'Living here' },
    { q: 'How does the washing machine work?', a: 'Shared washing machines are available on every floor, included in your rent — just bring your own detergent and use them whenever suits you. Prefer not to do it yourself? Our paid wash & fold service handles it for you.', category: 'Services' },
    { q: 'Can I choose or change my flatmate?', a: 'Yes. We match by routine and profession first, and if you have a friend joining, we will pair you. You can request a room change any time; we honour it as soon as a bed opens up.', category: 'Living here' },
    { q: 'What documents do I need to move in?', a: 'A government photo ID (Aadhaar / passport), one passport photo, and an employment or college ID. That is the whole list — we prepare the licence agreement.', category: 'Booking & payments' },
    { q: 'How is maintenance handled?', a: 'Just tell the on-site caretaker. Electrical, plumbing and Wi-Fi issues are resolved within 24 hours — most within the same day.', category: 'Living here' },
    { q: 'Is parking available?', a: 'Car parking is available as a paid add-on at ₹1,500/month, subject to availability. Ask the caretaker about two-wheeler parking space.', category: 'Services' }
  ];

  readonly gallery: GalleryImage[] = [
    { src: 'images/rooms/triple-sharing-5.jpg', alt: 'Rabale — triple sharing room, three beds', category: 'Rabale', span: 'wide' },
    { src: 'images/ghansoli/building-front.jpg', alt: 'Ghansoli — Jai Malhar Apartment, front view', category: 'Ghansoli', span: 'tall' },
    { src: 'images/rooms/double-sharing-5.jpg', alt: 'Rabale — double sharing room', category: 'Rabale' },
    { src: 'images/ghansoli/triple-room-1.jpg', alt: 'Ghansoli — triple sharing room', category: 'Ghansoli' },
    { src: 'images/rooms/double-sharing-7.jpg', alt: 'Rabale — double sharing room, window side', category: 'Rabale', span: 'tall' },
    { src: 'images/ghansoli/double-room-1.jpg', alt: 'Ghansoli — double sharing room', category: 'Ghansoli' },
    { src: 'images/rooms/double-sharing-8.jpg', alt: 'Rabale — double sharing room, window and plants', category: 'Rabale' },
    { src: 'images/ghansoli/double-room-2.jpg', alt: 'Ghansoli — double sharing room, window side', category: 'Ghansoli' },
    { src: 'images/rooms/single-room-1.jpg', alt: 'Rabale — private single room', category: 'Rabale' },
    { src: 'images/ghansoli/triple-room-2.jpg', alt: 'Ghansoli — spacious triple sharing room', category: 'Ghansoli', span: 'wide' },
    { src: 'images/rooms/single-room-2.jpg', alt: 'Rabale — single room, bed detail', category: 'Rabale' },
    { src: 'images/ghansoli/entrance.jpg', alt: 'Ghansoli — B-Wing entrance', category: 'Ghansoli', span: 'tall' },
    { src: 'images/rooms/single-room-3.jpg', alt: 'Rabale — single room, wardrobe detail', category: 'Rabale' },
    { src: 'images/ghansoli/parking.jpg', alt: 'Ghansoli — covered two-wheeler parking', category: 'Ghansoli' },
    { src: 'images/rooms/single-room-4.jpg', alt: 'Rabale — single room, headboard detail', category: 'Rabale' },
    { src: 'images/ghansoli/building-side.jpg', alt: 'Ghansoli — building and car parking', category: 'Ghansoli' }
  ];

  readonly stats: Stat[] = [
    { value: 300, suffix: '+', label: 'Residents hosted' },
    { value: 120, suffix: '+', label: 'Premium beds' },
    { value: 4.4, decimals: 1, suffix: ' ★', label: 'Average resident rating' },
    { value: 24, suffix: '×7', label: 'Security & support' }
  ];


  readonly whyUs: WhyUsPoint[] = [
    { icon: 'handshake', title: 'Zero brokerage, one deposit', text: 'A transparent licence agreement, a single refundable deposit, and rent that already includes everything. No agents, no surprises.' },
    { icon: 'home_work', title: 'Fully managed, hotel-grade', text: 'Housekeeping, washing machines, AC servicing, maintenance — run by an on-site team with a 24-hour ticket resolution promise.' },
    { icon: 'diversity_3', title: 'A community, not a corridor', text: 'Festival celebrations, birthday surprises and a WhatsApp group that actually stays active. 300+ residents who know each other\u2019s names.' },
    { icon: 'location_on', title: 'Two addresses, one standard', text: 'Rabale and Ghansoli — both minutes from the station, with Mindspace Airoli and Reliance Corporate Park close by. Same rent, same care.' }
  ];

  getLocation(id: string | null | undefined): PgLocation | undefined {
    return this.locations.find((l) => l.id === id);
  }

  isLocationId(id: string | null | undefined): id is LocationId {
    return this.locations.some((l) => l.id === id);
  }

  getRoomBySlug(slug: string): Room | undefined {
    return this.rooms.find((r) => r.slug === slug);
  }

  getRelatedRooms(slug: string): Room[] {
    return this.rooms.filter((r) => r.slug !== slug).slice(0, 3);
  }

  getFaqsByCategory(category: Faq['category']): Faq[] {
    return this.faqs.filter((f) => f.category === category);
  }
}
