import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Upload,
  Trash2,
  CheckCircle2,
  ArrowRight,
  Wand2,
  Loader2,
  MapPin,
  Clock,
  ShieldCheck,
  AlertCircle,
  MessageSquare,
  Mic,
  Check,
  Lock,
} from "lucide-react";
import {
  ART_FORMS,
  ArtForm,
  ArtisanOrder,
  CraftId,
  CraftSampleProduct,
  DesignBriefResult,
  FABRIC_SWATCHES,
  GARMENT_SPECS,
  GarmentType,
  INDIAN_CITY_OPTIONS,
  ITEM_CATEGORIES,
  ItemCategory,
  MotifPlacement,
  PLACEMENT_SPECS,
  PRESET_STYLING_NOTES,
  RegionalLanguage,
  SUPPORTED_LANGUAGES,
  calculateCustomizationQuote,
} from "../data/crafts";
import { api } from "../lib/api";
import { GarmentPreviewCanvas } from "./GarmentPreviewCanvas";
import { CraftSwatchVisual } from "./CraftSwatchVisual";

interface DesignStudioProps {
  initialCraftId: CraftId;
  initialItem?: GarmentType | null;
  initialSample?: CraftSampleProduct | null;
  onOrderCreated: (order: ArtisanOrder) => Promise<void>;
  onSwitchToArtisanMode: () => void;
  onOpenOrderHistory: () => void;
  onOpenVoiceMode: () => void;
}

export const DesignStudio: React.FC<DesignStudioProps> = ({
  initialCraftId,
  initialItem,
  initialSample,
  onOrderCreated,
  onSwitchToArtisanMode,
  onOpenOrderHistory,
  onOpenVoiceMode,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | "All Categories">(
    "All Categories"
  );
  const [garmentType, setGarmentType] = useState<GarmentType>(
    initialSample?.garment ?? initialItem ?? "Earring (Single Piece)"
  );
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>(() => {
    if (initialSample) {
      const match = FABRIC_SWATCHES.find(
        (s) => s.hex.toLowerCase() === initialSample.fabricHex.toLowerCase()
      );
      if (match) return match.id;
    }
    return "antique-gold";
  });
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>("All States");
  const [selectedCraftId, setSelectedCraftId] = useState<CraftId>(initialCraftId);
  const [placement, setPlacement] = useState<MotifPlacement>(
    initialSample?.placement ?? "Center Accent"
  );

  // Price is NEVER shown until the customer explicitly confirms their customization
  const [isQuoteConfirmed, setIsQuoteConfirmed] = useState(false);

  // Virtual Try-On photo upload & fit sliders
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoMimeType, setPhotoMimeType] = useState<string>("image/jpeg");
  const [overlayScale, setOverlayScale] = useState<number>(0.82);
  const [overlayOffsetY, setOverlayOffsetY] = useState<number>(28);
  const [overlayOffsetX, setOverlayOffsetX] = useState<number>(0);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(0.92);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const quotePanelRef = useRef<HTMLDivElement | null>(null);

  // Gemini AI Style & Tailoring Spec
  const [aiBrief, setAiBrief] = useState<DesignBriefResult | null>(null);
  const [briefLoading, setBriefLoading] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);

  // Step 4: Zero-typing Dropdown Selections for Connect to Artisan
  const [customerName, setCustomerName] = useState("Kavya Sundaram");
  const [customerCity, setCustomerCity] = useState(INDIAN_CITY_OPTIONS[0]);
  const [customerLanguage, setCustomerLanguage] = useState<RegionalLanguage>("Tamil");
  const [presetNote, setPresetNote] = useState(PRESET_STYLING_NOTES[0]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const requestId = useRef(`KK-${crypto.randomUUID()}`);
  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<ArtisanOrder | null>(null);

  const uniqueStates = useMemo(
    () => ["All States", ...Array.from(new Set(ART_FORMS.map((c) => c.state))).sort()],
    []
  );

  const visibleCrafts = useMemo(() => {
    if (selectedStateFilter === "All States") return ART_FORMS;
    return ART_FORMS.filter((c) => c.state === selectedStateFilter);
  }, [selectedStateFilter]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === "All Categories") return GARMENT_SPECS;
    return GARMENT_SPECS.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setSelectedCraftId(initialCraftId);
    setSelectedStateFilter("All States");
    setAiBrief(null);
    setIsQuoteConfirmed(false);
    setSubmittedOrder(null);
  }, [initialCraftId]);

  useEffect(() => {
    if (initialItem) {
      setGarmentType(initialItem);
      const spec = GARMENT_SPECS.find((g) => g.type === initialItem);
      if (spec) {
        setSelectedCategory(spec.category);
        if (spec.category === "Jewelry & Ornaments") {
          setSelectedSwatchId("antique-gold");
          setPlacement("Center Accent");
        } else if (initialItem.toLowerCase().includes("denim") || initialItem === "Jeans") {
          setSelectedSwatchId("classic-denim");
        }
      }
      setIsQuoteConfirmed(false);
      setSubmittedOrder(null);
    }
  }, [initialItem]);

  useEffect(() => {
    if (initialSample) {
      setGarmentType(initialSample.garment);
      setPlacement(initialSample.placement);
      const spec = GARMENT_SPECS.find((g) => g.type === initialSample.garment);
      if (spec) setSelectedCategory(spec.category);
      const match = FABRIC_SWATCHES.find(
        (s) => s.hex.toLowerCase() === initialSample.fabricHex.toLowerCase()
      );
      if (match) setSelectedSwatchId(match.id);
      setIsQuoteConfirmed(false);
      setSubmittedOrder(null);
    }
  }, [initialSample]);

  const selectedCraft: ArtForm =
    ART_FORMS.find((c) => c.id === selectedCraftId) ?? ART_FORMS[0];
  const selectedSwatch =
    FABRIC_SWATCHES.find((s) => s.id === selectedSwatchId) ?? FABRIC_SWATCHES[0];
  const selectedItemSpec =
    GARMENT_SPECS.find((g) => g.type === garmentType) ?? GARMENT_SPECS[0];
  const selectedPlacementSpec =
    PLACEMENT_SPECS.find((p) => p.placement === placement) ?? PLACEMENT_SPECS[0];

  const quote = calculateCustomizationQuote(selectedCraft, garmentType, placement);

  const resetConfirmation = () => {
    setIsQuoteConfirmed(false);
    setSubmittedOrder(null);
    requestId.current = `KK-${crypto.randomUUID()}`;
    setAiBrief(null);
  };

  const handleCategoryChange = (nextCategory: ItemCategory | "All Categories") => {
    setSelectedCategory(nextCategory);
    if (nextCategory !== "All Categories") {
      const firstInCat = GARMENT_SPECS.find((g) => g.category === nextCategory);
      if (firstInCat) {
        setGarmentType(firstInCat.type);
        if (nextCategory === "Jewelry & Ornaments") {
          setSelectedSwatchId("antique-gold");
          setPlacement("Center Accent");
        } else if (nextCategory === "Western & Denim") {
          setSelectedSwatchId("classic-denim");
        }
      }
    }
    resetConfirmation();
  };

  const handleItemChange = (nextItem: GarmentType) => {
    setGarmentType(nextItem);
    const spec = GARMENT_SPECS.find((g) => g.type === nextItem);
    if (spec?.category === "Jewelry & Ornaments" && selectedSwatchId === "sindoor-maroon") {
      setSelectedSwatchId("antique-gold");
    } else if (nextItem.toLowerCase().includes("denim") || nextItem === "Jeans") {
      setSelectedSwatchId("classic-denim");
    }
    resetConfirmation();
  };

  const handleStateFilterChange = (nextState: string) => {
    setSelectedStateFilter(nextState);
    if (nextState !== "All States") {
      const firstMatch = ART_FORMS.find((c) => c.state === nextState);
      if (firstMatch) {
        setSelectedCraftId(firstMatch.id);
      }
    }
    resetConfirmation();
  };

  const handleConfirmCustomization = () => {
    setIsQuoteConfirmed(true);
    quotePanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 4 * 1024 * 1024) { setBriefError("Choose an image smaller than 4 MB."); return; }
    setBriefError(null);
    setPhotoMimeType(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoUrl(reader.result);
        setOverlayScale(0.8);
        setOverlayOffsetY(30);
        setOverlayOffsetX(0);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateAiBrief = async () => {
    setBriefLoading(true);
    setBriefError(null);
    try {
      const data = await api("/api/gemini/design-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          garmentType,
          fabricColorName: selectedSwatch.name,
          fabricColorHex: selectedSwatch.hex,
          artFormName: selectedCraft.name,
          artFormRegion: selectedCraft.state,
          placement,
          customerCity,
          photoBase64: photoUrl ?? undefined,
          photoMimeType,
        }),
      });
      setAiBrief(data);
    } catch (err: unknown) {
      setBriefError(
        err instanceof Error ? err.message : "Could not generate AI styling brief."
      );
    } finally {
      setBriefLoading(false);
    }
  };

  const handleSendToArtisan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || submittedOrder) return;
    if (!isQuoteConfirmed) {
      handleConfirmCustomization();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const newOrder: ArtisanOrder = {
      id: requestId.current,
      createdAt: "Just now",
      isNewSessionOrder: true,
      customerName: customerName.trim() || "KalaKriti Patron",
      customerCity,
      customerLanguage,
      artisanName: selectedCraft.masterArtisanName,
      artisanVillage: selectedCraft.artisanVillage,
      artisanLanguage: selectedCraft.primaryLanguage,
      craftId: selectedCraft.id,
      garmentType,
      fabricColorName: selectedSwatch.name,
      fabricColorHex: selectedSwatch.hex,
      placement,
      artisanWage: quote.artisanWage,
      materialCost: quote.materialCost,
      totalPrice: quote.totalPrice,
      estimatedDays: quote.estimatedDays,
      customNote: aiBrief?.artisanSpec || presetNote,
      defaultLanguage: selectedCraft.voiceLanguage,
      status: "incoming",
      progressStep: 0,
      aiBrief,
      preview: { photoUrl, overlayScale, overlayOffsetX, overlayOffsetY, overlayOpacity },
    };

    try {
      await onOrderCreated(newOrder);
      setSubmittedOrder(newOrder);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not send request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      {/* Studio Header with Prominent Voice & Translation Mode Launcher */}
      <div className="border-b border-[#E5DCD0] pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#8B2635]">
            Customer Mode · Customize Any Item · Price Calculated Only After You Confirm
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1 text-balance">
            Design &amp; Photo Preview Studio
          </h1>
          <p className="text-sm text-[#525866] mt-2 max-w-2xl">
            Apply any of 24 Indian regional art forms onto 32 items—from a single earring, nose ring, finger ring, necklace, or anklet to T-shirts, jeans, denim skirts, dresses, kurtis, dupattas, and sarees. Confirm your design first to unlock your direct artisan price.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenVoiceMode}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1F2937] hover:bg-[#111827] text-[#FAF7F2] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Mic className="w-4 h-4 text-[#D4AF37]" />
            <span>Voice &amp; Translation Mode</span>
          </button>
        </div>
      </div>

      {submitError && <p role="alert" className="p-4 bg-amber-50 text-amber-900 rounded-lg">{submitError}</p>}
      {/* Live Order Confirmation Banner */}
      {submittedOrder && (
        <div
          role="status"
          className="rounded-xl bg-[#FDFBF5] border border-[#D4AF37] p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-[#8B2635] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-mono font-semibold text-[#8B2635]">
                Request {submittedOrder.id} saved for {submittedOrder.artisanVillage}
              </p>
              <h2 className="font-display text-xl font-bold text-[#1F2937]">
                Your custom request has been sent directly to {submittedOrder.artisanName}
              </h2>
              <p className="text-sm text-[#4B5563]">
                {submittedOrder.fabricColorName} {submittedOrder.garmentType} with{" "}
                {selectedCraft.name} ({submittedOrder.placement}) · Direct Total:{" "}
                <strong className="font-mono text-[#1F2937] tabular-nums">
                  ₹{submittedOrder.totalPrice.toLocaleString("en-IN")}
                </strong>{" "}
                · Delivery to {submittedOrder.customerCity}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button type="button" className="px-4 py-2.5 border border-[#D8CCBA] rounded-lg text-xs font-semibold" onClick={resetConfirmation}>Create another request</button>
            <button
              type="button"
              onClick={onSwitchToArtisanMode}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View Live Alert in Artisan Mode</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenOrderHistory}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F3EDE2] border border-[#D8CCBA] text-[#1F2937] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#8B2635]" />
              <span>Track &amp; Chat in Order History</span>
            </button>
          </div>
        </div>
      )}

      {/* Main 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Zero-Typing Dropdown Configurator */}
        <div className="contents">
          {/* STEP 1: Choose Anything to Customize (32 Items: Jewelry, Western/Denim, Ethnic & Bags) */}
          <section className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 bg-white rounded-xl border border-[#E5DCD0] p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#8B2635]">Step 1 of 4</p>
              <h2 className="font-display text-2xl font-semibold text-[#1F2937] mt-0.5">
                Choose What You Want to Customize (32 Items)
              </h2>
              <p className="text-xs text-[#525866] mt-1">
                Customize jewelry (single earring, nose ring, finger ring, necklace, anklets), western &amp; denim (T-shirt, jeans, denim skirt, dress, pants), or Indian ethnic wear.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Category Dropdown */}
              <div>
                <label
                  htmlFor="studio-category-select"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Select Category
                </label>
                <select
                  id="studio-category-select"
                  value={selectedCategory}
                  onChange={(e) =>
                    handleCategoryChange(e.target.value as ItemCategory | "All Categories")
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  <option value="All Categories">All Categories ({GARMENT_SPECS.length} Items)</option>
                  {ITEM_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({GARMENT_SPECS.filter((g) => g.category === cat).length})
                    </option>
                  ))}
                </select>
              </div>

              {/* Specific Item Dropdown */}
              <div>
                <label
                  htmlFor="studio-garment-select"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Select Item to Customize
                </label>
                <select
                  id="studio-garment-select"
                  value={garmentType}
                  onChange={(e) => handleItemChange(e.target.value as GarmentType)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  {selectedCategory === "All Categories"
                    ? ITEM_CATEGORIES.map((cat) => (
                        <optgroup key={cat} label={cat}>
                          {GARMENT_SPECS.filter((g) => g.category === cat).map((spec) => (
                            <option key={spec.type} value={spec.type}>
                              {spec.type}
                            </option>
                          ))}
                        </optgroup>
                      ))
                    : visibleItems.map((spec) => (
                        <option key={spec.type} value={spec.type}>
                          {spec.type}
                        </option>
                      ))}
                </select>
              </div>
            </div>

            {/* Base Color / Metal Finish Dropdown */}
            <div>
              <label
                htmlFor="studio-fabric-select"
                className="block text-xs font-semibold text-[#374151] mb-1.5"
              >
                Select Base Color / Metal Finish
              </label>
              <select
                id="studio-fabric-select"
                value={selectedSwatchId}
                onChange={(e) => {
                  setSelectedSwatchId(e.target.value);
                  resetConfirmation();
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
              >
                {FABRIC_SWATCHES.map((swatch) => (
                  <option key={swatch.id} value={swatch.id}>
                    {swatch.name} — {swatch.weaveNote}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Tap Color & Metal Finish Swatches */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {FABRIC_SWATCHES.map((swatch) => {
                const active = swatch.id === selectedSwatchId;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => {
                      setSelectedSwatchId(swatch.id);
                      resetConfirmation();
                    }}
                    title={swatch.name}
                    aria-label={`Select base color ${swatch.name}`}
                    className={`flex flex-col items-center gap-1 p-1.5 rounded-lg border transition-all cursor-pointer ${
                      active
                        ? "border-[#8B2635] bg-[#FAF7F2] ring-2 ring-[#8B2635]/20"
                        : "border-[#E5DCD0] hover:border-[#C9B9A2]"
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-black/15 block"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-[10px] font-medium text-[#374151] truncate max-w-full">
                      {swatch.name.split(" ").slice(-1)[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* STEP 2: Art Form (24 Indian Crafts) & Motif Placement Dropdowns — NO Upfront Prices */}
          <section className="order-2 lg:col-span-7 lg:col-start-1 lg:row-start-2 bg-white rounded-xl border border-[#E5DCD0] p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#8B2635]">Step 2 of 4</p>
              <h2 className="font-display text-2xl font-semibold text-[#1F2937] mt-0.5">
                Select Indian Art Form (24 Crafts) &amp; Placement
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Filter by Indian State Dropdown */}
              <div>
                <label
                  htmlFor="studio-state-select"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Filter by Indian State (18 States)
                </label>
                <select
                  id="studio-state-select"
                  value={selectedStateFilter}
                  onChange={(e) => handleStateFilterChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  {uniqueStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Art Form Dropdown (NO upfront price shown) */}
              <div>
                <label
                  htmlFor="studio-craft-select"
                  className="block text-xs font-semibold text-[#374151] mb-1.5"
                >
                  Choose Traditional Art Form ({visibleCrafts.length} available)
                </label>
                <select
                  id="studio-craft-select"
                  value={selectedCraftId}
                  onChange={(e) => {
                    setSelectedCraftId(e.target.value as CraftId);
                    resetConfirmation();
                  }}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  {visibleCrafts.map((craft) => (
                    <option key={craft.id} value={craft.id}>
                      {craft.name} ({craft.state})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Selected Craft Visual Preview Card */}
            <div className="flex items-center gap-4 p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E5DCD0]">
              <div className="w-20 h-16 rounded-md overflow-hidden border border-[#DFD4C3] shrink-0">
                <CraftSwatchVisual craft={selectedCraft} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-semibold text-[#1F2937] text-sm">{selectedCraft.name}</p>
                <p className="text-[#8B2635] mt-0.5">
                  {selectedCraft.state} · Artisan: {selectedCraft.masterArtisanName} ({selectedCraft.primaryLanguage})
                </p>
                <p className="text-[#525866] mt-0.5 truncate">{selectedCraft.shortDesc}</p>
              </div>
            </div>

            {/* Motif Placement Dropdown */}
            <div className="space-y-2">
              <label
                htmlFor="studio-placement-select"
                className="block text-xs font-semibold text-[#374151]"
              >
                Choose Motif Area / Placement
              </label>
              <select
                id="studio-placement-select"
                value={placement}
                onChange={(e) => {
                  setPlacement(e.target.value as MotifPlacement);
                  resetConfirmation();
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
              >
                {PLACEMENT_SPECS.map((spec) => (
                  <option key={spec.placement} value={spec.placement}>
                    {spec.label} — {spec.detailNote}
                  </option>
                ))}
              </select>
            </div>
          </section>

        {/* RIGHT COLUMN (Sticky): Step 3 Preview + Confirm-First Price Reveal */}
        <div className="order-3 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-3 lg:sticky lg:top-20 space-y-6">
          <section className="bg-white rounded-xl border border-[#E5DCD0] p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#8B2635]">Step 3 of 4</p>
                <h2 className="font-display text-2xl font-semibold text-[#1F2937] mt-0.5">
                  Live Preview &amp; Confirm Design
                </h2>
              </div>
              <span className="text-xs font-medium text-[#6B5E51]">
                {selectedItemSpec.category}
              </span>
            </div>

            <GarmentPreviewCanvas
              garmentType={garmentType}
              fabricHex={selectedSwatch.hex}
              craftId={selectedCraft.id}
              placement={placement}
              photoUrl={photoUrl}
              overlayScale={overlayScale}
              overlayOffsetY={overlayOffsetY}
              overlayOffsetX={overlayOffsetX}
              overlayOpacity={overlayOpacity}
            />

            <div className="space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE2] border border-[#D8CCBA] text-xs font-semibold text-[#1F2937] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-[#8B2635]" />
                  <span>
                    {photoUrl ? "Change Preview Photo" : "Upload a Photo for Adjustable Preview"}
                  </span>
                </button>

                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoUrl(null)}
                    aria-label="Remove uploaded photo"
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#E5DCD0] text-xs font-medium text-[#8B2635] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {photoUrl && (
                <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E5DCD0] space-y-2.5 text-xs">
                  <p className="font-semibold text-[#1F2937]">Adjust Item Fit on Photo</p>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="space-y-1">
                      <span className="flex justify-between text-[#525866]">
                        <span>Scale</span>
                        <span className="font-mono tabular-nums">{Math.round(overlayScale * 100)}%</span>
                      </span>
                      <input type="range" min="0.25" max="1.25" step="0.02" value={overlayScale} onChange={(e) => setOverlayScale(parseFloat(e.target.value))} className="w-full accent-[#8B2635]" />
                    </label>
                    <label className="space-y-1">
                      <span className="flex justify-between text-[#525866]">
                        <span>Opacity</span>
                        <span className="font-mono tabular-nums">{Math.round(overlayOpacity * 100)}%</span>
                      </span>
                      <input type="range" min="0.55" max="1" step="0.02" value={overlayOpacity} onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))} className="w-full accent-[#8B2635]" />
                    </label>
                    <label className="space-y-1">
                      <span className="flex justify-between text-[#525866]">
                        <span>Vertical Fit</span>
                        <span className="font-mono tabular-nums">{overlayOffsetY}px</span>
                      </span>
                      <input type="range" min="-110" max="120" step="2" value={overlayOffsetY} onChange={(e) => setOverlayOffsetY(parseInt(e.target.value, 10))} className="w-full accent-[#8B2635]" />
                    </label>
                    <label className="space-y-1">
                      <span className="flex justify-between text-[#525866]">
                        <span>Horizontal Fit</span>
                        <span className="font-mono tabular-nums">{overlayOffsetX}px</span>
                      </span>
                      <input type="range" min="-90" max="90" step="2" value={overlayOffsetX} onChange={(e) => setOverlayOffsetX(parseInt(e.target.value, 10))} className="w-full accent-[#8B2635]" />
                    </label>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleGenerateAiBrief}
                disabled={briefLoading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE2] border border-[#D8CCBA] disabled:opacity-60 text-[#1F2937] text-xs font-semibold transition-colors cursor-pointer"
              >
                {briefLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#8B2635]" />
                    <span>Preparing styling guidance...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 text-[#8B2635]" />
                    <span>
                      {photoUrl
                        ? "Generate Styling & Artisan Spec"
                        : "Generate Styling & Artisan Spec"}
                    </span>
                  </>
                )}
              </button>

              {briefError && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{briefError}</span>
                </div>
              )}

              {aiBrief && (
                <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#D4AF37]/70 space-y-2 text-xs">
                  <p className="font-semibold text-[#8B2635]">Styling &amp; Artisan Spec</p>
                  <p className="text-[#1F2937] leading-relaxed">{aiBrief.stylingNote}</p>
                  {aiBrief.demo && <p className="text-[#8B2635]">Prepared demo guidance · final technique confirmed by artisan</p>}
                  <p className="text-[#4B5563] leading-relaxed">
                    <strong className="text-[#1F2937]">Artisan Spec:</strong> {aiBrief.artisanSpec}
                  </p>
                  <div className="text-[#525866]">
                    <strong className="text-[#1F2937]">Color Harmony:</strong>{" "}
                    {aiBrief.threadPalette.join(" · ")}
                  </div>
                </div>
              )}
            </div>

            {/* CONFIRM-FIRST PRICING GATE: Price is revealed ONLY after customer confirms their customization */}
            <div ref={quotePanelRef} className="pt-5 border-t border-[#E5DCD0] space-y-4">
              {!isQuoteConfirmed ? (
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#DFD4C3] space-y-3.5">
                  <div className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 text-[#8B2635] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#1F2937]">
                        Confirm Your Customization to See Direct Price
                      </h3>
                      <p className="text-xs text-[#525866] mt-0.5 leading-relaxed">
                        We never show random fixed prices upfront—your exact direct-from-artisan cost depends on the item, art form, and placement you choose.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-[#EBE3D6] text-xs space-y-1 text-[#374151]">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B5E51]">Item:</span>
                      <span className="font-semibold text-[#1F2937] text-right">{garmentType}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B5E51]">Base Finish:</span>
                      <span className="font-medium text-[#1F2937] text-right">{selectedSwatch.name}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B5E51]">Indian Art Form:</span>
                      <span className="font-semibold text-[#8B2635] text-right">{selectedCraft.name}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#6B5E51]">Placement:</span>
                      <span className="font-medium text-[#1F2937] text-right">{selectedPlacementSpec.label}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmCustomization}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Confirm My Customization &amp; Show Price</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#FDFBF5] border border-[#D4AF37] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#244D3D] shrink-0" />
                      <h3 className="font-display text-base font-bold text-[#1F2937]">
                        Confirmed Direct Artisan Price
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#525866] tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#8B2635]" />
                      <span>{quote.estimatedDays}</span>
                    </span>
                  </div>

                  <p className="text-xs text-[#525866]">
                    For <strong className="text-[#1F2937]">{garmentType}</strong> ({selectedSwatch.name}) with{" "}
                    <strong className="text-[#8B2635]">{selectedCraft.name}</strong> · {selectedPlacementSpec.label}
                  </p>

                  <div className="space-y-2 text-sm pt-1">
                    <div className="flex items-center justify-between text-[#374151]">
                      <span>Direct Artisan Wage ({selectedCraft.state})</span>
                      <span className="font-mono font-semibold text-[#1F2937] tabular-nums">
                        ₹{quote.artisanWage.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#374151]">
                      <span>Base Piece, Threads &amp; Natural Dyes</span>
                      <span className="font-mono font-medium text-[#1F2937] tabular-nums">
                        ₹{quote.materialCost.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#244D3D] font-medium">
                      <span className="inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Middleman / Retail Markup</span>
                      </span>
                      <span className="font-mono font-semibold tabular-nums">₹0 (0% Fee)</span>
                    </div>

                    <div className="pt-3 border-t border-[#E5DCD0] flex items-baseline justify-between">
                      <div>
                        <span className="text-base font-bold text-[#1F2937]">Your Direct Total</span>
                        <span className="block text-[11px] text-[#6B5E51]">
                          Crafting time: {quote.estimatedDays}
                        </span>
                      </div>
                      <span className="font-mono text-2xl font-bold text-[#8B2635] tabular-nums">
                        ₹{quote.totalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

          {/* STEP 4: Connect to Artisan — All Dropdowns (No Typing Needed) */}
          <section className="order-4 lg:col-span-7 lg:col-start-1 lg:row-start-3 bg-white rounded-xl border border-[#E5DCD0] p-6">
            <form onSubmit={handleSendToArtisan} className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#8B2635]">Step 4 of 4</p>
                <h2 className="font-display text-2xl font-semibold text-[#1F2937] mt-0.5">
                  Connect Directly to {selectedCraft.cluster}
                </h2>
                <p className="text-xs text-[#525866] mt-1">
                  Master Lead: <strong className="text-[#1F2937]">{selectedCraft.masterArtisanName}</strong> ({selectedCraft.artisanVillage}) · Speaks {selectedCraft.primaryLanguage}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-city-select"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Select Your City &amp; State
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#8B2635] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="customer-city-select"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                    >
                      {INDIAN_CITY_OPTIONS.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="customer-language-select"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Select Your Language (Auto-Translated)
                  </label>
                  <select
                    id="customer-language-select"
                    value={customerLanguage}
                    onChange={(e) =>
                      setCustomerLanguage(e.target.value as RegionalLanguage)
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                  >
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.label} ({lang.nativeLabel})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="preset-note-select"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Select Finish / Styling Preference
                  </label>
                  <select
                    id="preset-note-select"
                    value={presetNote}
                    onChange={(e) => {
                      setPresetNote(e.target.value);
                      resetConfirmation();
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                  >
                    {PRESET_STYLING_NOTES.map((note) => (
                      <option key={note} value={note}>
                        {note}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-[#374151] mb-1.5"
                  >
                    Customer Profile Name (Pre-filled)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-sm text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                  />
                </div>
              </div>

              {!isQuoteConfirmed ? (
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1F2937] hover:bg-[#111827] text-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4 text-[#D4AF37]" />
                  <span>Confirm Customization First to Calculate Exact Price</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting || !!submittedOrder}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Live Request to Artisan...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {submittedOrder ? "Request sent · ₹" : "Send Custom Request to Artisan · ₹"}{quote.totalPrice.toLocaleString("en-IN")}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </form>
          </section>
        </div>

      </div>
    </div>
  );
};
