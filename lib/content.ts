import type { SiteContent } from "./types";

export const content: SiteContent = {
  business: {
    name: "Shangri-La Barr Al Jissah",
    tagline: "Where the Mountains Meet the Sea",
    description:
      "Sprawling over 124 acres of rugged coastline just 15 minutes from Muscat, Shangri-La Barr Al Jissah is a 500-metre beachfront resort offering two distinct wings of Arabian hospitality.",
    longDescription: [
      "Just 15 minutes from the heart of Muscat, the spectacular Shangri-La Barr Al Jissah sprawls over a rugged peninsula reaching out into the crystal blue waters of the Sea of Oman. Featuring a long, sandy beach and surrounded by mountains, this resort matches its spectacular natural environment with exquisite design and architecture inspired by Arabian palaces and local markets.",
      "Guests choose between two distinct wings: Al Waha, 'The Oasis,' a seaside paradise designed for families with expansive pools and a lazy river; and Al Bandar, 'The Town,' the resort's vibrant hub of dining, shopping, and entertainment with seven restaurants and bars.",
      "With 460 rooms and suites, 15 restaurants and bars, six swimming pools, a world-class spa, watersports, and a kids' club, the resort delivers an experience that is at once grand in scale and intimate in detail. Opened in 2005, it has been a landmark of Omani hospitality for two decades.",
    ],
    phone: "+968 2477 6262",
    email: "reservations.slmu@shangri-la.com",
    address: "Barr Al Jissah, PO Box 644, Muscat 100, Oman",
    region: "Muscat, Oman",
    coordinates: "23.5295° N, 58.6420° E",
    socialLinks: {
      instagram: "https://instagram.com/shangrilabarraljissahresort",
      facebook: "https://facebook.com/shangrilabarraljissahresort",
      twitter: "https://twitter.com/shangrilahotels",
      tripadvisor:
        "https://tripadvisor.com/Hotel_Review-g23814826-d302117-Reviews-Shangri_La_Barr_Al_Jissah_Muscat-Bandar_Jissah_Muscat_Governorate.html",
    },
  },

  theme: {
    primaryColor: "#2d5661",
    secondaryColor: "#c9a96e",
    accentColor: "#d4a017",
  },

  navLinks: [
    {
      label: "Rooms",
      href: "/services",
      children: [
        { label: "Deluxe Room", href: "/services#deluxe-room", sub: "Al Bandar" },
        { label: "Premier Room", href: "/services#premier-room", sub: "Al Bandar" },
        { label: "Superior Room", href: "/services#superior-room", sub: "Al Waha" },
        { label: "One Bedroom Suite", href: "/services#one-bedroom-suite", sub: "Al Bandar" },
      ],
    },
    { label: "Offers", href: "/offers" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    slides: [
      {
        image: "/images/hero-3.jpg",
        label: "Barr Al Jissah, Muscat",
        headline: "Where the Mountains Meet the Sea",
        sub: "Shangri-La Barr Al Jissah \u2014 Muscat, Oman",
      },
      {
        image: "/images/hero-2.jpg",
        label: "Al Waha \u2014 The Oasis",
        headline: "A Family Paradise by the Sea",
        sub: "Pools, lazy river, and 500 metres of sandy beach",
      },
      {
        image: "/images/hero-1.jpg",
        label: "Al Bandar \u2014 The Town",
        headline: "The Heart of the Resort",
        sub: "Seven restaurants, boutiques, and oceanfront terraces",
      },
    ],
    ctaPrimary: { label: "Explore Rooms", href: "/services" },
    ctaSecondary: { label: "View Offers", href: "/offers" },
  },

  services: {
    sectionLabel: "Accommodation",
    sectionTitle: "Rooms & Suites",
    sectionDescription:
      "460 rooms and suites across two distinct wings, each with a balcony or terrace overlooking gardens, pools, or the Sea of Oman.",
    items: [
      {
        name: "Deluxe Room",
        description:
          "Generous space with modern, Arabian-inspired d\u00e9cor that reflects the spirit of Oman. Plush bedding and a large balcony or terrace embrace scenic views of the gardens, pools, and Gulf of Oman.",
        image: "/images/room-deluxe.jpg",
        features: [
          "King or twin beds",
          "Balcony or terrace",
          "Garden, pool, or sea views",
          "Marble bathroom with rain shower",
          "Complimentary Wi-Fi",
          "24-hour room service",
        ],
        meta: { size: "38 m\u00B2", occupancy: "2 adults", wing: "Al Bandar" },
      },
      {
        name: "Premier Room",
        description:
          "The largest non-suite room at the resort, offering an expansive living area with a sitting nook and garden or pool views. Ideal for guests who want extra room to unwind.",
        image: "/images/room-premier.jpg",
        features: [
          "King bed",
          "Extended living area",
          "Garden or pool views",
          "Soaking tub and walk-in shower",
          "Nespresso machine",
          "Evening turndown service",
        ],
        badge: "Spacious",
        meta: { size: "45 m\u00B2", occupancy: "2 adults", wing: "Al Bandar" },
      },
      {
        name: "Superior Room",
        description:
          "The ideal family getaway set in Al Waha's lush gardens. Each room features a balcony or patio furnished with a table and chairs, facing the pool or the turquoise sea.",
        image: "/images/room-family.jpg",
        features: [
          "King or twin beds",
          "Balcony or patio",
          "Pool or sea views",
          "Direct access to lazy river",
          "Kids' club access",
          "Family-friendly amenities",
        ],
        meta: { size: "32 m\u00B2", occupancy: "2 adults + 2 children", wing: "Al Waha" },
      },
      {
        name: "One Bedroom Suite",
        description:
          "A luxury one-bedroom suite with a separate sitting room, dining area, and sweeping views across the Sea of Oman. Complimentary minibar replenished daily.",
        image: "/images/room-suite.jpg",
        features: [
          "Separate living room",
          "Dining area",
          "Panoramic sea views",
          "Complimentary minibar",
          "Butler service on request",
          "Premium bath amenities",
        ],
        badge: "Premium",
        meta: { size: "72 m\u00B2", occupancy: "2 adults + 1 child", wing: "Al Bandar" },
      },
    ],
  },

  offers: {
    sectionLabel: "Exclusive Offers",
    sectionTitle: "Crafted for the Discerning Traveller",
    items: [
      {
        title: "Extended Stay Retreat",
        description:
          "Book four nights or more and receive daily breakfast for two, a 60-minute couples spa treatment, and complimentary airport transfer.",
        image: "/images/spa.jpg",
        badge: "Accommodation",
        tag: "Save 25%",
        href: "/contact",
      },
      {
        title: "Family Adventure Package",
        description:
          "All-day kids' club access, a guided kayaking excursion, lazy river passes, and a family dinner at Al Tanoor \u2014 included with every family room booking.",
        image: "/images/pool.jpg",
        badge: "Family",
        tag: "All-Inclusive",
        href: "/contact",
      },
      {
        title: "Romance by the Gulf",
        description:
          "Private beachside dinner under the stars, sunset cruise along the coastline, and an indulgent spa ritual for two at Chi, The Spa.",
        image: "/images/beach.jpg",
        badge: "Romantic Escape",
        tag: "From OMR 280",
        href: "/contact",
      },
    ],
  },

  testimonials: {
    sectionLabel: "Guest Reviews",
    sectionTitle: "What Our Guests Say",
    items: [
      {
        quote:
          "The resort is absolutely stunning \u2014 pristine beaches, crystal-clear water, and the mountains right behind you. The staff went above and beyond to make our anniversary special.",
        author: "Rebecca T.",
        source: "TripAdvisor",
        rating: 5,
      },
      {
        quote:
          "We stayed at Al Waha with the kids and it was perfect. The lazy river alone kept them entertained for hours. Great food, especially Al Tanoor for an authentic Omani experience.",
        author: "Sanjay M.",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Impeccable service throughout. The location is breathtaking \u2014 500 metres of beach backed by dramatic cliffs. We tried four restaurants and loved every one.",
        author: "Claire & David",
        source: "Booking.com",
        rating: 5,
      },
      {
        quote:
          "One of the best resorts in the Gulf region. The spa was world-class and the rooms are beautifully appointed. Already planning our return trip.",
        author: "Fatima A.",
        source: "TripAdvisor",
        rating: 5,
      },
      {
        quote:
          "A hidden gem in Oman. Just 15 minutes from the city but feels like a completely different world. The snorkelling and kayaking were unforgettable highlights.",
        author: "Thomas L.",
        source: "Google",
        rating: 4,
      },
    ],
  },

  gallery: {
    categories: ["All", "Rooms", "Dining", "Exterior", "Activities"],
    images: [
      { src: "/images/hero-3.jpg", alt: "Clifftop dining overlooking the Sea of Oman", category: "Exterior" },
      { src: "/images/room-deluxe.jpg", alt: "Deluxe Room with Arabian-inspired decor", category: "Rooms" },
      { src: "/images/dining-altanoor.jpg", alt: "Al Tanoor restaurant \u2014 Middle Eastern cuisine", category: "Dining" },
      { src: "/images/watersports.jpg", alt: "Kayaking along the Barr Al Jissah coastline", category: "Activities" },
      { src: "/images/room-suite.jpg", alt: "One Bedroom Suite with sea views", category: "Rooms" },
      { src: "/images/dining-capricourt.jpg", alt: "Capri Court \u2014 Italian fine dining", category: "Dining" },
      { src: "/images/pool.jpg", alt: "Resort swimming pool at sunset", category: "Exterior" },
      { src: "/images/hero-2.jpg", alt: "Al Waha lazy river and family pools", category: "Activities" },
      { src: "/images/walkway.jpg", alt: "Al Husn guests walkway through the gardens", category: "Exterior" },
      { src: "/images/dining-chowmee.jpg", alt: "Chow Mee \u2014 Asian cuisine", category: "Dining" },
      { src: "/images/room-premier.jpg", alt: "Premier Room with extended living area", category: "Rooms" },
      { src: "/images/beach.jpg", alt: "Private beach along the 500-metre coastline", category: "Exterior" },
      { src: "/images/dining-baitalbahr.jpg", alt: "Bait al Bahr \u2014 seafood by the sea", category: "Dining" },
      { src: "/images/spa.jpg", alt: "Chi, The Spa treatment room", category: "Activities" },
      { src: "/images/room-family.jpg", alt: "Superior Family Room at Al Waha", category: "Rooms" },
      { src: "/images/lobby.jpg", alt: "Resort lobby with Arabian architecture", category: "Exterior" },
      { src: "/images/dining-sultanah.jpg", alt: "Sultanah \u2014 fine dining experience", category: "Dining" },
      { src: "/images/beach-chairs.jpg", alt: "Beach loungers on the private shore", category: "Exterior" },
    ],
  },

  about: {
    mission:
      "To create unforgettable experiences where the dramatic beauty of Oman\u2019s coastline meets the warmth of Arabian hospitality \u2014 a place where every guest discovers their own Shangri-La.",
    values: [
      {
        title: "Arabian Hospitality",
        description:
          "Genuine warmth rooted in Omani tradition. Every interaction reflects the generosity and grace of the local culture.",
      },
      {
        title: "Coastal Heritage",
        description:
          "Architecture and design inspired by old Muscat \u2014 ornate balconies, soaring arches, and a palette drawn from sea, sand, and stone.",
      },
      {
        title: "Family at Heart",
        description:
          "Al Waha was Oman's first dedicated family hotel. From the lazy river to the kids' club, we believe great holidays are shared.",
      },
      {
        title: "Stewardship",
        description:
          "Protecting the marine ecosystem and rugged coastline that make this location extraordinary \u2014 for guests today and generations ahead.",
      },
    ],
    timeline: [
      { year: "2005", event: "Shangri-La Barr Al Jissah opens along 500 metres of pristine coastline" },
      { year: "2008", event: "Al Husn wing debuts as an adults-only luxury retreat" },
      { year: "2012", event: "Chi, The Spa expanded with traditional Omani wellness treatments" },
      { year: "2018", event: "Major renovation refreshes all 460 rooms and public areas" },
      { year: "2023", event: "Ranked among the top 10 luxury resorts in the Middle East by Cond\u00e9 Nast Traveler" },
    ],
  },

  contact: {
    formFields: ["name", "email", "phone", "dates", "guests", "message"],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5!2d58.642!3d23.5295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMxJzQ2LjIiTiA1OMKwMzgnMzEuMiJF!5e0!3m2!1sen!2som!4v1",
  },

  cta: {
    headline: "Find Your Shangri-La",
    subheadline:
      "500 metres of coastline, 15 restaurants, and the warmth of Oman \u2014 waiting for you.",
    backgroundImage: "/images/walkway.jpg",
    ctaPrimary: { label: "Book Now", href: "/contact" },
    ctaSecondary: { label: "Explore Rooms", href: "/services" },
  },

  metadata: {
    title: "Shangri-La Barr Al Jissah | Luxury Beachfront Resort, Muscat, Oman",
    description:
      "A 124-acre beachfront resort in Muscat with 460 rooms, 15 restaurants, six pools, and 500 metres of private coastline. Discover Al Waha for families and Al Bandar for dining and leisure.",
    ogImage: "/images/hero-3.jpg",
  },
};
