// ============================================================================
// WEAVORA — CENTRAL CONTENT FILE
// Edit text, products, materials and contact details here without touching
// any component code.
// ============================================================================

export const brand = {
  name: "Weavora",
  tagline: "Turning Waste Into Worth.",
  legalName: "Weavora",
  location: "Pune, Maharashtra, India",
  description:
    "Weavora transforms recycled waste paper, water hyacinth fibre and flower waste into biodegradable biofibre packaging for businesses.",
  metaTitle: "Weavora | Sustainable Biofibre Packaging",
  metaDescription:
    "Weavora transforms recycled paper, water hyacinth and flower waste into sustainable biofibre packaging for businesses.",
};

export const nav = [
  { label: "Our Story", href: "/our-story" },
  { label: "Materials", href: "/materials" },
  { label: "Products", href: "/products" },
  { label: "Impact", href: "/sustainability" },
  { label: "For Businesses", href: "/for-businesses" },
];

export const footerNav = [
  { label: "Products", href: "/products" },
  { label: "Our Story", href: "/our-story" },
  { label: "Materials", href: "/materials" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "For Businesses", href: "/for-businesses" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

// Contact / config — read from environment, fall back to editable placeholders.
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@weavora.example",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 00000 00000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  whatsappMessage:
    "Hi Weavora, I'm interested in your sustainable biofibre bags and would like to know more about bulk pricing.",
};

// ---------------------------------------------------------------------------
// Waste streams / material sources
// ---------------------------------------------------------------------------
export const wasteStreams = [
  {
    id: "paper",
    title: "Waste Paper",
    short: "The base fibre.",
    description:
      "Discarded and recycled paper is broken back down into pulp, providing the structural base fibre of every Weavora sheet.",
    image: "/images/materials/waste-paper.jpg",
  },
  {
    id: "hyacinth",
    title: "Water Hyacinth",
    short: "An invasive plant, reimagined.",
    description:
      "Water hyacinth spreads aggressively across lakes and waterways. We divert its fibre into our biofibre blend, turning a waterbody problem into a material advantage.",
    image: "/images/materials/water-hyacinth.jpg",
  },
  {
    id: "flower",
    title: "Flower & Temple Waste",
    short: "A second life for floral offerings.",
    description:
      "Flowers offered at temples and events are usually discarded within a day. We recover this floral waste and work it into the fibre, giving it texture and a second story.",
    image: "/images/materials/flower-waste.jpg",
  },
] as const;

export const binders = {
  title: "Natural Binders",
  description:
    "Cornstarch and glycerine — both plant-derived — bind the fibres together, holding the sheet's structure without synthetic adhesives.",
};

// ---------------------------------------------------------------------------
// Material journey — process steps
// ---------------------------------------------------------------------------
export const journeySteps = [
  { number: "01", title: "Collect", description: "Waste paper, water hyacinth and flower waste are sourced from local streams." },
  { number: "02", title: "Process", description: "Materials are cleaned, sorted and prepared for pulping." },
  { number: "03", title: "Fibre", description: "The waste streams are broken down and combined into a single biofibre pulp." },
  { number: "04", title: "Form", description: "The pulp is pressed and sheeted into the Weavora biofibre material." },
  { number: "05", title: "Finish", description: "Sheets are cut, creased and assembled into finished bags." },
  { number: "06", title: "Purpose", description: "Finished packaging reaches kirana stores, boutiques and businesses across Pune." },
] as const;

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------
export type Product = {
  id: string;
  category: "Everyday" | "Premium" | "Custom";
  name: string;
  description: string;
  material: string;
  applications: string[];
  customisation: string;
  moq: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "everyday-carrier",
    category: "Everyday",
    name: "Weavora Everyday Carrier",
    description:
      "Our original biofibre carry bag — sturdy, natural-textured, and built for daily use across grocery and retail counters.",
    material: "Recycled paper, water hyacinth fibre, natural binders",
    applications: ["Kirana stores", "Grocery stores", "Pharmacies", "Bakeries"],
    customisation: "Logo stamping available on request",
    moq: "Ask us for current bulk order minimums",
    image: "/images/products/everyday-carrier.jpg",
  },
  {
    id: "premium-boutique",
    category: "Premium",
    name: "Weavora Boutique Bag",
    description:
      "A refined finish with flower-waste texture running through the fibre — designed for boutiques, gifting counters and premium retail.",
    material: "Recycled paper, flower waste fibre, natural binders",
    applications: ["Boutiques", "Gift shops", "Sweet shops"],
    customisation: "Available in select finishes; branding on request",
    moq: "Ask us for current bulk order minimums",
    image: "/images/products/premium-boutique.jpg",
  },
  {
    id: "custom-corporate",
    category: "Custom",
    name: "Weavora Custom Packaging",
    description:
      "Branded biofibre packaging built around your business — from corporate gifting to event kits, shaped around your requirement.",
    material: "Recycled paper, water hyacinth and flower waste fibre blend",
    applications: ["Corporate gifting", "Events", "Premium retail"],
    customisation: "Fully customisable branding and finish",
    moq: "Discussed per project",
    image: "/images/products/custom-corporate.jpg",
  },
];

// ---------------------------------------------------------------------------
// Impact — qualitative statements only. No invented statistics.
// ---------------------------------------------------------------------------
export const impactStatements = [
  { title: "Waste Paper", description: "Waste paper that would otherwise be discarded is reused as base fibre." },
  { title: "Water Hyacinth", description: "An invasive aquatic plant is given a productive second life instead of being cleared as waste." },
  { title: "Flower Waste", description: "Floral offerings that are typically discarded within a day are diverted into a useful material." },
  { title: "Businesses", description: "Retailers and businesses gain a biodegradable alternative to plastic and conventional paper packaging." },
];

export const businessProjections = {
  label: "Business Plan Projections",
  note: "The figures below are business-plan projections, not achieved results.",
  items: [
    { year: "Year 1", value: "4.8 lakh bags", tag: "Projected" },
    { year: "Year 2", value: "12 lakh bags", tag: "Projected" },
    { year: "Year 3", value: "25 lakh bags", tag: "Projected" },
  ],
};

// ---------------------------------------------------------------------------
// How bulk ordering works
// ---------------------------------------------------------------------------
export const howItWorks = [
  { step: "1", title: "Tell us your requirement", description: "Share your business type, quantity and preferred bag style." },
  { step: "2", title: "Discuss size & quantity", description: "We'll walk through available formats and bulk pricing together." },
  { step: "3", title: "Receive a quotation", description: "A clear, no-obligation quote based on your requirement." },
  { step: "4", title: "Approve a sample", description: "See and feel the material before committing to a full order." },
  { step: "5", title: "Production", description: "Your order is produced once the sample is approved." },
  { step: "6", title: "Delivery", description: "Finished packaging is delivered to your business." },
] as const;

export const businessReasons = [
  "Biodegradable biofibre material",
  "Competitive bulk pricing",
  "Reliable bulk supply",
  "Multiple bag formats",
  "Customisation potential",
  "A local waste-to-value story worth sharing with your customers",
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const faqs = [
  {
    question: "What is Weavora made from?",
    answer:
      "Weavora biofibre packaging is made from a blend of recycled waste paper, water hyacinth fibre and flower/temple waste, held together with natural binders such as cornstarch and glycerine.",
  },
  {
    question: "Who can buy Weavora bags?",
    answer:
      "Weavora sells directly to businesses — kirana stores, grocery stores, boutiques, gift shops, sweet shops, pharmacies, bakeries and other retailers, currently across Pune, Maharashtra.",
  },
  {
    question: "Are the bags biodegradable?",
    answer:
      "Yes. Weavora's biofibre material is designed to be biodegradable, built from natural waste fibres and plant-derived binders.",
  },
  {
    question: "Can I order in bulk?",
    answer:
      "Yes — Weavora operates on a B2B, bulk-order model. Share your requirement through our quote form or WhatsApp and we'll get back to you with pricing and quantities.",
  },
  {
    question: "Can the bags be customised?",
    answer:
      "Logo stamping and branded finishes are available depending on the product line and order size. Let us know your requirement when requesting a quote.",
  },
  {
    question: "Where do you operate?",
    answer:
      "We currently operate out of Pune, Maharashtra, India, with plans to expand our reach over time.",
  },
  {
    question: "What products can be packaged in them?",
    answer:
      "Weavora bags are designed for general retail carrying — groceries, boutique purchases, gifting and more. Talk to us about your specific use case for tailored recommendations.",
  },
] as const;
