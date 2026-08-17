/**
 * TIME & TONE - Luxury Men's Watches & Accessories Data Store
 */

const TIME_TONE_DATA = {
  brand: {
    name: "TIME & TONE",
    tagline: "Time Is An Accessory",
    subtext: "Curated watches, wallets, sunglasses & belts for the modern man",
    established: 2026,
    whatsappNumber: "15550192834", // formatted for WhatsApp direct ordering API
    currencySymbol: "$",
    freeShippingThreshold: 200
  },

  categories: [
    { id: "all", name: "All Products", icon: "fa-border-all" },
    { id: "watches", name: "Timepieces", icon: "fa-clock" },
    { id: "wallets", name: "Wallets & Leather", icon: "fa-wallet" },
    { id: "sunglasses", name: "Eyewear", icon: "fa-glasses" },
    { id: "belts", name: "Crafted Belts", icon: "fa-ring" },
    { id: "bracelets", name: "Accessories", icon: "fa-gem" }
  ],

  products: [
    {
      id: "tt-watch-01",
      name: "The Royal Chrono Obsidian",
      tagline: "Automatic Mechanical Chronograph in Brushed 316L Black Steel",
      category: "watches",
      price: 495,
      originalPrice: 620,
      badge: "Best Seller",
      isFeatured: true,
      rating: 4.9,
      reviewCount: 128,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Engineered for uncompromising presence. The Royal Chrono Obsidian pairs a self-winding Japanese automatic movement with a scratch-resistant anti-reflective sapphire crystal lens and brushed surgical-grade 316L black PVD steel case.",
      specs: {
        movement: "Miyota 9100 Automatic Mechanical",
        caseDiameter: "42 mm",
        caseThickness: "11.5 mm",
        glass: "Anti-Reflective Sapphire Crystal",
        waterResistance: "10 ATM / 100 Meters",
        strapWidth: "22 mm Italian Full-Grain Leather"
      },
      variants: {
        colors: [
          { name: "Obsidian Black", hex: "#1A1A1A", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85" },
          { name: "Royal Gold Accent", hex: "#D4AF37", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85" },
          { name: "Silver Steel", hex: "#C0C0C0", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["40mm", "42mm"]
      }
    },
    {
      id: "tt-watch-02",
      name: "The Sovereign Gold Tourbillon",
      tagline: "18K Gold Plated Bezel with Sunburst Dial",
      category: "watches",
      price: 680,
      originalPrice: 850,
      badge: "Limited Edition",
      isFeatured: true,
      rating: 5.0,
      reviewCount: 94,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Exuding regal sophistication. Featuring an 18K brushed gold case, exposed skeleton tourbillon heart, and sapphire exhibition caseback revealing intricate precision gears.",
      specs: {
        movement: "Swiss Precision Self-Winding Skeleton",
        caseDiameter: "41 mm",
        caseThickness: "10.8 mm",
        glass: "Double-Domed Sapphire Crystal",
        waterResistance: "5 ATM / 50 Meters",
        strapWidth: "20 mm Alligator Embossed Calfskin"
      },
      variants: {
        colors: [
          { name: "Champagne Gold", hex: "#D4AF37", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85" },
          { name: "Midnight Navy", hex: "#0F2027", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["41mm"]
      }
    },
    {
      id: "tt-watch-03",
      name: "The Monaco Vintage Minimalist",
      tagline: "Ultra-Thin Dress Watch with Genuine Cognac Leather",
      category: "watches",
      price: 340,
      originalPrice: 420,
      badge: "Trending",
      isFeatured: false,
      rating: 4.8,
      reviewCount: 76,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "A testament to clean design. Slim 7mm profile designed to slip effortlessly under french cuffs, paired with vegetable-tanned Tuscan cognac leather.",
      specs: {
        movement: "Swiss Ronda Quartz Caliber 715",
        caseDiameter: "39 mm",
        caseThickness: "7.0 mm",
        glass: "Hardened Mineral Sapphire Coating",
        waterResistance: "3 ATM / 30 Meters",
        strapWidth: "20 mm Hand-stitched Tuscan Leather"
      },
      variants: {
        colors: [
          { name: "Cognac & Silver", hex: "#8B4513", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85" },
          { name: "Black & Gold", hex: "#1A1A1A", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["39mm"]
      }
    },
    {
      id: "tt-wallet-01",
      name: "The Executive Bifold & Money Clip",
      tagline: "Tuscan Full-Grain Cowhide with RFID Blocking Matrix",
      category: "wallets",
      price: 125,
      originalPrice: 160,
      badge: "Popular",
      isFeatured: true,
      rating: 4.9,
      reviewCount: 210,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Crafted from hand-selected full grain Italian leather that develops a rich, personalized patina over time. Embedded military-grade RFID shield protects your cards.",
      specs: {
        material: "100% Full-Grain Tuscan Leather",
        capacity: "10 Cards + Cash Clip",
        security: "RFID Blocking 13.56 MHz",
        dimensions: "11 cm x 8 cm x 1.2 cm"
      },
      variants: {
        colors: [
          { name: "Espresso Brown", hex: "#4A2E19", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=85" },
          { name: "Stealth Black", hex: "#121212", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["Standard"]
      }
    },
    {
      id: "tt-sunglasses-01",
      name: "The Aviator Nocturne Polarized",
      tagline: "Titanium Frame with Category 3 Gold Polarized Lenses",
      category: "sunglasses",
      price: 185,
      originalPrice: 240,
      badge: "Summer Essential",
      isFeatured: true,
      rating: 4.8,
      reviewCount: 142,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Featherlight aircraft-grade Japanese titanium wireframe paired with anti-reflective 9-layer TAC polarized lenses providing 100% UV400 defense.",
      specs: {
        frame: "Ultralight Japanese Aerospace Titanium",
        lens: "9-Layer TAC Polarized Gold Mirror",
        uvProtection: "UV400 Category 3 Standard",
        weight: "22 grams"
      },
      variants: {
        colors: [
          { name: "Gold / Amber Mirror", hex: "#D4AF37", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85" },
          { name: "Matte Black / Gradient Gray", hex: "#1C1C1C", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["55mm Medium"]
      }
    },
    {
      id: "tt-belt-01",
      name: "The Milanese Gold-Buckle Belt",
      tagline: "Reversible Full-Grain Calfskin with Brushed Brass Buckle",
      category: "belts",
      price: 145,
      originalPrice: 180,
      badge: "Signature",
      isFeatured: false,
      rating: 4.9,
      reviewCount: 88,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Dual-sided reversible design allowing instant transformation between classic Onyx Black and Saddle Tan. Features a solid forged brushed brass mechanism.",
      specs: {
        material: "Vegetable Tanned Calfskin",
        width: "35 mm",
        hardware: "Solid Brass PVD Brushed Gold",
        mechanism: "Rotational Quick-Release Buckle"
      },
      variants: {
        colors: [
          { name: "Black / Saddle Tan (Reversible)", hex: "#2A1810", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["32", "34", "36", "38", "40"]
      }
    },
    {
      id: "tt-bracelet-01",
      name: "The Vulcan Onyx & Gold Bead Cuff",
      tagline: "Matte Black Lava Stone with 18K Solid Gold Accent Beads",
      category: "bracelets",
      price: 95,
      originalPrice: 120,
      badge: "New Arrival",
      isFeatured: true,
      rating: 4.9,
      reviewCount: 64,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1611591475179-42dd54384b4e?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1611591475179-42dd54384b4e?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Hand-strung porous obsidian volcanic beads highlighted by a custom laser-etched 18K gold signature bar bead. Waterproof silicone-core elastic.",
      specs: {
        stone: "8mm Natural Matte Onyx & Volcanic Lava",
        metal: "18K Gold Plated Stainless Steel Accent",
        cord: "Reinforced Stretch Polymer",
        fit: "Universal Ergonomic Stretch"
      },
      variants: {
        colors: [
          { name: "Gold & Onyx", hex: "#D4AF37", image: "https://images.unsplash.com/photo-1611591475179-42dd54384b4e?auto=format&fit=crop&w=1000&q=85" },
          { name: "Silver & Obsidian", hex: "#888888", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["Medium (19cm)", "Large (21cm)"]
      }
    },
    {
      id: "tt-sunglasses-02",
      name: "The Wayfarer Eclipse Frame",
      tagline: "Hand-Polished Black Acetate with Charcoal Lenses",
      category: "sunglasses",
      price: 160,
      originalPrice: 195,
      badge: "Classic",
      isFeatured: false,
      rating: 4.7,
      reviewCount: 53,
      inStock: true,
      images: [
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85"
      ],
      spinFrames: [
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85"
      ],
      description: "Thick profile Mazzucchelli Italian acetate frame paired with impact-resistant CR-39 sun lenses. Designed for masculine angular facial contours.",
      specs: {
        frame: "Mazzucchelli Bio-Acetate",
        lens: "CR-39 Polarized Smoked Gray",
        hinges: "5-Barrel Custom German Steel",
        weight: "34 grams"
      },
      variants: {
        colors: [
          { name: "Piano Black", hex: "#0A0A0A", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85" }
        ],
        sizes: ["53mm Standard"]
      }
    }
  ],

  craftsmanshipHighlights: [
    {
      icon: "fa-gem",
      title: "Sapphire Crystal Glass",
      description: "Domed scratch-proof crystal lens with 9 Mohs hardness rating and double AR coating."
    },
    {
      icon: "fa-cogs",
      title: "Precision Engineering",
      description: "Tested across 5 positions for optimal accuracy within -3/+5 seconds daily variance."
    },
    {
      icon: "fa-feather-alt",
      title: "Italian Full-Grain Leather",
      description: "Hand-cut vegetable tanned calfskin from historical tanneries in Florence."
    },
    {
      icon: "fa-shield-alt",
      title: "5-Year Global Warranty",
      description: "Comprehensive coverage backing every timepiece and hardware component."
    }
  ],

  reviews: [
    {
      id: "rev-01",
      author: "Marcus Vance",
      title: "Exceptional Weight and Presence",
      rating: 5,
      date: "August 2026",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      content: "The Royal Chrono Obsidian feels every bit as substantial as my Rolex Submariner. The gold accents shine brilliantly under low light. Shipping took only 2 days to NYC!"
    },
    {
      id: "rev-02",
      author: "Julian Thorne",
      title: "Masterpiece of Minimalist Design",
      rating: 5,
      date: "July 2026",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      content: "Ordered the Executive Bifold and Aviator Sunglasses together. The packaging alone felt like opening a bespoke luxury item. The WhatsApp checkout was seamless."
    },
    {
      id: "rev-03",
      author: "David Sterling",
      title: "Stunning Craftsmanship",
      rating: 5,
      date: "June 2026",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      content: "The 360 viewer on the site showed every angle accurately, but seeing it on my wrist in person blew me away. Worth every single cent."
    }
  ],

  instagramPosts: [
    {
      id: "ig-1",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      likes: "2.4k",
      comments: "148",
      caption: "Precision in every second. #TimeAndTone #LuxuryWatch"
    },
    {
      id: "ig-2",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      likes: "3.1k",
      comments: "192",
      caption: "Golden hour essentials. #Aviator #ModernGentleman"
    },
    {
      id: "ig-3",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
      likes: "1.8k",
      comments: "94",
      caption: "Full-grain Italian patina. #LeatherCraft #GentlemansStyle"
    },
    {
      id: "ig-4",
      image: "https://images.unsplash.com/photo-1611591475179-42dd54384b4e?auto=format&fit=crop&w=600&q=80",
      likes: "4.2k",
      comments: "310",
      caption: "Volcanic obsidian & 18K gold. #DailyDetails"
    }
  ],

  promoCodes: {
    "TIMETONE10": { discountPercent: 10, code: "TIMETONE10", title: "10% Welcome Discount" },
    "GOLD20": { discountPercent: 20, code: "GOLD20", title: "20% VIP Gold Discount" }
  }
};
