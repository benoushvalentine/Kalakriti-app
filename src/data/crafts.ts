export type CraftId =
  | "kashmiri-sozni"
  | "lucknowi-chikankari"
  | "kanjeevaram-silk"
  | "kutchi-mirror"
  | "madhubani"
  | "kantha-bengal"
  | "paithani-maharashtra"
  | "phulkari-punjab"
  | "pochampally-telangana"
  | "kasavu-kerala"
  | "muga-assam"
  | "bagru-rajasthan"
  | "sambalpuri-odisha"
  | "ilkal-karnataka"
  | "banarasi-brocade"
  | "kalamkari-andhra"
  | "chanderi-mp"
  | "bandhani-gujarat"
  | "ajrakh-gujarat"
  | "gond-mp"
  | "warli-maharashtra"
  | "toda-tamilnadu"
  | "kullu-himachal"
  | "moirang-manipur";

export type ItemCategory =
  | "Jewelry & Ornaments"
  | "Western & Denim"
  | "Indian Ethnic Wear"
  | "Bags & Footwear";

export const ITEM_CATEGORIES: ItemCategory[] = [
  "Jewelry & Ornaments",
  "Western & Denim",
  "Indian Ethnic Wear",
  "Bags & Footwear",
];

export type GarmentType =
  // Jewelry & Ornaments
  | "Earring (Single Piece)"
  | "Earrings (Pair / Jhumkas)"
  | "Nose Ring (Nath / Stud)"
  | "Finger Ring"
  | "Necklace / Choker"
  | "Anklets (Payal Pair)"
  | "Bangles / Bracelet"
  | "Maang Tikka / Hair Clip"
  // Western & Denim
  | "T-Shirt"
  | "Dress (Midi / Sundress)"
  | "Skirt (Flare / Midi)"
  | "Denim Skirt"
  | "Jeans"
  | "Pants / Trousers"
  | "Denim Jacket"
  | "Crop Top / Casual Top"
  // Indian Ethnic Wear
  | "Kurti"
  | "Kurta"
  | "Dupatta"
  | "Saree"
  | "Blouse"
  | "Shawl / Stole"
  | "Lehenga Skirt"
  | "Anarkali Gown"
  | "Salwar Suit Set"
  | "Palazzo / Dhoti Pants"
  | "Nehru Jacket"
  | "Ethnic Shirt"
  | "Sherwani / Bandhgala"
  // Bags & Footwear
  | "Potli Pouch / Clutch"
  | "Canvas Tote Bag"
  | "Handcrafted Jutti / Footwear";

export type MotifPlacement =
  | "Center Accent"
  | "Neckline"
  | "Border"
  | "Sleeves"
  | "Full Body";

export type RegionalLanguage =
  | "English"
  | "Hindi"
  | "Tamil"
  | "Kashmiri"
  | "Gujarati"
  | "Bengali"
  | "Marathi"
  | "Telugu"
  | "Kannada"
  | "Malayalam"
  | "Punjabi"
  | "Odia"
  | "Assamese"
  | "Maithili";

export type VoiceLanguage = "Tamil" | "Hindi" | "Kashmiri";

export type OrderProgressStep = 0 | 1 | 2;

export interface LanguageOption {
  code: RegionalLanguage;
  label: string;
  nativeLabel: string;
  speechLocale: string;
  regionHint: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "English", label: "English", nativeLabel: "English", speechLocale: "en-IN", regionHint: "Pan-India" },
  { code: "Hindi", label: "Hindi", nativeLabel: "हिन्दी", speechLocale: "hi-IN", regionHint: "UP, MP, Bihar, Rajasthan, HP" },
  { code: "Tamil", label: "Tamil", nativeLabel: "தமிழ்", speechLocale: "ta-IN", regionHint: "Tamil Nadu" },
  { code: "Kashmiri", label: "Kashmiri", nativeLabel: "कॉशुर / کٲشُر", speechLocale: "hi-IN", regionHint: "Jammu & Kashmir" },
  { code: "Gujarati", label: "Gujarati", nativeLabel: "ગુજરાતી", speechLocale: "gu-IN", regionHint: "Gujarat" },
  { code: "Bengali", label: "Bengali", nativeLabel: "বাংলা", speechLocale: "bn-IN", regionHint: "West Bengal" },
  { code: "Marathi", label: "Marathi", nativeLabel: "मराठी", speechLocale: "mr-IN", regionHint: "Maharashtra" },
  { code: "Telugu", label: "Telugu", nativeLabel: "తెలుగు", speechLocale: "te-IN", regionHint: "Telangana & Andhra Pradesh" },
  { code: "Kannada", label: "Kannada", nativeLabel: "ಕನ್ನಡ", speechLocale: "kn-IN", regionHint: "Karnataka" },
  { code: "Malayalam", label: "Malayalam", nativeLabel: "മലയാളം", speechLocale: "ml-IN", regionHint: "Kerala" },
  { code: "Punjabi", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", speechLocale: "pa-IN", regionHint: "Punjab" },
  { code: "Odia", label: "Odia", nativeLabel: "ଓଡ଼ିଆ", speechLocale: "or-IN", regionHint: "Odisha" },
  { code: "Assamese", label: "Assamese", nativeLabel: "অসমীয়া", speechLocale: "as-IN", regionHint: "Assam & Northeast" },
  { code: "Maithili", label: "Maithili", nativeLabel: "मैथिली", speechLocale: "hi-IN", regionHint: "Bihar (Mithila)" },
];

export const INDIAN_CITY_OPTIONS: string[] = [
  "Erode, Tamil Nadu",
  "Coimbatore, Tamil Nadu",
  "Chennai, Tamil Nadu",
  "Madurai, Tamil Nadu",
  "Bengaluru, Karnataka",
  "Mysuru, Karnataka",
  "Hyderabad, Telangana",
  "Visakhapatnam, Andhra Pradesh",
  "Kochi, Kerala",
  "Thiruvananthapuram, Kerala",
  "Mumbai, Maharashtra",
  "Pune, Maharashtra",
  "Nagpur, Maharashtra",
  "Ahmedabad, Gujarat",
  "Surat, Gujarat",
  "Bhuj, Gujarat",
  "Jaipur, Rajasthan",
  "Udaipur, Rajasthan",
  "New Delhi, Delhi",
  "Lucknow, Uttar Pradesh",
  "Varanasi, Uttar Pradesh",
  "Chandigarh, Punjab",
  "Amritsar, Punjab",
  "Srinagar, Jammu & Kashmir",
  "Shimla, Himachal Pradesh",
  "Bhopal, Madhya Pradesh",
  "Indore, Madhya Pradesh",
  "Patna, Bihar",
  "Kolkata, West Bengal",
  "Bhubaneswar, Odisha",
  "Guwahati, Assam",
  "Imphal, Manipur",
];

export const PRESET_STYLING_NOTES: string[] = [
  "Minimalist single motif / clean everyday finish",
  "Subtle traditional accent with antique gold detail",
  "Lightweight breathable finish for daily wear",
  "Vibrant festive detailing with hand-painted / mirror pops",
  "Matching trim along edges, pockets, or strap",
  "Intricate heirloom density for weddings & celebrations",
  "Natural eco-friendly dye & skin-safe finish only",
];

export const VOICE_PRESET_PHRASES: { role: "customer" | "artisan"; text: string }[] = [
  { role: "customer", text: "Hello! Can you hand-paint or embroider a small motif on this piece?" },
  { role: "customer", text: "I want to customize an earring and matching necklace with this regional art." },
  { role: "customer", text: "Please keep the design neat on my denim pockets and hem." },
  { role: "customer", text: "How many days will crafting and shipping take?" },
  { role: "artisan", text: "Namaste! I have received your custom design and started preparing the piece." },
  { role: "artisan", text: "Your custom artwork is halfway complete and looks crisp and vibrant." },
  { role: "artisan", text: "Your handcrafted piece is finished and ready for shipping tomorrow." },
  { role: "artisan", text: "Thank you for supporting rural artisans directly without middlemen." },
];

export interface CraftSampleProduct {
  title: string;
  garment: GarmentType;
  fabricHex: string;
  placement: MotifPlacement;
  price: number;
  note: string;
}

export interface ArtForm {
  id: CraftId;
  name: string;
  state: string;
  regionZone: "North" | "South" | "East" | "West" | "Northeast";
  cluster: string;
  shortDesc: string;
  daysLabel: string;
  minDays: number;
  maxDays: number;
  basePriceLabel: string;
  baseArtisanWage: number;
  baseMaterialCost: number;
  image?: string;
  swatchPalette: [string, string, string];
  swatchPatternStyle:
    | "sozni"
    | "chikan"
    | "zari"
    | "mirror"
    | "madhubani"
    | "kantha"
    | "ikat"
    | "phulkari"
    | "block"
    | "kasavu"
    | "bandhani"
    | "warli"
    | "toda"
    | "kullu";
  featured?: boolean;
  giStatus: string;
  primaryLanguage: RegionalLanguage;
  voiceLanguage: VoiceLanguage;
  recommendedFabrics: string[];
  culturalOrigin: string;
  stitchDetails: string[];
  motifSignature: string;
  masterArtisanName: string;
  artisanVillage: string;
  samples: CraftSampleProduct[];
}

export interface FabricSwatch {
  id: string;
  name: string;
  hex: string;
  accentTone: "light" | "dark";
  weaveNote: string;
}

export interface GarmentSpec {
  type: GarmentType;
  category: ItemCategory;
  fabricMeters: string;
  baseWage: number;
  baseMaterial: number;
  minDays: number;
  maxDays: number;
  silhouetteNote: string;
}

export interface PlacementSpec {
  placement: MotifPlacement;
  label: string;
  wageMultiplier: number;
  extraDays: number;
  detailNote: string;
}

export interface DesignBriefResult {
  demo?: boolean;
  stylingNote: string;
  threadPalette: string[];
  artisanSpec: string;
  regionalSummary: string;
}

export interface ChatMessage {
  id: string;
  orderId: string;
  senderRole: "customer" | "artisan";
  senderName: string;
  originalText: string;
  originalLanguage: RegionalLanguage;
  translations: Partial<Record<RegionalLanguage, string>>;
  createdAt: string;
}

export interface ArtisanOrder {
  preview?: { photoUrl: string | null; overlayScale: number; overlayOffsetX: number; overlayOffsetY: number; overlayOpacity: number };
  id: string;
  createdAt: string;
  isNewSessionOrder?: boolean;
  customerName: string;
  customerCity: string;
  customerLanguage: RegionalLanguage;
  artisanName: string;
  artisanVillage: string;
  artisanLanguage: RegionalLanguage;
  craftId: CraftId;
  garmentType: GarmentType;
  fabricColorName: string;
  fabricColorHex: string;
  placement: MotifPlacement;
  artisanWage: number;
  materialCost: number;
  totalPrice: number;
  estimatedDays: string;
  customNote?: string;
  defaultLanguage: VoiceLanguage;
  status: "incoming" | "active" | "declined";
  progressStep: OrderProgressStep;
  aiBrief?: DesignBriefResult | null;
}

export const HERO_ATELIER_IMAGE =
  "/src/assets/images/hero_kalakriti_atelier_1795866428728.jpg";

// 24 Pan-India Heritage Art Forms across 18 Indian States — Direct-from-Village Affordable Pricing (0% Middleman Fee)
export const ART_FORMS: ArtForm[] = [
  {
    id: "kashmiri-sozni",
    name: "Kashmiri Sozni Embroidery",
    state: "Jammu & Kashmir",
    regionZone: "North",
    cluster: "Srinagar & Budgam Artisans",
    shortDesc: "Fine needlework on Pashmina/wool",
    daysLabel: "10–16 days",
    minDays: 10,
    maxDays: 16,
    basePriceLabel: "₹1,150+",
    baseArtisanWage: 800,
    baseMaterialCost: 350,
    image: "/src/assets/images/craft_kashmiri_sozni_1795866429578.jpg",
    swatchPalette: ["#8B2635", "#D4AF37", "#8FA691"],
    swatchPatternStyle: "sozni",
    featured: true,
    giStatus: "GI Tagged Craft · Kashmir Valley",
    primaryLanguage: "Kashmiri",
    voiceLanguage: "Kashmiri",
    recommendedFabrics: ["Soft Merino Wool", "Kashmiri Cotton-Wool", "Pashmina Blend"],
    culturalOrigin:
      "Practiced in the Kashmir Valley since the 15th century, Sozni translates autumn chinar leaves and paisley blossoms into ultra-fine flat silk stitches with zero knots visible on the reverse.",
    stitchDetails: [
      "Worked with fine needles using silk threads (reisham) sitting flush with the weave.",
      "Hand-imprinted with carved walnut wood blocks dipped in washable charcoal paste.",
      "Direct village pricing removes 3 layers of showroom markups.",
    ],
    motifSignature: "Chinar Leaf, Badam Paisley & Delicate Floral Vines",
    masterArtisanName: "Ustad Farooq Ahmad Bhat",
    artisanVillage: "Kanihama, Budgam",
    samples: [
      { title: "Chinar Placket Kurta", garment: "Kurta", fabricHex: "#8B2635", placement: "Neckline", price: 1150, note: "Fine reisham silk yoke work" },
      { title: "Badam Paisley Stole", garment: "Shawl / Stole", fabricHex: "#EFE7D6", placement: "Border", price: 1100, note: "Heirloom border vines" },
      { title: "Zabarwan Nehru Jacket", garment: "Nehru Jacket", fabricHex: "#244D3D", placement: "Full Body", price: 1850, note: "Dense jaal needlework" },
    ],
  },
  {
    id: "lucknowi-chikankari",
    name: "Lucknowi Chikankari",
    state: "Uttar Pradesh",
    regionZone: "North",
    cluster: "Chowk & Malihabad Women's Guild",
    shortDesc: "Delicate white-on-white shadow work on muslin/cotton",
    daysLabel: "7–12 days",
    minDays: 7,
    maxDays: 12,
    basePriceLabel: "₹750+",
    baseArtisanWage: 520,
    baseMaterialCost: 230,
    image: "/src/assets/images/craft_lucknowi_chikankari_1795866430897.jpg",
    swatchPalette: ["#EFE7D6", "#9E8F7C", "#FFFFFF"],
    swatchPatternStyle: "chikan",
    featured: true,
    giStatus: "GI Tagged Craft · Awadh Heritage",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Mulmul Cotton", "Fine Muslin", "Chanderi Tissue"],
    culturalOrigin:
      "Flourishing in the courts of Awadh, Lucknowi Chikankari creates airy white-on-white shadow work and open-mesh Jaali trellises tailored for Indian summers.",
    stitchDetails: [
      "Combines Bakhiya (shadow work), Tepchi, and Phanda millet-seed knots.",
      "Jaali open-mesh trellises are formed without ever cutting the cloth.",
      "Soft river-washed finish for immediate everyday comfort.",
    ],
    motifSignature: "Shadow Floral Sprigs, Jaali Trellis & Paisley Bootis",
    masterArtisanName: "Shabana Begum & Collective",
    artisanVillage: "Kakori, Lucknow",
    samples: [
      { title: "Ivory Mulmul Jaali Kurta", garment: "Kurta", fabricHex: "#EFE7D6", placement: "Full Body", price: 950, note: "All-over Bakhiya & Phanda work" },
      { title: "Blush Shadow Anarkali", garment: "Anarkali Gown", fabricHex: "#C68478", placement: "Border", price: 1250, note: "Airy flared hem needlework" },
      { title: "Awadhi Summer Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#EFE7D6", placement: "Neckline", price: 700, note: "Subtle mandarin placket chikan" },
    ],
  },
  {
    id: "kanjeevaram-silk",
    name: "Kanjeevaram Silk Weaving",
    state: "Tamil Nadu",
    regionZone: "South",
    cluster: "Kanchipuram Handloom Weavers",
    shortDesc: "Heavy mulberry silk with pure gold zari temple borders",
    daysLabel: "12–18 days",
    minDays: 12,
    maxDays: 18,
    basePriceLabel: "₹2,200+",
    baseArtisanWage: 1450,
    baseMaterialCost: 750,
    image: "/src/assets/images/craft_kanjeevaram_silk_1795866431198.jpg",
    swatchPalette: ["#8B2635", "#D4AF37", "#F3DC8A"],
    swatchPatternStyle: "zari",
    featured: true,
    giStatus: "GI Tagged Craft · Kanchipuram",
    primaryLanguage: "Tamil",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Mulberry Silk", "Silk-Cotton Blend", "Tested Gold Zari"],
    culturalOrigin:
      "Rooted in the temple town of Kanchipuram for over 400 years, weavers draw sacred Pallava & Chola temple geometry into luminous Korvai silk borders.",
    stitchDetails: [
      "Three-shuttle Korvai interlocking binds contrast borders seamlessly on pit looms.",
      "Tested antique gold zari temple spires (gopuram) and peacock buttas.",
      "Direct loom pricing makes authentic Kanjeevaram accessible without retail markups.",
    ],
    motifSignature: "Temple Gopuram Spires, Mayil Peacocks & Annapakshi",
    masterArtisanName: "M. Arumugam Weaver Family",
    artisanVillage: "Pillaiyarpalayam, Kanchipuram",
    samples: [
      { title: "Korvai Temple Border Saree", garment: "Saree", fabricHex: "#8B2635", placement: "Border", price: 3250, note: "Classic zari gopuram weave" },
      { title: "Mayil Peacock Silk Blouse", garment: "Blouse", fabricHex: "#1A5B60", placement: "Sleeves", price: 1550, note: "Peacock butta elbow sleeves" },
      { title: "Festive Zari Lehenga Skirt", garment: "Lehenga Skirt", fabricHex: "#8B2635", placement: "Border", price: 2950, note: "Wide gold temple hem" },
    ],
  },
  {
    id: "kutchi-mirror",
    name: "Kutchi Mirror & Thread Work",
    state: "Gujarat",
    regionZone: "West",
    cluster: "Bhujodi & Hodka Craftswomen",
    shortDesc: "Vibrant geometric embroidery with hand-cut mirrors",
    daysLabel: "5–9 days",
    minDays: 5,
    maxDays: 9,
    basePriceLabel: "₹650+",
    baseArtisanWage: 450,
    baseMaterialCost: 200,
    image: "/src/assets/images/craft_kutchi_mirror_1795866432293.jpg",
    swatchPalette: ["#1F3454", "#D94A38", "#F2B63D"],
    swatchPatternStyle: "mirror",
    featured: true,
    giStatus: "GI Tagged Craft · Rann of Kutch",
    primaryLanguage: "Gujarati",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Kala Cotton", "Handspun Khadi", "Mashru Cotton"],
    culturalOrigin:
      "Created by Rabari and Ahir women of Kutch, hand-cut shisha mirrors and saturated desert stitches bring festive sparkle to breathable organic cotton.",
    stitchDetails: [
      "Hand-cut glass shisha mirrors anchored with tight buttonhole stitch rings.",
      "Geometric diamond and chevron lattices stitched freehand by eye.",
      "Built on rain-fed organic Kala cotton.",
    ],
    motifSignature: "Shisha Mirror Diamonds, Desert Chevron & Peacock Borders",
    masterArtisanName: "Laxmiben Rabari",
    artisanVillage: "Bhujodi, Kutch",
    samples: [
      { title: "Kutch Indigo Shisha Jacket", garment: "Nehru Jacket", fabricHex: "#1F3454", placement: "Full Body", price: 1050, note: "Hand-cut abhala mirrors" },
      { title: "Haldi Ochre Rabari Blouse", garment: "Blouse", fabricHex: "#C5892B", placement: "Neckline", price: 500, note: "Geometric mirror yoke" },
      { title: "Garba Mirror Lehenga Skirt", garment: "Lehenga Skirt", fabricHex: "#8B2635", placement: "Border", price: 950, note: "Vibrant four-row mirror border" },
    ],
  },
  {
    id: "madhubani",
    name: "Madhubani Hand-Painted Textiles",
    state: "Bihar",
    regionZone: "East",
    cluster: "Jitwarpur & Ranti Women Artists",
    shortDesc: "Natural-dye mythological and nature motifs painted on tussar silk/cotton",
    daysLabel: "6–9 days",
    minDays: 6,
    maxDays: 9,
    basePriceLabel: "₹850+",
    baseArtisanWage: 600,
    baseMaterialCost: 250,
    image: "/src/assets/images/craft_madhubani_textile_1795866432767.jpg",
    swatchPalette: ["#EFE7D6", "#8B2635", "#C5892B"],
    swatchPatternStyle: "madhubani",
    featured: true,
    giStatus: "GI Tagged Craft · Mithila Region",
    primaryLanguage: "Maithili",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Bhagalpuri Tussar", "Cotton-Silk", "Handloom Cotton"],
    culturalOrigin:
      "Originating as ceremonial Mithila courtyard murals, Madhubani textile art transforms freehand bamboo-nib storytelling into wearable folk art.",
    stitchDetails: [
      "Hand-drawn freehand with fine nib pens and cotton-wrapped bamboo twigs.",
      "Signature Kachni hatching and Bharni mineral fills inside double-line borders.",
      "Natural pigments from turmeric, indigo, and iron-rich terracotta.",
    ],
    motifSignature: "Sacred Lotus, Mithila Peacocks, Sun & Double-Line Borders",
    masterArtisanName: "Sunita Devi",
    artisanVillage: "Jitwarpur, Madhubani",
    samples: [
      { title: "Mithila Lotus Cotton Saree", garment: "Saree", fabricHex: "#EFE7D6", placement: "Border", price: 1300, note: "Freehand peacock pallu" },
      { title: "Kachni Painted Dupatta", garment: "Dupatta", fabricHex: "#C5892B", placement: "Full Body", price: 950, note: "Natural-dye storytelling panels" },
      { title: "Suryavanshi Painted Kurta", garment: "Kurta", fabricHex: "#EFE7D6", placement: "Neckline", price: 850, note: "Bamboo-nib yoke art" },
    ],
  },
  {
    id: "banarasi-brocade",
    name: "Banarasi Silk Brocade",
    state: "Uttar Pradesh",
    regionZone: "North",
    cluster: "Madanpura & Lohta Master Weavers",
    shortDesc: "Opulent Mughal floral jaal & zari kadhwa brocade weaves",
    daysLabel: "10–16 days",
    minDays: 10,
    maxDays: 16,
    basePriceLabel: "₹1,900+",
    baseArtisanWage: 1250,
    baseMaterialCost: 650,
    swatchPalette: ["#8B2635", "#D4AF37", "#252930"],
    swatchPatternStyle: "zari",
    giStatus: "GI Tagged Craft · Varanasi",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Katan Silk", "Organza Silk", "Munga Silk-Cotton"],
    culturalOrigin:
      "Woven along the ghats of Varanasi for centuries, Banarasi brocade weaves Persian-inspired shikargah and jangla floral vines in fine gold and silver zari.",
    stitchDetails: [
      "Kadhwa interlocking floral butis woven individually with zero loose floats behind.",
      "Signature jhallar fringe motif framing every border.",
      "Ideal for ceremonial sarees, sherwanis, and heirloom dupattas.",
    ],
    motifSignature: "Shikargah Florals, Jangla Vines & Jhallar Borders",
    masterArtisanName: "Haji Iqbal Ansari",
    artisanVillage: "Lohta, Varanasi",
    samples: [
      { title: "Jangla Zari Dupatta", garment: "Dupatta", fabricHex: "#8B2635", placement: "Full Body", price: 2150, note: "All-over gold floral jaal" },
      { title: "Kadhwa Festive Sherwani", garment: "Sherwani / Bandhgala", fabricHex: "#252930", placement: "Neckline", price: 2450, note: "Regal woven collar & placket" },
    ],
  },
  {
    id: "kalamkari-andhra",
    name: "Srikalahasti Kalamkari",
    state: "Andhra Pradesh",
    regionZone: "South",
    cluster: "Srikalahasti & Machilipatnam Artists",
    shortDesc: "Hand-painted & block-printed organic botanical narratives",
    daysLabel: "6–10 days",
    minDays: 6,
    maxDays: 10,
    basePriceLabel: "₹700+",
    baseArtisanWage: 480,
    baseMaterialCost: 220,
    swatchPalette: ["#8B2635", "#EFE7D6", "#1A5B60"],
    swatchPatternStyle: "madhubani",
    giStatus: "GI Tagged Craft · Andhra Pradesh",
    primaryLanguage: "Telugu",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Handloom Cotton", "Mulmul", "Mangalagiri Silk-Cotton"],
    culturalOrigin:
      "Drawn with a tamarind-twig pen (kalam) using fermented jaggery, myrobalan, and indigo dyes along the Swarnamukhi river in Andhra Pradesh.",
    stitchDetails: [
      "23-step natural dyeing process using myrobalan milk bath for colorfastness.",
      "Lush Tree of Life, vine creepers, and temple frieze narratives.",
      "Soft earthy palette that ages beautifully with washing.",
    ],
    motifSignature: "Tree of Life, Lotus Vines & Temple Friezes",
    masterArtisanName: "N. Gurappa Chetty",
    artisanVillage: "Srikalahasti, Tirupati",
    samples: [
      { title: "Tree of Life Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#EFE7D6", placement: "Full Body", price: 900, note: "Breathable natural-dye cotton" },
      { title: "Swarnamukhi Kalamkari Anarkali", garment: "Anarkali Gown", fabricHex: "#8B2635", placement: "Border", price: 1050, note: "Hand-drawn floral skirt panel" },
    ],
  },
  {
    id: "chanderi-mp",
    name: "Chanderi Handloom Tissue & Buti",
    state: "Madhya Pradesh",
    regionZone: "West",
    cluster: "Chanderi Pit-Loom Weavers",
    shortDesc: "Featherlight sheer silk-cotton woven with delicate gold coin butis",
    daysLabel: "7–12 days",
    minDays: 7,
    maxDays: 12,
    basePriceLabel: "₹1,050+",
    baseArtisanWage: 700,
    baseMaterialCost: 350,
    swatchPalette: ["#C68478", "#D4AF37", "#EFE7D6"],
    swatchPatternStyle: "zari",
    giStatus: "GI Tagged Craft · Ashoknagar, MP",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Chanderi Silk-Cotton", "Katan Chanderi", "Sheer Tissue"],
    culturalOrigin:
      "Celebrated since Vedic times in historic Chanderi, weavers use un-degummed fine silk warp with cotton weft to achieve luminous gossamer lightness.",
    stitchDetails: [
      "Hand-woven extra-weft Ashrafi (gold coin), Chatai, and Nalferma motifs.",
      "Remarkably airy and glowing—ideal for all-day festive wear.",
      "Each motif is inserted manually using twin needle shuttles.",
    ],
    motifSignature: "Ashrafi Gold Coins, Peacock Butis & Dandidar Borders",
    masterArtisanName: "Mohammad Rafiq Koli",
    artisanVillage: "Chanderi, Madhya Pradesh",
    samples: [
      { title: "Ashrafi Coin Salwar Suit Set", garment: "Salwar Suit Set", fabricHex: "#C68478", placement: "Full Body", price: 1650, note: "Luminous silk-cotton set" },
      { title: "Gossamer Gold Stole", garment: "Shawl / Stole", fabricHex: "#EFE7D6", placement: "Border", price: 950, note: "Minimalist gold zari edging" },
    ],
  },
  {
    id: "bandhani-gujarat",
    name: "Jamnagar Bandhani Tie-Dye",
    state: "Gujarat",
    regionZone: "West",
    cluster: "Jamnagar & Bhuj Bandhej Artisans",
    shortDesc: "Thousands of hand-tied micro resist-dye knots forming starry patterns",
    daysLabel: "5–8 days",
    minDays: 5,
    maxDays: 8,
    basePriceLabel: "₹600+",
    baseArtisanWage: 400,
    baseMaterialCost: 200,
    swatchPalette: ["#8B2635", "#EFE7D6", "#C5892B"],
    swatchPatternStyle: "bandhani",
    giStatus: "GI Tagged Craft · Saurashtra & Kutch",
    primaryLanguage: "Gujarati",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Gajji Silk-Cotton", "Modal Silk", "Fine Malmal Cotton"],
    culturalOrigin:
      "Dating back over 5,000 years to the Indus Valley, Bandhani artisans pinch tiny points of fabric with fingernails and bind them tightly with cotton thread before dipping into natural dye vats.",
    stitchDetails: [
      "Authentic handcrafted Ekdali, Shikari, and Leheriya micro-dot clusters.",
      "Crisp crinkled texture reveals genuine hand-tied knots.",
      "Lightweight, joyful, and vibrant for everyday or festive wear.",
    ],
    motifSignature: "Ekdali Dots, Chaubandi Squares & Festive Waves",
    masterArtisanName: "Khatri Abdul Jabbar",
    artisanVillage: "Jamnagar, Gujarat",
    samples: [
      { title: "Sindoor Bandhani Dupatta", garment: "Dupatta", fabricHex: "#8B2635", placement: "Full Body", price: 750, note: "Hand-tied micro-dot pattern" },
      { title: "Haldi Bandhej Palazzo Pants", garment: "Palazzo / Dhoti Pants", fabricHex: "#C5892B", placement: "Border", price: 600, note: "Breezy ankle bandhani border" },
    ],
  },
  {
    id: "ajrakh-gujarat",
    name: "Ajrakh Double-Sided Block Print",
    state: "Gujarat",
    regionZone: "West",
    cluster: "Ajrakhpur Master Printers",
    shortDesc: "16-stage geometric indigo & madder-red resist block printing",
    daysLabel: "6–10 days",
    minDays: 6,
    maxDays: 10,
    basePriceLabel: "₹650+",
    baseArtisanWage: 430,
    baseMaterialCost: 220,
    swatchPalette: ["#1F3454", "#8B2635", "#EFE7D6"],
    swatchPatternStyle: "block",
    giStatus: "GI Tagged Craft · Kutch, Gujarat",
    primaryLanguage: "Gujarati",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Modal Cotton", "Handspun Khadi", "Organic Mulmul"],
    culturalOrigin:
      "Meaning 'keep it today', Ajrakh is an ancient 16-step natural-dye geometry printed identically on both sides of the cloth by Khatri artisans in Ajrakhpur.",
    stitchDetails: [
      "Printed in deep indigo, madder red, pomegranate ochre, and alum white.",
      "Sacred Islamic and Kutchi star tessellations registered cleanly by hand.",
      "Cool in summer and warm in winter thanks to natural mineral pigments.",
    ],
    motifSignature: "Star Medallions, Minakari Lattice & Indigo Borders",
    masterArtisanName: "Ismailbhai Khatri",
    artisanVillage: "Ajrakhpur, Kutch",
    samples: [
      { title: "Indigo Star Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#1F3454", placement: "Full Body", price: 850, note: "Double-sided geometric print" },
      { title: "Madder Ajrakh Palazzo Pants", garment: "Palazzo / Dhoti Pants", fabricHex: "#8B2635", placement: "Full Body", price: 800, note: "Relaxed handloom comfort" },
    ],
  },
  {
    id: "kantha-bengal",
    name: "Shantiniketan Kantha Stitch",
    state: "West Bengal",
    regionZone: "East",
    cluster: "Bolpur & Birbhum Rural Artisans",
    shortDesc: "Ripple-like running stitches narrating Bengal folklore on silk/cotton",
    daysLabel: "7–12 days",
    minDays: 7,
    maxDays: 12,
    basePriceLabel: "₹750+",
    baseArtisanWage: 520,
    baseMaterialCost: 230,
    swatchPalette: ["#8B2635", "#EFE7D6", "#D4AF37"],
    swatchPatternStyle: "kantha",
    giStatus: "GI Tagged Craft · Birbhum, Bengal",
    primaryLanguage: "Bengali",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Murshidabad Silk-Cotton", "Tussar Blend", "Bengal Handloom Cotton"],
    culturalOrigin:
      "Elevated in Shantiniketan, Nakshi Kantha weaves continuous fine running stitches into poetic ripples of lotus ponds and village folklore.",
    stitchDetails: [
      "Built entirely from rhythmic darning and running stitches.",
      "Empowering rural women cooperatives across Birbhum.",
      "Lightweight tactile texture suited for kurtas, dupattas, and jackets.",
    ],
    motifSignature: "Nakshi Floral Ripples, Lotus Mandala & Folk Motifs",
    masterArtisanName: "Anjali Das",
    artisanVillage: "Nanoor, Birbhum",
    samples: [
      { title: "Birbhum Nakshi Dupatta", garment: "Dupatta", fabricHex: "#8B2635", placement: "Full Body", price: 950, note: "Continuous ivory running stitch" },
      { title: "Shantiniketan Kurta", garment: "Kurta", fabricHex: "#EFE7D6", placement: "Neckline", price: 750, note: "Crimson & ochre Kantha yoke" },
    ],
  },
  {
    id: "paithani-maharashtra",
    name: "Yeola Paithani Silk Weaving",
    state: "Maharashtra",
    regionZone: "West",
    cluster: "Yeola & Paithan Master Weavers",
    shortDesc: "Tapestry-woven silk with peacock & lotus zari pallus",
    daysLabel: "12–20 days",
    minDays: 12,
    maxDays: 20,
    basePriceLabel: "₹2,100+",
    baseArtisanWage: 1400,
    baseMaterialCost: 700,
    swatchPalette: ["#244D3D", "#D4AF37", "#8B2635"],
    swatchPatternStyle: "zari",
    giStatus: "GI Tagged Craft · Yeola, Nashik",
    primaryLanguage: "Marathi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Mulberry Silk", "Semi-Paithani Silk-Cotton", "Hand-dyed Zari"],
    culturalOrigin:
      "Named after ancient Paithan on the Godavari river, Paithani uses interlocking tapestry weaving so the reverse side is as pristine as the front.",
    stitchDetails: [
      "Oblique square zari borders and iconic Bangadi-Mor peacock motifs.",
      "Woven purely by hand-counting warp threads with bamboo tillis.",
      "Iridescent Dhoop-Chhaon dual-tone silk sheen.",
    ],
    motifSignature: "Bangadi-Mor Peacock, Asavali Flowers & Narali Border",
    masterArtisanName: "Prakashrao Kulkarni",
    artisanVillage: "Yeola, Maharashtra",
    samples: [
      { title: "Bangadi-Mor Heritage Saree", garment: "Saree", fabricHex: "#244D3D", placement: "Border", price: 3100, note: "Interlocking tapestry pallu" },
      { title: "Asavali Zari Blouse", garment: "Blouse", fabricHex: "#8B2635", placement: "Sleeves", price: 1450, note: "Woven gold border sleeves" },
    ],
  },
  {
    id: "warli-maharashtra",
    name: "Warli Folk Hand-Painted Cotton",
    state: "Maharashtra",
    regionZone: "West",
    cluster: "Dahanu & Palghar Tribal Artists",
    shortDesc: "Minimalist geometric tribal village dance & nature art in rice-white",
    daysLabel: "5–8 days",
    minDays: 5,
    maxDays: 8,
    basePriceLabel: "₹550+",
    baseArtisanWage: 370,
    baseMaterialCost: 180,
    swatchPalette: ["#8B2635", "#EFE7D6", "#252930"],
    swatchPatternStyle: "warli",
    giStatus: "GI Tagged Craft · Palghar, Maharashtra",
    primaryLanguage: "Marathi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Handspun Khadi", "Raw Handloom Cotton", "Linen-Cotton"],
    culturalOrigin:
      "Created by the indigenous Warli community of Maharashtra's Sahyadri hills, circles, triangles, and squares celebrate harvests, Tarpa dances, and harmony with nature.",
    stitchDetails: [
      "Crisp monochrome white or ochre hand-painted geometric storytelling.",
      "Wash-fast eco pigment fixative on soft breathable cotton.",
      "Beloved for contemporary ethnic shirts, kurtas, and stoles.",
    ],
    motifSignature: "Tarpa Dance Circles, Harvest Trees & Geometric Mountains",
    masterArtisanName: "Jivya Soma Collective",
    artisanVillage: "Ganjad, Palghar",
    samples: [
      { title: "Tarpa Circle Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#252930", placement: "Border", price: 600, note: "Minimalist chalk-white Warli art" },
      { title: "Sahyadri Warli Stole", garment: "Shawl / Stole", fabricHex: "#8B2635", placement: "Full Body", price: 700, note: "Hand-painted village frieze" },
    ],
  },
  {
    id: "phulkari-punjab",
    name: "Patiala Phulkari Embroidery",
    state: "Punjab",
    regionZone: "North",
    cluster: "Patiala & Nabha Women Artisans",
    shortDesc: "Lustrous geometric silk floss darning stitch on handspun khaddar",
    daysLabel: "6–10 days",
    minDays: 6,
    maxDays: 10,
    basePriceLabel: "₹700+",
    baseArtisanWage: 480,
    baseMaterialCost: 220,
    swatchPalette: ["#C5892B", "#8B2635", "#EFE7D6"],
    swatchPatternStyle: "phulkari",
    giStatus: "GI Tagged Craft · Punjab Heritage",
    primaryLanguage: "Punjabi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Handspun Khaddar", "Chanderi Cotton", "Raw Cotton"],
    culturalOrigin:
      "Meaning 'flower work', Phulkari is stitched from the reverse of khaddar cloth using untwisted pat silk floss to celebrate harvests and weddings.",
    stitchDetails: [
      "Thread-counted long and short darning stitches from the reverse side.",
      "High-sheen pat silk creates shifting geometric Bagh diamonds.",
      "Breathable heirloom warmth for dupattas, suits, and jackets.",
    ],
    motifSignature: "Bagh Geometric Diamonds, Wheat Sheaves & Marigold Grids",
    masterArtisanName: "Harpreet Kaur",
    artisanVillage: "Tripuri, Patiala",
    samples: [
      { title: "Marigold Bagh Dupatta", garment: "Dupatta", fabricHex: "#C5892B", placement: "Full Body", price: 900, note: "Lustrous pat silk darning" },
      { title: "Patiala Salwar Suit Set", garment: "Salwar Suit Set", fabricHex: "#8B2635", placement: "Neckline", price: 1100, note: "Festive yoke & dupatta trim" },
    ],
  },
  {
    id: "pochampally-telangana",
    name: "Pochampally Double Ikat",
    state: "Telangana",
    regionZone: "South",
    cluster: "Bhoodan Pochampally Handloom Guild",
    shortDesc: "Precision resist-dyed geometric silk & cotton ikat weaves",
    daysLabel: "8–14 days",
    minDays: 8,
    maxDays: 14,
    basePriceLabel: "₹1,100+",
    baseArtisanWage: 750,
    baseMaterialCost: 350,
    swatchPalette: ["#1A5B60", "#8B2635", "#EFE7D6"],
    swatchPatternStyle: "ikat",
    giStatus: "GI Tagged Craft · UNWTO Best Tourism Village",
    primaryLanguage: "Telugu",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Handloom Cotton Ikat", "Sico Silk-Cotton", "Pochampally Silk"],
    culturalOrigin:
      "From Bhoodan Pochampally in Telangana, master dyers mathematically tie-dye warp and weft yarn bundles before weaving crisp geometric diamonds directly on the loom.",
    stitchDetails: [
      "Feathered double-ikat diamond geometries impossible to fake on prints.",
      "Colorfast AZO-free dyes comfortable across all seasons.",
      "Versatile across sarees, ethnic shirts, kurtas, and palazzo pants.",
    ],
    motifSignature: "Telia Rumal Diamonds, Temple Steps & Geometric Waves",
    masterArtisanName: "K. Venkateshwarlu",
    artisanVillage: "Bhoodan Pochampally, Yadadri",
    samples: [
      { title: "Telia Geometric Ikat Saree", garment: "Saree", fabricHex: "#1A5B60", placement: "Full Body", price: 2150, note: "Hand-tied ikat weave" },
      { title: "Pochampally Diamond Kurta", garment: "Kurta", fabricHex: "#1F3454", placement: "Border", price: 1150, note: "Woven ikat border & placket" },
    ],
  },
  {
    id: "kasavu-kerala",
    name: "Balaramapuram Kasavu Handloom",
    state: "Kerala",
    regionZone: "South",
    cluster: "Balaramapuram Traditional Weavers",
    shortDesc: "Unbleached fine ivory cotton with pure gold kasavu borders",
    daysLabel: "6–10 days",
    minDays: 6,
    maxDays: 10,
    basePriceLabel: "₹850+",
    baseArtisanWage: 580,
    baseMaterialCost: 270,
    swatchPalette: ["#EFE7D6", "#D4AF37", "#244D3D"],
    swatchPatternStyle: "kasavu",
    giStatus: "GI Tagged Craft · Travancore Heritage",
    primaryLanguage: "Malayalam",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Unbleached 100-Count Cotton", "Kasavu Tissue Zari"],
    culturalOrigin:
      "Balaramapuram throw-shuttle pit looms weave luminous unbleached ivory cotton bordered by refined gold kasavu stripes embodying coastal elegance.",
    stitchDetails: [
      "Woven exclusively on throw-shuttle pit looms in 100s–120s cotton.",
      "Extra-weft tissue gold kara borders shimmer cleanly without weight.",
      "Ideal for sarees, kurtas, dhoti pants, and ceremonial shirts.",
    ],
    motifSignature: "Minimalist Gold Kasavu Stripes, Kara Borders & Mayil Eyes",
    masterArtisanName: "S. Rajendran",
    artisanVillage: "Balaramapuram, Thiruvananthapuram",
    samples: [
      { title: "Travancore Kasavu Saree", garment: "Saree", fabricHex: "#EFE7D6", placement: "Border", price: 1300, note: "Classic gold tissue border" },
      { title: "Kasavu Festive Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#EFE7D6", placement: "Sleeves", price: 800, note: "Gold kara cuff accent" },
    ],
  },
  {
    id: "muga-assam",
    name: "Sualkuchi Golden Muga Silk",
    state: "Assam",
    regionZone: "Northeast",
    cluster: "Sualkuchi Weavers of Kamrup",
    shortDesc: "Naturally golden wild Assam silk with handwoven Mirijim motifs",
    daysLabel: "10–16 days",
    minDays: 10,
    maxDays: 16,
    basePriceLabel: "₹1,950+",
    baseArtisanWage: 1300,
    baseMaterialCost: 650,
    swatchPalette: ["#D4AF37", "#8B2635", "#244D3D"],
    swatchPatternStyle: "zari",
    giStatus: "GI Tagged Craft · Assam Golden Silk",
    primaryLanguage: "Assamese",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Muga-Eri Blend", "Pure Golden Muga Silk", "Assam Cotton-Silk"],
    culturalOrigin:
      "Exclusive to Assam's Brahmaputra Valley, Muga silk possesses a natural liquid-gold luster that deepens gracefully with every wash.",
    stitchDetails: [
      "Extra-weft supplementary motifs (butis & miri borders) inserted by hand.",
      "Naturally golden luster without synthetic metallics.",
      "Exceptionally durable heirloom weave from Sualkuchi.",
    ],
    motifSignature: "Kinkhwap Lions, Kaziranga Orchids & Geometric Miri Borders",
    masterArtisanName: "Bina Kalita",
    artisanVillage: "Sualkuchi, Kamrup",
    samples: [
      { title: "Sualkuchi Golden Stole", garment: "Shawl / Stole", fabricHex: "#C5892B", placement: "Border", price: 1750, note: "Crimson extra-weft border" },
      { title: "Brahmaputra Muga Kurta", garment: "Kurta", fabricHex: "#C5892B", placement: "Neckline", price: 1950, note: "Woven diamond yoke" },
    ],
  },
  {
    id: "bagru-rajasthan",
    name: "Bagru Natural Dabu Block Print",
    state: "Rajasthan",
    regionZone: "West",
    cluster: "Bagru Chippa Artisan Community",
    shortDesc: "Mud-resist hand-carved teak block printing in indigo & madder",
    daysLabel: "4–7 days",
    minDays: 4,
    maxDays: 7,
    basePriceLabel: "₹550+",
    baseArtisanWage: 370,
    baseMaterialCost: 180,
    swatchPalette: ["#1F3454", "#8B2635", "#EFE7D6"],
    swatchPatternStyle: "block",
    giStatus: "GI Tagged Craft · Bagru, Jaipur",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Handloom Cotton", "Kota Doria", "Chanderi Cotton"],
    culturalOrigin:
      "Perfected by the Chippa community of Bagru near Jaipur using black clay mud-resist paste, jaggery, and fermented natural indigo vats.",
    stitchDetails: [
      "Seasoned hand-carved teakwood blocks registered strictly by eye.",
      "Clay mud-resist (Dabu) protects delicate botanical motifs during vat dyeing.",
      "Ultra-affordable everyday natural handloom apparel.",
    ],
    motifSignature: "Mughal Buta Florals, Trellis Jaal & Indigo Dabu Dots",
    masterArtisanName: "Ramdayal Chippa",
    artisanVillage: "Bagru, Rajasthan",
    samples: [
      { title: "Indigo Dabu Cotton Kurta", garment: "Kurta", fabricHex: "#1F3454", placement: "Full Body", price: 700, note: "Natural vat-dyed print" },
      { title: "Bagru Everyday Salwar Set", garment: "Salwar Suit Set", fabricHex: "#8B2635", placement: "Border", price: 850, note: "Madder-root block trim" },
    ],
  },
  {
    id: "sambalpuri-odisha",
    name: "Sambalpuri Bandha Ikat",
    state: "Odisha",
    regionZone: "East",
    cluster: "Barpali & Sonepur Weavers",
    shortDesc: "Hand-tied Bandha weave with conch, wheel & Pasapalli check borders",
    daysLabel: "9–14 days",
    minDays: 9,
    maxDays: 14,
    basePriceLabel: "₹1,150+",
    baseArtisanWage: 780,
    baseMaterialCost: 370,
    swatchPalette: ["#8B2635", "#252930", "#EFE7D6"],
    swatchPatternStyle: "ikat",
    giStatus: "GI Tagged Craft · Western Odisha",
    primaryLanguage: "Odia",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Odisha Handloom Cotton", "Tussar Cotton-Silk"],
    culturalOrigin:
      "Rooted in Western Odisha's Meher weaving tradition, Sambalpuri Bandha ties curvilinear conch, wheel, and temple motifs directly into yarn skeins.",
    stitchDetails: [
      "Curvilinear Bandha tie-dyeing produces fluid sacred motifs on the loom.",
      "Iconic Pasapalli checkered chessboard borders.",
      "Soft breathable texture ideal for humid Indian summers.",
    ],
    motifSignature: "Shankha Conch, Pasapalli Checks & Temple Spires",
    masterArtisanName: "Bishnuprasad Meher",
    artisanVillage: "Barpali, Bargarh",
    samples: [
      { title: "Pasapalli Checkered Saree", garment: "Saree", fabricHex: "#8B2635", placement: "Border", price: 1750, note: "Classic black-maroon border" },
      { title: "Shankha Bandha Ethnic Shirt", garment: "Ethnic Shirt", fabricHex: "#252930", placement: "Neckline", price: 1050, note: "Hand-tied ikat chest panel" },
    ],
  },
  {
    id: "ilkal-karnataka",
    name: "Ilkal & Kasuti Embroidery",
    state: "Karnataka",
    regionZone: "South",
    cluster: "Ilkal & Dharwad Craftswomen",
    shortDesc: "Tope-teni loom borders paired with symmetrical Kasuti embroidery",
    daysLabel: "7–12 days",
    minDays: 7,
    maxDays: 12,
    basePriceLabel: "₹950+",
    baseArtisanWage: 650,
    baseMaterialCost: 300,
    swatchPalette: ["#8B2635", "#1A5B60", "#D4AF37"],
    swatchPatternStyle: "kantha",
    giStatus: "GI Tagged Craft · North Karnataka",
    primaryLanguage: "Kannada",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Ilkal Silk-Cotton", "Handloom Cotton"],
    culturalOrigin:
      "Combining Ilkal's 8th-century Tope-Teni joinery with Dharwad's Chalukyan Kasuti embroidery, artisans stitch temple chariots purely by thread-counting.",
    stitchDetails: [
      "Reversible Gavanti, Murgi, Negi, and Menthi stitches with zero knots.",
      "Classic crimson borders paired with peacock teal or deep maroon bodies.",
      "Durable heirloom handloom craft at direct weaver prices.",
    ],
    motifSignature: "Gopuram Chariots, Tulsi Vrindavan & Symmetrical Lotuses",
    masterArtisanName: "Savita Patil",
    artisanVillage: "Ilkal, Bagalkot",
    samples: [
      { title: "Chalukya Kasuti Saree", garment: "Saree", fabricHex: "#1A5B60", placement: "Border", price: 1450, note: "Reversible Kasuti border" },
      { title: "Dharwad Lotus Blouse", garment: "Blouse", fabricHex: "#8B2635", placement: "Sleeves", price: 700, note: "Symmetrical Gavanti sleeves" },
    ],
  },
  {
    id: "gond-mp",
    name: "Gond Tribal Textile Art",
    state: "Madhya Pradesh",
    regionZone: "West",
    cluster: "Patangarh & Mandla Gond Artists",
    shortDesc: "Intricate dot-and-dash forest spirits, birds & trees hand-painted on cotton",
    daysLabel: "6–9 days",
    minDays: 6,
    maxDays: 9,
    basePriceLabel: "₹750+",
    baseArtisanWage: 520,
    baseMaterialCost: 230,
    swatchPalette: ["#244D3D", "#C5892B", "#EFE7D6"],
    swatchPatternStyle: "warli",
    giStatus: "GI Tagged Craft · Dindori, Madhya Pradesh",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Handspun Khadi", "Organic Cotton", "Tussar Blend"],
    culturalOrigin:
      "Practiced by the Pardhan Gond tribe of central India, rhythmic fine lines, dots, and dashes breathe vivid movement into sacred mahua trees, deer, and birds.",
    stitchDetails: [
      "Signature fine-line dot-and-dash pattern fills painted freehand.",
      "Eco-safe mineral dyes cured naturally for wash durability.",
      "Striking artistic statement on kurtas, jackets, and stoles.",
    ],
    motifSignature: "Sacred Mahua Tree, Forest Birds & Rhythmic Dot-Lines",
    masterArtisanName: "Bhajju Shyam Guild",
    artisanVillage: "Patangarh, Dindori",
    samples: [
      { title: "Mahua Forest Nehru Jacket", garment: "Nehru Jacket", fabricHex: "#244D3D", placement: "Full Body", price: 1200, note: "Hand-painted tribal motifs" },
      { title: "Gond Bird Cotton Kurta", garment: "Kurta", fabricHex: "#EFE7D6", placement: "Border", price: 800, note: "Vibrant natural hem art" },
    ],
  },
  {
    id: "toda-tamilnadu",
    name: "Toda Tribal Pukhoor Embroidery",
    state: "Tamil Nadu",
    regionZone: "South",
    cluster: "Nilgiris Toda Craftswomen",
    shortDesc: "Bold crimson & black geometric darning on unbleached heavy ivory cotton",
    daysLabel: "8–12 days",
    minDays: 8,
    maxDays: 12,
    basePriceLabel: "₹950+",
    baseArtisanWage: 650,
    baseMaterialCost: 300,
    swatchPalette: ["#EFE7D6", "#8B2635", "#252930"],
    swatchPatternStyle: "toda",
    giStatus: "GI Tagged Craft · Nilgiri Hills",
    primaryLanguage: "Tamil",
    voiceLanguage: "Tamil",
    recommendedFabrics: ["Unbleached Coarse Cotton", "Nilgiri Handloom Khadi"],
    culturalOrigin:
      "Exclusive to the pastoral Toda tribe of Tamil Nadu's Nilgiri Hills, Pukhoor embroidery counts warp threads from the reverse to build architectural crimson-and-black stripes.",
    stitchDetails: [
      "Worked without hoops or frames using strictly red and black woollen threads.",
      "Produces a richly embossed, almost woven geometric band.",
      "Iconic minimalist heritage aesthetic for shawls, jackets, and kurtas.",
    ],
    motifSignature: "Nilgiri Mountain Triangles, Sun Rays & Crimson Stripes",
    masterArtisanName: "Vasamalli Toda Collective",
    artisanVillage: "Ooty, Nilgiris",
    samples: [
      { title: "Nilgiri Pukhoor Shawl", garment: "Shawl / Stole", fabricHex: "#EFE7D6", placement: "Border", price: 950, note: "Authentic red-black geometric band" },
      { title: "Toda Geometric Jacket", garment: "Nehru Jacket", fabricHex: "#EFE7D6", placement: "Neckline", price: 1150, note: "Architectural tribal trim" },
    ],
  },
  {
    id: "kullu-himachal",
    name: "Kullu Kinnauri Geometric Weave",
    state: "Himachal Pradesh",
    regionZone: "North",
    cluster: "Bhuntar & Naggar Mountain Weavers",
    shortDesc: "Warm Himalayan wool weaves with vibrant geometric Kinnauri borders",
    daysLabel: "7–11 days",
    minDays: 7,
    maxDays: 11,
    basePriceLabel: "₹900+",
    baseArtisanWage: 600,
    baseMaterialCost: 300,
    swatchPalette: ["#252930", "#8B2635", "#D4AF37"],
    swatchPatternStyle: "kullu",
    giStatus: "GI Tagged Craft · Kullu Valley",
    primaryLanguage: "Hindi",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Himalayan Wool", "Merino-Cotton Blend", "Pattu Weave"],
    culturalOrigin:
      "Woven in the snow-framed valleys of Himachal Pradesh, Kullu & Kinnauri borders carry Buddhist and Himalayan motifs symbolizing prosperity and mountain peaks.",
    stitchDetails: [
      "Extra-weft geometric Patti borders woven identically on both faces.",
      "Soft breathable warmth suited for winter jackets, shawls, and kurtas.",
      "Hand-spun local wool blended for itch-free drape.",
    ],
    motifSignature: "Himalayan Peaks, Kalash Diamonds & Multi-Hue Patti Borders",
    masterArtisanName: "Devinder Thakur",
    artisanVillage: "Bhuntar, Kullu",
    samples: [
      { title: "Himalayan Patti Wool Shawl", garment: "Shawl / Stole", fabricHex: "#252930", placement: "Border", price: 900, note: "Vibrant Kinnauri border" },
      { title: "Naggar Bandhgala Jacket", garment: "Sherwani / Bandhgala", fabricHex: "#8B2635", placement: "Sleeves", price: 1350, note: "Woven cuff & collar trim" },
    ],
  },
  {
    id: "moirang-manipur",
    name: "Moirang Phee & Naga Tribal Weave",
    state: "Manipur",
    regionZone: "Northeast",
    cluster: "Moirang & Imphal Valley Women Weavers",
    shortDesc: "Distinctive temple-tooth Yarongphi borders woven on loin & throw looms",
    daysLabel: "8–13 days",
    minDays: 8,
    maxDays: 13,
    basePriceLabel: "₹1,050+",
    baseArtisanWage: 700,
    baseMaterialCost: 350,
    swatchPalette: ["#8B2635", "#252930", "#EFE7D6"],
    swatchPatternStyle: "toda",
    giStatus: "GI Tagged Craft · Manipur",
    primaryLanguage: "Assamese",
    voiceLanguage: "Hindi",
    recommendedFabrics: ["Manipuri Handloom Cotton", "Mulberry Silk-Cotton"],
    culturalOrigin:
      "Named after the historic town of Moirang near Loktak Lake, women weavers craft crisp pointed temple-tooth (Moirang Phee) borders symbolizing grace and resilience across Northeast India.",
    stitchDetails: [
      "Pointed triangular temple motifs woven cleanly along both selvedges.",
      "Crafted predominantly by women-led household handloom studios.",
      "Crisp, breathable handloom feel for sarees, stoles, and ethnic shirts.",
    ],
    motifSignature: "Moirang Temple Teeth, Loktak Waves & Tribal Spears",
    masterArtisanName: "Ibemhal Devi",
    artisanVillage: "Moirang, Bishnupur",
    samples: [
      { title: "Loktak Temple-Tooth Stole", garment: "Shawl / Stole", fabricHex: "#EFE7D6", placement: "Border", price: 1000, note: "Signature crimson temple teeth" },
      { title: "Imphal Handloom Kurta", garment: "Kurta", fabricHex: "#252930", placement: "Sleeves", price: 1050, note: "Bold geometric cuff weave" },
    ],
  },
];

export const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: "sindoor-maroon",
    name: "Sindoor Maroon",
    hex: "#8B2635",
    accentTone: "dark",
    weaveNote: "Ceremonial crimson-terracotta tone",
  },
  {
    id: "antique-gold",
    name: "Antique Temple Gold",
    hex: "#C9A13B",
    accentTone: "light",
    weaveNote: "Warm brass / gold jewelry & silk finish",
  },
  {
    id: "oxidized-silver",
    name: "Oxidized Silver",
    hex: "#9BA3AE",
    accentTone: "light",
    weaveNote: "Artisan silver finish for earrings, rings & anklets",
  },
  {
    id: "classic-denim",
    name: "Classic Denim Blue",
    hex: "#35537A",
    accentTone: "dark",
    weaveNote: "Stone-washed indigo denim for jeans, skirts & jackets",
  },
  {
    id: "cotton-white",
    name: "Pure Cotton White",
    hex: "#F6F3EC",
    accentTone: "light",
    weaveNote: "Crisp white base for T-shirts, kurtis & hand-painting",
  },
  {
    id: "raw-ivory",
    name: "Raw Tussar Ivory",
    hex: "#EFE7D6",
    accentTone: "light",
    weaveNote: "Unbleached natural heirloom base",
  },
  {
    id: "royal-indigo",
    name: "Kutch Deep Indigo",
    hex: "#1F3454",
    accentTone: "dark",
    weaveNote: "Natural fermented vat-dyed blue",
  },
  {
    id: "haldi-ochre",
    name: "Haldi Ochre",
    hex: "#C5892B",
    accentTone: "dark",
    weaveNote: "Warm turmeric & marigold gold",
  },
  {
    id: "peacock-teal",
    name: "Mayil Peacock",
    hex: "#1A5B60",
    accentTone: "dark",
    weaveNote: "Deep South Indian temple teal",
  },
  {
    id: "rose-sandal",
    name: "Sandalwood Blush",
    hex: "#C68478",
    accentTone: "light",
    weaveNote: "Soft madder-root muted rose",
  },
  {
    id: "emerald-moss",
    name: "Chinar Emerald",
    hex: "#244D3D",
    accentTone: "dark",
    weaveNote: "Kashmiri valley pine green",
  },
  {
    id: "charcoal-ink",
    name: "Kajal Charcoal",
    hex: "#252930",
    accentTone: "dark",
    weaveNote: "Lampblack mineral slate & black denim",
  },
];

// 32 Wide-Ranging Customizable Items across Jewelry, Western/Denim, Ethnic & Accessories
// Pricing is NEVER shown upfront — calculated transparently ONLY after customer confirms customization.
export const GARMENT_SPECS: GarmentSpec[] = [
  // Jewelry & Ornaments (₹30 – ₹175 realistic direct artisan customization)
  {
    type: "Earring (Single Piece)",
    category: "Jewelry & Ornaments",
    fabricMeters: "Single stud / jhumka piece",
    baseWage: 25,
    baseMaterial: 10,
    minDays: 1,
    maxDays: 2,
    silhouetteNote: "Single handcrafted earring customized with regional art motif",
  },
  {
    type: "Earrings (Pair / Jhumkas)",
    category: "Jewelry & Ornaments",
    fabricMeters: "Matching pair",
    baseWage: 45,
    baseMaterial: 20,
    minDays: 1,
    maxDays: 3,
    silhouetteNote: "Pair of jhumkas or drop earrings with hand-painted or thread art",
  },
  {
    type: "Nose Ring (Nath / Stud)",
    category: "Jewelry & Ornaments",
    fabricMeters: "Micro ornament piece",
    baseWage: 20,
    baseMaterial: 10,
    minDays: 1,
    maxDays: 2,
    silhouetteNote: "Delicate nose ring or nath accented with miniature Indian craft",
  },
  {
    type: "Finger Ring",
    category: "Jewelry & Ornaments",
    fabricMeters: "Adjustable artisan band",
    baseWage: 25,
    baseMaterial: 10,
    minDays: 1,
    maxDays: 2,
    silhouetteNote: "Statement bezel finger ring featuring miniature traditional artwork",
  },
  {
    type: "Necklace / Choker",
    category: "Jewelry & Ornaments",
    fabricMeters: "Neckpiece with pendant",
    baseWage: 80,
    baseMaterial: 35,
    minDays: 2,
    maxDays: 4,
    silhouetteNote: "Handcrafted choker or pendant necklace adorned with heritage motifs",
  },
  {
    type: "Anklets (Payal Pair)",
    category: "Jewelry & Ornaments",
    fabricMeters: "Matched pair with charms",
    baseWage: 55,
    baseMaterial: 25,
    minDays: 2,
    maxDays: 3,
    silhouetteNote: "Traditional payal anklets customized with regional enamel or thread work",
  },
  {
    type: "Bangles / Bracelet",
    category: "Jewelry & Ornaments",
    fabricMeters: "Single kada or pair",
    baseWage: 45,
    baseMaterial: 20,
    minDays: 1,
    maxDays: 3,
    silhouetteNote: "Hand-wrapped or hand-painted artisan bracelet / bangle cuff",
  },
  {
    type: "Maang Tikka / Hair Clip",
    category: "Jewelry & Ornaments",
    fabricMeters: "Hair ornament piece",
    baseWage: 30,
    baseMaterial: 15,
    minDays: 1,
    maxDays: 2,
    silhouetteNote: "Forehead maang tikka or hair barrette with regional craft detailing",
  },

  // Western & Denim Everyday Wear (₹150 – ₹480)
  {
    type: "T-Shirt",
    category: "Western & Denim",
    fabricMeters: "Combed cotton tee",
    baseWage: 120,
    baseMaterial: 65,
    minDays: 2,
    maxDays: 4,
    silhouetteNote: "Everyday cotton T-shirt customized with Indian embroidery or hand painting",
  },
  {
    type: "Crop Top / Casual Top",
    category: "Western & Denim",
    fabricMeters: "Breathable cotton top",
    baseWage: 115,
    baseMaterial: 60,
    minDays: 2,
    maxDays: 4,
    silhouetteNote: "Modern casual top or crop top fused with traditional folk art",
  },
  {
    type: "Dress (Midi / Sundress)",
    category: "Western & Denim",
    fabricMeters: "2.8m flowing dress cut",
    baseWage: 200,
    baseMaterial: 110,
    minDays: 4,
    maxDays: 7,
    silhouetteNote: "Contemporary midi dress or sundress with bespoke heritage craft",
  },
  {
    type: "Skirt (Flare / Midi)",
    category: "Western & Denim",
    fabricMeters: "2.2m pleated skirt",
    baseWage: 145,
    baseMaterial: 80,
    minDays: 3,
    maxDays: 5,
    silhouetteNote: "Breezy flared or midi skirt featuring artisan hem or all-over motifs",
  },
  {
    type: "Denim Skirt",
    category: "Western & Denim",
    fabricMeters: "Structured denim skirt",
    baseWage: 155,
    baseMaterial: 85,
    minDays: 3,
    maxDays: 5,
    silhouetteNote: "A-line denim skirt with hand-embroidered pockets, placket, or hem",
  },
  {
    type: "Jeans",
    category: "Western & Denim",
    fabricMeters: "Full-length denim jeans",
    baseWage: 175,
    baseMaterial: 95,
    minDays: 4,
    maxDays: 6,
    silhouetteNote: "Denim jeans customized along pockets, side seams, ankles, or full leg",
  },
  {
    type: "Pants / Trousers",
    category: "Western & Denim",
    fabricMeters: "2.2m tailored pants",
    baseWage: 145,
    baseMaterial: 80,
    minDays: 3,
    maxDays: 5,
    silhouetteNote: "Relaxed cotton or linen trousers accented with traditional craft borders",
  },
  {
    type: "Denim Jacket",
    category: "Western & Denim",
    fabricMeters: "Structured jacket cut",
    baseWage: 215,
    baseMaterial: 120,
    minDays: 4,
    maxDays: 7,
    silhouetteNote: "Statement denim jacket customized with bold Indian regional embroidery",
  },

  // Indian Ethnic & Traditional Wear
  {
    type: "Kurti",
    category: "Indian Ethnic Wear",
    fabricMeters: "1.8m everyday kurti cut",
    baseWage: 145,
    baseMaterial: 75,
    minDays: 3,
    maxDays: 6,
    silhouetteNote: "Short or knee-length everyday kurti with direct-from-village art",
  },
  {
    type: "Kurta",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.5m handloom cut",
    baseWage: 185,
    baseMaterial: 95,
    minDays: 4,
    maxDays: 7,
    silhouetteNote: "Tailored straight heritage kurta with mandarin placket",
  },
  {
    type: "Dupatta",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.4m drape",
    baseWage: 155,
    baseMaterial: 80,
    minDays: 3,
    maxDays: 6,
    silhouetteNote: "Generous heirloom dupatta with artisan border or all-over motifs",
  },
  {
    type: "Saree",
    category: "Indian Ethnic Wear",
    fabricMeters: "6.2m with blouse piece",
    baseWage: 480,
    baseMaterial: 240,
    minDays: 8,
    maxDays: 14,
    silhouetteNote: "Full-drape ceremonial saree with custom pallu & border artistry",
  },
  {
    type: "Blouse",
    category: "Indian Ethnic Wear",
    fabricMeters: "1.0m structured cut",
    baseWage: 135,
    baseMaterial: 65,
    minDays: 3,
    maxDays: 5,
    silhouetteNote: "Bespoke elbow-sleeve couture blouse",
  },
  {
    type: "Shawl / Stole",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.2m weave",
    baseWage: 170,
    baseMaterial: 90,
    minDays: 4,
    maxDays: 7,
    silhouetteNote: "Soft handwoven ceremonial shawl or winter stole",
  },
  {
    type: "Lehenga Skirt",
    category: "Indian Ethnic Wear",
    fabricMeters: "4.5m flared kali cut",
    baseWage: 390,
    baseMaterial: 210,
    minDays: 7,
    maxDays: 12,
    silhouetteNote: "Festive twirl-flared handloom lehenga skirt",
  },
  {
    type: "Anarkali Gown",
    category: "Indian Ethnic Wear",
    fabricMeters: "4.2m flowing cut",
    baseWage: 340,
    baseMaterial: 185,
    minDays: 6,
    maxDays: 10,
    silhouetteNote: "Floor-length pleated Anarkali heritage silhouette",
  },
  {
    type: "Salwar Suit Set",
    category: "Indian Ethnic Wear",
    fabricMeters: "4.8m 3-piece set",
    baseWage: 320,
    baseMaterial: 175,
    minDays: 6,
    maxDays: 10,
    silhouetteNote: "Complete kurta, bottom & matching crafted dupatta",
  },
  {
    type: "Palazzo / Dhoti Pants",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.4m relaxed drape",
    baseWage: 145,
    baseMaterial: 80,
    minDays: 3,
    maxDays: 5,
    silhouetteNote: "Wide-leg breezy handloom palazzo or draped dhoti",
  },
  {
    type: "Nehru Jacket",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.0m lined cut",
    baseWage: 225,
    baseMaterial: 120,
    minDays: 4,
    maxDays: 7,
    silhouetteNote: "Sleeveless or tailored heritage Nehru jacket",
  },
  {
    type: "Ethnic Shirt",
    category: "Indian Ethnic Wear",
    fabricMeters: "2.0m tailored cut",
    baseWage: 165,
    baseMaterial: 85,
    minDays: 3,
    maxDays: 6,
    silhouetteNote: "Contemporary button-down handloom ethnic shirt",
  },
  {
    type: "Sherwani / Bandhgala",
    category: "Indian Ethnic Wear",
    fabricMeters: "3.2m structured cut",
    baseWage: 440,
    baseMaterial: 230,
    minDays: 7,
    maxDays: 12,
    silhouetteNote: "Regal tailored wedding & ceremonial bandhgala sherwani",
  },

  // Handcrafted Bags & Footwear
  {
    type: "Potli Pouch / Clutch",
    category: "Bags & Footwear",
    fabricMeters: "Drawstring silk/cotton pouch",
    baseWage: 75,
    baseMaterial: 35,
    minDays: 2,
    maxDays: 4,
    silhouetteNote: "Festive drawstring potli or clutch crafted with regional needlework",
  },
  {
    type: "Canvas Tote Bag",
    category: "Bags & Footwear",
    fabricMeters: "Heavy organic cotton tote",
    baseWage: 85,
    baseMaterial: 45,
    minDays: 2,
    maxDays: 4,
    silhouetteNote: "Everyday tote bag hand-painted or embroidered by rural artisans",
  },
  {
    type: "Handcrafted Jutti / Footwear",
    category: "Bags & Footwear",
    fabricMeters: "Artisan pair (custom size)",
    baseWage: 155,
    baseMaterial: 80,
    minDays: 3,
    maxDays: 6,
    silhouetteNote: "Cushioned traditional jutti / mojari customized with regional art",
  },
];

export const PLACEMENT_SPECS: PlacementSpec[] = [
  {
    placement: "Center Accent",
    label: "Single Accent / Center Motif",
    wageMultiplier: 0.9,
    extraDays: 0,
    detailNote: "Focused center drop, bezel, chest crest, or pocket motif (most economical)",
  },
  {
    placement: "Neckline",
    label: "Neckline / Collar / Top Band",
    wageMultiplier: 1.0,
    extraDays: 0,
    detailNote: "Yoke, collar, necklace band, waist trim, or top-edge framing",
  },
  {
    placement: "Border",
    label: "Border / Hem / Drop Edge",
    wageMultiplier: 1.1,
    extraDays: 1,
    detailNote: "Continuous artisan border along skirt/jeans hem, saree edge, or jhumka drop",
  },
  {
    placement: "Sleeves",
    label: "Sleeves / Pockets / Side Trim",
    wageMultiplier: 1.0,
    extraDays: 0,
    detailNote: "Balanced motif accents across sleeves, denim pockets, cuffs, or side bands",
  },
  {
    placement: "Full Body",
    label: "Full Body / All-Over Coverage",
    wageMultiplier: 1.35,
    extraDays: 2,
    detailNote: "Rich all-over art coverage across the entire piece",
  },
];

function getCraftComplexityMultiplier(craft: ArtForm): number {
  const highHeirloom: CraftId[] = [
    "kanjeevaram-silk",
    "paithani-maharashtra",
    "banarasi-brocade",
    "muga-assam",
  ];
  const mediumFine: CraftId[] = [
    "kashmiri-sozni",
    "pochampally-telangana",
    "sambalpuri-odisha",
    "chanderi-mp",
    "toda-tamilnadu",
    "moirang-manipur",
  ];
  if (highHeirloom.includes(craft.id)) return 1.25;
  if (mediumFine.includes(craft.id)) return 1.1;
  return 1.0;
}

export function calculateCustomizationQuote(
  craft: ArtForm,
  garmentType: GarmentType,
  placement: MotifPlacement
) {
  const gSpec = GARMENT_SPECS.find((g) => g.type === garmentType) ?? GARMENT_SPECS[0];
  const pSpec = PLACEMENT_SPECS.find((p) => p.placement === placement) ?? PLACEMENT_SPECS[0];
  const craftTier = getCraftComplexityMultiplier(craft);

  // Round cleanly to nearest ₹5 so micro-items like earrings stay naturally between ₹30–₹50
  const rawWage = gSpec.baseWage * pSpec.wageMultiplier * craftTier;
  const artisanWage = Math.max(20, Math.round(rawWage / 5) * 5);
  const materialCost = Math.max(10, Math.round(gSpec.baseMaterial / 5) * 5);
  const totalPrice = artisanWage + materialCost;

  const isSmallItem = gSpec.category === "Jewelry & Ornaments";
  const addedDays = isSmallItem ? (placement === "Full Body" ? 1 : 0) : pSpec.extraDays;
  const minDays = Math.max(1, gSpec.minDays + addedDays);
  const maxDays = Math.max(minDays + 1, gSpec.maxDays + addedDays);

  return {
    artisanWage,
    materialCost,
    middlemanFee: 0,
    totalPrice,
    estimatedDays: `${minDays}–${maxDays} days`,
  };
}

export function buildRegionalVoiceScript(
  order: ArtisanOrder,
  language: VoiceLanguage
): { nativeScript: string; englishMeaning: string } {
  const craft = ART_FORMS.find((c) => c.id === order.craftId) ?? ART_FORMS[0];
  const formattedPayout = `₹${order.artisanWage.toLocaleString("en-IN")}`;

  if (language === "Tamil") {
    return {
      nativeScript: `வணக்கம்! ${order.customerCity} நகரத்திலிருந்து புதிய ஆர்டர் வந்துள்ளது. ${order.fabricColorName} நிற ${order.garmentType} ஆடையில் ${craft.name} வேலைப்பாடு, ${order.placement} பகுதியில் செய்ய வேண்டும். இடைத்தரகர் கட்டணம் இல்லை; உங்கள் நேரடி ஊதியம் ${formattedPayout}. மொத்த காலம் ${order.estimatedDays}.`,
      englishMeaning: `Vanakkam! New custom order from ${order.customerCity}. Craft ${craft.name} on a ${order.fabricColorName} ${order.garmentType} at the ${order.placement}. Zero middleman fee; your direct artisan wage is ${formattedPayout}. Timeline: ${order.estimatedDays}.`,
    };
  }

  if (language === "Kashmiri") {
    return {
      nativeScript: `आदाब कारीगर साहब! ${order.customerCity} से नया ऑर्डर आया है। ${order.fabricColorName} रंग के ${order.garmentType} पर ${craft.name} की बारीक कढ़ाई ${order.placement} हिस्से पर करनी है। बिना किसी बिचौलिए के आपकी सीधी मेहनत की कमाई ${formattedPayout} है। तैयार करने का समय ${order.estimatedDays} है।`,
      englishMeaning: `Aadaab Master Artisan! A new custom order has arrived from ${order.customerCity}. Handcraft fine ${craft.name} on a ${order.fabricColorName} ${order.garmentType} focused on the ${order.placement}. Direct zero-middleman artisan wage: ${formattedPayout}. Crafting time: ${order.estimatedDays}.`,
    };
  }

  return {
    nativeScript: `नमस्ते कारीगर जी! ${order.customerCity} से नया कस्टम ऑर्डर मिला है। ${order.fabricColorName} रंग के ${order.garmentType} पर ${craft.name} की कारीगरी ${order.placement} भाग पर करनी है। शून्य बिचौलिया शुल्क के साथ आपका सीधा भुगतान ${formattedPayout} रुपये है। अनुमानित समय ${order.estimatedDays} है।`,
    englishMeaning: `Namaste Artisan! New custom order received from ${order.customerCity}. Handcraft ${craft.name} on a ${order.fabricColorName} ${order.garmentType} at the ${order.placement}. With 0% middleman fee, your direct wage is ${formattedPayout}. Estimated time: ${order.estimatedDays}.`,
  };
}

export const INITIAL_ORDERS: ArtisanOrder[] = [
  {
    id: "KK-2026-418",
    createdAt: "12 mins ago",
    customerName: "Ananya Subramanian",
    customerCity: "Coimbatore, Tamil Nadu",
    customerLanguage: "Tamil",
    artisanName: "Laxmiben Rabari",
    artisanVillage: "Bhujodi, Kutch",
    artisanLanguage: "Gujarati",
    craftId: "kutchi-mirror",
    garmentType: "Earrings (Pair / Jhumkas)",
    fabricColorName: "Antique Temple Gold",
    fabricColorHex: "#C9A13B",
    placement: "Center Accent",
    artisanWage: 45,
    materialCost: 20,
    totalPrice: 65,
    estimatedDays: "1–3 days",
    customNote: "Hand-cut tiny mirror accent on lightweight festive jhumka pair.",
    defaultLanguage: "Tamil",
    status: "incoming",
    progressStep: 0,
  },
  {
    id: "KK-2026-419",
    createdAt: "28 mins ago",
    customerName: "Rohan Malhotra",
    customerCity: "Jaipur, Rajasthan",
    customerLanguage: "Hindi",
    artisanName: "Ustad Farooq Ahmad Bhat",
    artisanVillage: "Kanihama, Budgam",
    artisanLanguage: "Kashmiri",
    craftId: "kashmiri-sozni",
    garmentType: "Denim Jacket",
    fabricColorName: "Classic Denim Blue",
    fabricColorHex: "#35537A",
    placement: "Sleeves",
    artisanWage: 235,
    materialCost: 120,
    totalPrice: 355,
    estimatedDays: "4–7 days",
    customNote: "Fine chinar leaf Sozni needlework along denim cuffs and collar.",
    defaultLanguage: "Kashmiri",
    status: "incoming",
    progressStep: 0,
  },
  {
    id: "KK-2026-415",
    createdAt: "Yesterday",
    customerName: "Meera Nair",
    customerCity: "Erode, Tamil Nadu",
    customerLanguage: "Tamil",
    artisanName: "Shabana Begum & Collective",
    artisanVillage: "Kakori, Lucknow",
    artisanLanguage: "Hindi",
    craftId: "lucknowi-chikankari",
    garmentType: "Kurti",
    fabricColorName: "Pure Cotton White",
    fabricColorHex: "#F6F3EC",
    placement: "Full Body",
    artisanWage: 195,
    materialCost: 75,
    totalPrice: 270,
    estimatedDays: "5–8 days",
    customNote: "Please keep the Jaali trellis slightly airy near the cuffs for summer comfort.",
    defaultLanguage: "Hindi",
    status: "active",
    progressStep: 1,
  },
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  "KK-2026-415": [
    {
      id: "msg-init-1",
      orderId: "KK-2026-415",
      senderRole: "customer",
      senderName: "Meera Nair (Erode, Tamil Nadu)",
      originalText:
        "வணக்கம்! கை பகுதியில் ஜாலி வேலைப்பாடு சற்று இலேசாக இருந்தால் கோடைகாலத்திற்கு நன்றாக இருக்கும்.",
      originalLanguage: "Tamil",
      translations: {
        Tamil:
          "வணக்கம்! கை பகுதியில் ஜாலி வேலைப்பாடு சற்று இலேசாக இருந்தால் கோடைகாலத்திற்கு நன்றாக இருக்கும்.",
        English:
          "Vanakkam! If the Jaali lattice work near the sleeves is slightly airy, it will be very comfortable for summer.",
        Hindi:
          "नमस्ते! अगर आस्तीन के पास जाली का काम थोड़ा हल्का और हवादार रखा जाए, तो गर्मियों के लिए बहुत आरामदायक रहेगा।",
        Kashmiri:
          "आदाब! अगर आस्तीन के पास जाली की कढ़ाई थोड़ी हल्की रखी जाए, तो गर्मी में पहनने में बहुत आराम रहेगा।",
      },
      createdAt: "10:14 AM",
    },
    {
      id: "msg-init-2",
      orderId: "KK-2026-415",
      senderRole: "artisan",
      senderName: "Shabana Begum (Kakori, Lucknow)",
      originalText:
        "नमस्ते मीरा जी! बिल्कुल, हमने मलमल पर बारीक बखिया और हल्की जाली शुरू कर दी है। 4 दिन में कढ़ाई पूरी हो जाएगी।",
      originalLanguage: "Hindi",
      translations: {
        Hindi:
          "नमस्ते मीरा जी! बिल्कुल, हमने मलमल पर बारीक बखिया और हल्की जाली शुरू कर दी है। 4 दिन में कढ़ाई पूरी हो जाएगी।",
        English:
          "Namaste Meera ji! Certainly, we have started fine Bakhiya shadow work and airy Jaali on the mulmul. The embroidery will be complete in 4 days.",
        Tamil:
          "வணக்கம் மீरा ஜி! நிச்சயமாக, மல்மல் துணியில் நுணுக்கமான பக்கியா மற்றும் இலேசான ஜாலி வேலைப்பாட்டைத் தொடங்கிவிட்டோம். 4 நாட்களில் முடிந்துவிடும்.",
        Kashmiri:
          "आदाब मीरा जी! बिल्कुल, हमने मलमल पर बारीक बखिया और हल्की जाली शुरू कर दी है। 4 दिनों में कढ़ाई पूरी हो जाएगी।",
      },
      createdAt: "10:18 AM",
    },
  ],
};
