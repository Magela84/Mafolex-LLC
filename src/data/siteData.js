// Central brand + content data for Mafolex LLC

export const BRAND = {
  name: "Mafolex LLC",
  tagline: "Premium Artificial Turf — Installed by Local Experts",
  phones: ["770-560-1362", "470-812-0497"],
  email: "support@mafolex.com",
  experts: "Nick & Racheal",
  googleReviewUrl: "https://www.google.com/search?q=Mafolex+LLC+reviews",
  social: {
    facebook: "https://www.facebook.com/folex.flow",
    instagram: "https://instagram.com",
    google: "https://www.google.com/search?q=Mafolex+LLC",
  },
  serviceAreas: [
    "Atlanta", "McDonough", "Stockbridge", "Henry County", "Fayetteville",
    "Jonesboro", "Locust Grove", "Griffin", "Hampton", "Conyers",
  ],
};

// Helper to turn a phone string into a tel: href
export const telHref = (p) => `tel:+1${p.replace(/[^0-9]/g, "")}`;

// ── Lead delivery ───────────────────────────────────────────────
// Paste your Web3Forms access key below to receive every estimate request
// by email at support@mafolex.com. Leads stay in the dashboard either way.
// Get one free (1 min, no login): https://web3forms.com → enter support@mafolex.com
// → they email you an access key (looks like: "a1b2c3d4-1234-5678-90ab-cdef12345678")
export const WEB3FORMS_ACCESS_KEY = "2a998bf2-3409-4f21-8666-7baf4da506fc";

export const WHY_CHOOSE = [
  {
    icon: "Droplets",
    title: "Water Savings",
    text: "Stop watering forever. Save thousands of gallons — and hundreds of dollars — every single year.",
  },
  {
    icon: "PawPrint",
    title: "Pet-Safe",
    text: "Non-toxic, lead-free turf with antimicrobial infill. Your dogs and kids will love it.",
  },
  {
    icon: "Sparkles",
    title: "Low Maintenance",
    text: "No mowing, no fertilizing, no muddy paw prints. Reclaim your weekends for good.",
  },
  {
    icon: "Leaf",
    title: "Realistic Look",
    text: "Multi-tone blades and natural thatch make our turf indistinguishable from real grass.",
  },
  {
    icon: "Zap",
    title: "Fast Install",
    text: "Most yards are transformed in 1–3 days by our expert crew, led personally by Nick or Racheal.",
  },
  {
    icon: "ShieldCheck",
    title: "Warranty Backed",
    text: "Every install is covered by our industry-leading 15-year warranty and satisfaction guarantee.",
  },
];

export const SERVICES = [
  {
    slug: "residential",
    title: "Residential Turf",
    short: "Front yards, backyards, and play areas your whole family will love — all year, zero upkeep.",
    image: "/images/gallery/old-07.jpg",
    imageFallback: "/images/mafolex-1.jpg",
    benefits: [
      "Lush, green lawn 365 days a year",
      "Perfect for kids and pets",
      "No mud, no mowing, no allergies",
      "Boosts curb appeal & home value",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Turf",
    short: "Durable, professional landscaping for offices, retail, HOAs, and high-traffic spaces.",
    image: "/images/gallery/old-37.jpg",
    imageFallback: "/images/mafolex-5.jpg",
    benefits: [
      "Handles heavy foot traffic with ease",
      "Pristine look with zero landscaping crew",
      "Lower long-term maintenance costs",
      "Custom logos & putting greens available",
    ],
  },
  {
    slug: "putting-greens",
    title: "Putting Greens",
    short: "Tour-quality backyard greens engineered for true roll and endless practice.",
    image: "/images/gallery/old-61.jpg",
    imageFallback: "/images/mafolex-4.jpg",
    benefits: [
      "Professional-grade putting surface",
      "Custom contours, cups & fringe",
      "Practice every day, rain or shine",
      "Adds a premium feature to any home",
    ],
  },
  {
    slug: "athletic-courts",
    title: "Athletic Courts & Sports Fields",
    short: "Safe, shock-absorbing turf for sports fields, gyms, batting cages, and play courts.",
    image: "/images/gallery/old-49.jpg",
    imageFallback: "/images/mafolex-3.jpg",
    benefits: [
      "Shock-pad options for player safety",
      "Consistent, all-weather playing surface",
      "Low maintenance, high durability",
      "Custom line marking & inlays",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Free Estimate",
    text: "Book a no-pressure visit with Nick or Racheal. We measure your space and listen to your goals.",
    icon: "ClipboardList",
  },
  {
    step: 2,
    title: "Design",
    text: "We help you choose the perfect turf line and create a custom plan tailored to your yard and budget.",
    icon: "PencilRuler",
  },
  {
    step: 3,
    title: "Installation",
    text: "Our expert crew handles everything — clean, fast, and precise. Most jobs done in 1–3 days.",
    icon: "Hammer",
  },
  {
    step: 4,
    title: "Enjoy & Relax",
    text: "Step onto your maintenance-free lawn. We follow up and stand behind every install for 15 years.",
    icon: "PartyPopper",
  },
];

export const FAQS = [
  {
    q: "Is artificial turf safe for pets and kids?",
    a: "Absolutely. Our turf is non-toxic, lead-free, and uses antimicrobial infill that drains quickly and stays clean. It's one of the most popular choices for families with dogs and young children.",
  },
  {
    q: "How long does installation take?",
    a: "Most residential yards are completed in 1–3 days depending on size and site prep. Nick or Racheal will give you an exact timeline during your free estimate.",
  },
  {
    q: "What does the warranty cover?",
    a: "Every Mafolex installation is backed by a 15-year manufacturer warranty against fading and defects, plus our own workmanship guarantee. We stand behind our work for the long haul.",
  },
  {
    q: "Does artificial turf get hot in the sun?",
    a: "Our premium CoolFlo turf lines are engineered to reflect heat and stay noticeably cooler than standard turf. For extra-sunny yards, we offer cooling infill options too.",
  },
  {
    q: "How much does artificial turf cost?",
    a: "Pricing depends on square footage, turf line, and site prep — but most projects range based on your space. The best way to get an accurate number is a free, no-obligation estimate. Just ask for Nick or Racheal!",
  },
  {
    q: "Do I need to maintain it at all?",
    a: "Almost nothing. An occasional rinse and a quick brush keeps it looking brand new. No mowing, watering, fertilizing, or weeding — ever.",
  },
  {
    q: "Will it drain well when it rains?",
    a: "Yes. Our turf uses a fully permeable backing that drains faster than natural soil, so there are no puddles and no mud — even after heavy Georgia storms.",
  },
  {
    q: "Is now a good time to install?",
    a: "Turf can be installed year-round, but install slots fill up fast during peak season. We recommend booking your free estimate early to lock in your spot.",
  },
];

export const PRODUCTS = [
  {
    name: "PRO III 65",
    image: "/images/products/pro-iii-65.jpg",
    description: "Our flagship landscape turf. Next-generation multi-tone blades with realistic brown thatch give a lush, natural look that stays soft and resilient for years.",
    badges: ["Landscape", "Pet-Safe", "CoolFlo"],
    specs: { "Pile Height": '1.75"', "Face Weight": "65 oz", Color: "Field/Olive + Thatch", Drainage: "Fully Permeable" },
  },
  {
    name: "PRO II 92",
    image: "/images/products/pro-ii-92.jpg",
    description: "Maximum density for a thick, plush, high-end lawn. Our most luxurious carpet underfoot — ideal for showcase front yards and premium backyards.",
    badges: ["Landscape", "Residential", "CoolFlo"],
    specs: { "Pile Height": '1.75"', "Face Weight": "92 oz", Color: "Lush Multi-Tone", Drainage: "Fully Permeable" },
  },
  {
    name: "PRO II 65",
    image: "/images/products/pro-ii-65.jpg",
    description: "A fuller, denser everyday lawn with excellent durability. A favorite for families, pets, and busy backyards that need to look great year-round.",
    badges: ["Residential", "Pet-Safe", "CoolFlo"],
    specs: { "Pile Height": '1.5"', "Face Weight": "65 oz", Color: "Field Green + Thatch", Drainage: "Fully Permeable" },
  },
  {
    name: "PRO II 55",
    image: "/images/products/pro-ii-55.jpg",
    description: "Soft, natural, and budget-smart. A beautiful all-purpose turf for front and back yards that want lush green without the upkeep.",
    badges: ["Residential", "Pet-Safe"],
    specs: { "Pile Height": '1.5"', "Face Weight": "55 oz", Color: "Natural Green", Drainage: "Fully Permeable" },
  },
  {
    name: "PRO SPORT 45",
    image: "/images/products/pro-sport-45.jpg",
    description: "Low-pile and built to take a beating. Engineered for sports courts, gyms, batting cages, putting fringe, and high-traffic play areas.",
    badges: ["Sports", "Commercial", "CoolFlo"],
    specs: { "Pile Height": '0.75"', "Face Weight": "45 oz", Color: "Field Green", Drainage: "Fully Permeable" },
  },
  {
    name: "PRO PUTT 42",
    image: "/images/products/pro-putt-42.jpg",
    description: "Tour-quality putting surface with a dense, true-roll face. Perfect for backyard greens, chipping areas, and serious daily practice.",
    badges: ["Putting Green", "CoolFlo"],
    specs: { "Pile Height": '0.6"', "Face Weight": "42 oz", Color: "Two-Tone Green", Drainage: "Fully Permeable" },
  },
];

export const TESTIMONIALS = [
  {
    text: "Nick and Racheal were absolutely amazing from start to finish. Our backyard went from a dusty mess to a lush, green paradise in just two days. The whole family loves it, especially the dogs!",
    name: "Sandra T.",
    city: "Atlanta, GA",
    type: "Residential – Pet Turf",
  },
  {
    text: "Mafolex LLC gave us the most professional experience we've had with any contractor. They showed up on time, cleaned up after themselves, and the turf looks incredible. 10/10 would recommend.",
    name: "James R.",
    city: "McDonough, GA",
    type: "Residential – Backyard",
  },
  {
    text: "We hired Mafolex for our commercial property and couldn't be happier. Nick walked us through every product option and helped us pick the perfect turf for heavy foot traffic. Looks beautiful.",
    name: "Carla M.",
    city: "Stockbridge, GA",
    type: "Commercial Property",
  },
  {
    text: "I was skeptical about artificial turf but Racheal was so knowledgeable and patient. After seeing the finished product, I wish I had done this years ago. Zero maintenance and looks real!",
    name: "David K.",
    city: "Henry County, GA",
    type: "Residential – Front Yard",
  },
  {
    text: "The putting green Nick installed for us is better than I ever imagined. My kids practice every day and I haven't mowed a single blade of grass since. Best investment for our home.",
    name: "Marcus L.",
    city: "Fayetteville, GA",
    type: "Putting Green",
  },
  {
    text: "Fast, clean, and professional. The crew from Mafolex was respectful of our property and got the job done ahead of schedule. The turf looks so real our neighbors keep complimenting us.",
    name: "Tanya W.",
    city: "Jonesboro, GA",
    type: "Residential",
  },
  {
    text: "Support was fantastic even after the install. I emailed support@mafolex.com with a question and Racheal responded within the hour. That kind of customer service is rare.",
    name: "Brian O.",
    city: "Locust Grove, GA",
    type: "Residential – Backyard",
  },
  {
    text: "We've used several landscaping companies over the years. Mafolex LLC is on a different level. The quality, the professionalism, and the price were all perfect. Nick personally oversaw our installation.",
    name: "Lisa N.",
    city: "Griffin, GA",
    type: "Commercial",
  },
];

// Gallery categories used by the filter bar.
export const GALLERY_CATEGORIES = ["All", "Residential", "Commercial", "Putting Greens", "Play & Pet Areas"];

// Real Mafolex project photos transferred from the original mafolex.com gallery.
// Files live in /public/images/gallery/. Edit `category`/`title` freely.
export const GALLERY = [
  // — Residential —
  { id: 1, category: "Residential", title: "Lush Backyard Lawn", img: "/images/gallery/old-02.jpg" },
  { id: 2, category: "Residential", title: "Front Yard Curb Appeal", img: "/images/gallery/old-04.jpg" },
  { id: 3, category: "Residential", title: "Backyard Retreat", img: "/images/gallery/old-05.jpg" },
  { id: 4, category: "Residential", title: "Manicured Front Lawn", img: "/images/gallery/old-07.jpg" },
  { id: 5, category: "Residential", title: "Spacious Backyard Turf", img: "/images/gallery/old-13.jpg" },
  { id: 6, category: "Residential", title: "Poolside Paradise", img: "/images/gallery/old-14.jpg" },
  { id: 7, category: "Residential", title: "Pool Deck Greenery", img: "/images/gallery/old-16.jpg" },
  { id: 8, category: "Residential", title: "Family Backyard", img: "/images/gallery/old-18.jpg" },
  { id: 9, category: "Residential", title: "Turf & Outdoor Fireplace", img: "/images/gallery/old-20.jpg" },
  { id: 10, category: "Residential", title: "Stepping-Stone Pathway", img: "/images/gallery/old-22.jpg" },
  { id: 11, category: "Residential", title: "Shaded Backyard Lawn", img: "/images/gallery/old-26.jpg" },
  { id: 12, category: "Residential", title: "Low-Maintenance Side Yard", img: "/images/gallery/old-30.jpg" },
  { id: 13, category: "Residential", title: "Garden Path & Lawn", img: "/images/gallery/old-35.jpg" },
  { id: 14, category: "Residential", title: "Natural Stone & Turf", img: "/images/gallery/old-42.jpg" },
  { id: 15, category: "Residential", title: "Sloped Hillside Lawn", img: "/images/gallery/old-45.jpg" },
  { id: 16, category: "Residential", title: "Backyard Stone Walkway", img: "/images/gallery/old-47.jpg" },
  { id: 17, category: "Residential", title: "Tidy Side Yard", img: "/images/gallery/old-60.jpg" },
  { id: 18, category: "Residential", title: "Grand Front Lawn", img: "/images/gallery/old-66.jpg" },
  { id: 19, category: "Residential", title: "Poolside Lounge Lawn", img: "/images/gallery/old-70.jpg" },
  { id: 20, category: "Residential", title: "Garden Backyard", img: "/images/gallery/old-71.jpg" },
  { id: 21, category: "Residential", title: "Pool Landscape Lawn", img: "/images/gallery/old-73.jpg" },
  // — Putting Greens —
  { id: 22, category: "Putting Greens", title: "Backyard Putting Green", img: "/images/gallery/old-28.jpg" },
  { id: 23, category: "Putting Greens", title: "Curved Practice Green", img: "/images/gallery/old-29.jpg" },
  { id: 24, category: "Putting Greens", title: "Multi-Hole Putting Green", img: "/images/gallery/old-44.jpg" },
  { id: 25, category: "Putting Greens", title: "Fenced Putting Green", img: "/images/gallery/old-56.jpg" },
  { id: 26, category: "Putting Greens", title: "Putting Green & Patio", img: "/images/gallery/old-61.jpg" },
  { id: 27, category: "Putting Greens", title: "Garden Putting Green", img: "/images/gallery/old-63.jpg" },
  // — Commercial —
  { id: 28, category: "Commercial", title: "Commercial Property Turf", img: "/images/gallery/old-32.jpg" },
  { id: 29, category: "Commercial", title: "Modern Building Landscape", img: "/images/gallery/old-37.jpg" },
  { id: 30, category: "Commercial", title: "Covered Patio Turf", img: "/images/gallery/old-48.jpg" },
  { id: 31, category: "Commercial", title: "Custom Color Turf", img: "/images/gallery/old-58.jpg" },
  // — Play & Pet Areas —
  { id: 32, category: "Play & Pet Areas", title: "Kids' Play Area", img: "/images/gallery/old-12.jpg" },
  { id: 33, category: "Play & Pet Areas", title: "Playground Turf", img: "/images/gallery/old-41.jpg" },
  { id: 34, category: "Play & Pet Areas", title: "Shaded Play Zone", img: "/images/gallery/old-49.jpg" },
  { id: 35, category: "Play & Pet Areas", title: "Backyard Playset Lawn", img: "/images/gallery/old-50.jpg" },
  { id: 36, category: "Play & Pet Areas", title: "Play Area Install", img: "/images/gallery/old-57.jpg" },
  { id: 37, category: "Play & Pet Areas", title: "Covered Play Space", img: "/images/gallery/old-68.jpg" },
];

export const STATS = [
  { value: "Hundreds", label: "of Yards Transformed" },
  { value: "Seasoned", label: "Local Turf Experts" },
  { value: "5-Star", label: "Rated Service" },
  { value: "Metro ATL", label: "Proudly Served" },
];

export const CORE_VALUES = [
  { icon: "Heart", title: "Integrity", text: "Honest pricing and straight answers — always. No pressure, no surprises." },
  { icon: "Gem", title: "Quality", text: "Premium turf and meticulous installation that lasts for decades." },
  { icon: "Rocket", title: "Speed", text: "Efficient, on-time crews that respect your time and your property." },
  { icon: "ShieldCheck", title: "Warranty", text: "A 15-year warranty and a satisfaction guarantee you can count on." },
];
