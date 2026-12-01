import React, { useState, useMemo, useRef } from "react";
import {
  Search,
  ArrowRight,
  SlidersHorizontal,
  Languages,
  X,
  Mic,
} from "lucide-react";
import {
  ART_FORMS,
  ArtForm,
  CraftSampleProduct,
  GARMENT_SPECS,
  GarmentType,
  HERO_ATELIER_IMAGE,
  ITEM_CATEGORIES,
} from "../data/crafts";
import { CraftSwatchVisual } from "./CraftSwatchVisual";
import { IndiaCraftMap } from "./IndiaCraftMap";

interface ExploreCraftsProps {
  onSelectCraftModal: (craft: ArtForm) => void;
  onStartCustomize: (
    craft?: ArtForm,
    sample?: CraftSampleProduct,
    item?: GarmentType
  ) => void;
  onOpenSdg9: () => void;
  onOpenVoiceMode: () => void;
}

type RegionFilter =
  | "All"
  | "Featured"
  | "North"
  | "South"
  | "East"
  | "West"
  | "Northeast";

export const ExploreCrafts: React.FC<ExploreCraftsProps> = ({
  onSelectCraftModal,
  onStartCustomize,
  onOpenSdg9,
  onOpenVoiceMode,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<RegionFilter>("All");
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedArtFormId, setSelectedArtFormId] = useState<string>("");
  const [quickItem, setQuickItem] = useState<GarmentType>("Earring (Single Piece)");
  const [heroError, setHeroError] = useState(false);
  const galleryRef = useRef<HTMLElement | null>(null);

  const uniqueStates = useMemo(
    () => Array.from(new Set(ART_FORMS.map((c) => c.state))).sort(),
    []
  );

  const regionTabs: { id: RegionFilter; label: string }[] = [
    { id: "All", label: `All India (${ART_FORMS.length})` },
    { id: "Featured", label: "Signature 5" },
    { id: "North", label: "North" },
    { id: "South", label: "South" },
    { id: "East", label: "East" },
    { id: "West", label: "West" },
    { id: "Northeast", label: "Northeast" },
  ];

  const handleSelectStateFromMap = (stateName: string | null) => {
    setSelectedState(stateName);
    setSelectedArtFormId("");
    if (stateName) {
      setRegionFilter("All");
      setSearchQuery("");
    }
  };

  const handleRegionTabClick = (zone: RegionFilter) => {
    setRegionFilter(zone);
    setSelectedState(null);
    setSelectedArtFormId("");
  };

  const handleResetAllFilters = () => {
    setSearchQuery("");
    setRegionFilter("All");
    setSelectedState(null);
    setSelectedArtFormId("");
  };

  const filteredCrafts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ART_FORMS.filter((craft) => {
      if (selectedArtFormId && craft.id !== selectedArtFormId) {
        return false;
      }
      if (selectedState && craft.state !== selectedState) {
        return false;
      }

      const matchesRegion =
        regionFilter === "All"
          ? true
          : regionFilter === "Featured"
            ? Boolean(craft.featured)
            : craft.regionZone === regionFilter;

      if (!matchesRegion) return false;
      if (!q) return true;

      return (
        craft.name.toLowerCase().includes(q) ||
        craft.state.toLowerCase().includes(q) ||
        craft.shortDesc.toLowerCase().includes(q) ||
        craft.cluster.toLowerCase().includes(q) ||
        craft.primaryLanguage.toLowerCase().includes(q) ||
        craft.motifSignature.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, regionFilter, selectedState, selectedArtFormId]);

  const hasAnyFilter =
    Boolean(selectedState) ||
    Boolean(selectedArtFormId) ||
    Boolean(searchQuery.trim());

  const handleLaunchQuickCustomize = () => {
    const chosenCraft =
      ART_FORMS.find((c) => c.id === selectedArtFormId) ??
      (selectedState ? ART_FORMS.find((c) => c.state === selectedState) : undefined) ??
      ART_FORMS[0];
    onStartCustomize(chosenCraft, undefined, quickItem);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Section 1: Editorial Split Hero with Zero-Typing Dropdowns & ZERO Upfront Prices */}
      <section className="border-b border-[#E5DCD0] bg-[#FAF7F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Editorial Copy + Zero-Typing Dropdown Configurator */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#8B2635] tracking-wide">
                  24 Indian Art Forms · 32 Customizable Items · Price Told Only After You Confirm
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.05rem] font-bold tracking-tight text-[#1F2937] leading-[1.1] text-balance">
                  Customize Any Indian Art On Jewelry, Denim, Western &amp; Ethnic Wear
                </h1>

                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-xl">
                  Put any traditional art across 18 Indian states onto a single earring, nose ring, finger ring, necklace, anklet, T-shirt, jeans, denim skirt, dress, kurti, dupatta, or saree. Pick from dropdowns—no typing needed—and see your direct artisan price only after confirming your design.
                </p>

                {/* Zero-Typing Quick Dropdown Selector Box */}
                <div className="pt-1 p-4 rounded-xl bg-white border border-[#DFD4C3] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="hero-item-dropdown"
                        className="block text-[11px] font-semibold text-[#525866] mb-1"
                      >
                        What Do You Want to Customize? (32 Items)
                      </label>
                      <select
                        id="hero-item-dropdown"
                        value={quickItem}
                        onChange={(e) => setQuickItem(e.target.value as GarmentType)}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                      >
                        {ITEM_CATEGORIES.map((cat) => (
                          <optgroup key={cat} label={cat}>
                            {GARMENT_SPECS.filter((g) => g.category === cat).map((spec) => (
                              <option key={spec.type} value={spec.type}>
                                {spec.type}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-artform-dropdown"
                        className="block text-[11px] font-semibold text-[#525866] mb-1"
                      >
                        Select Indian Art Form (24 Crafts)
                      </label>
                      <select
                        id="hero-artform-dropdown"
                        value={selectedArtFormId}
                        onChange={(e) => {
                          setSelectedArtFormId(e.target.value);
                          setSelectedState(null);
                          setRegionFilter("All");
                        }}
                        className="w-full px-3 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                      >
                        <option value="">All 24 Indian Art Forms</option>
                        {ART_FORMS.map((craft) => (
                          <option key={craft.id} value={craft.id}>
                            {craft.name} ({craft.state})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* State Dropdown + Optional Quick Search */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-6">
                      <select
                        id="hero-state-dropdown"
                        aria-label="Select Indian State"
                        value={selectedState ?? ""}
                        onChange={(e) => {
                          handleSelectStateFromMap(e.target.value || null);
                          if (e.target.value && galleryRef.current) {
                            galleryRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
                          }
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                      >
                        <option value="">Filter by State (All 18 States)</option>
                        {uniqueStates.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-6 relative">
                      <Search className="w-4 h-4 text-[#6B5E51] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Optional search (e.g., Mirror, Warli)..."
                        aria-label="Optional search by art form or state"
                        className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs text-[#1F2937] placeholder:text-[#78716C] focus:outline-none focus:border-[#8B2635]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary CTA Row including prominent Voice & Translation Mode */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleLaunchQuickCustomize}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Customize {quickItem}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenVoiceMode}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1F2937] hover:bg-[#111827] text-[#FAF7F2] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-[#D4AF37]" />
                  <span>Voice &amp; Translation Mode</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenSdg9}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white hover:bg-[#F3EDE2] border border-[#D8CCBA] text-[#1F2937] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>SDG 9 Impact</span>
                </button>
              </div>
            </div>

            {/* Right Atelier Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#E5DCD0] bg-[#EFE8DC]">
                {!heroError ? (
                  <img
                    src={HERO_ATELIER_IMAGE}
                    alt="Sunlit Indian heritage craft atelier featuring traditional weaves and artisan needlework"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-10 bg-gradient-to-br from-[#8B2635]/15 to-[#D4AF37]/20">
                    <span className="font-display text-2xl text-[#8B2635]">
                      KalaKriti Heritage Atelier
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                  <p className="text-xs font-medium text-[#F5DC8B]">
                    Custom Quote Only After You Confirm · 0% Middleman Fee
                  </p>
                  <p className="text-sm mt-0.5 text-white/95">
                    From micro jewelry ornaments to denim, western casuals, and festive ethnic wear—crafted directly by rural artisans across 18 states.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip — Zero Upfront Price Tags */}
          <div className="mt-10 pt-7 border-t border-[#E5DCD0] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-[#8B2635] tabular-nums">
                32+ Items
              </p>
              <p className="text-xs text-[#525866] mt-1">
                Earrings, nose rings, necklaces, anklets, T-shirts, jeans, denim skirts, kurtis &amp; sarees
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-[#1F2937] tabular-nums">
                24 Crafts · 18 States
              </p>
              <p className="text-xs text-[#525866] mt-1">
                Authentic regional art from Kashmir &amp; Himachal to Tamil Nadu &amp; Manipur
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-[#1F2937] tabular-nums">
                Quote After Design
              </p>
              <p className="text-xs text-[#525866] mt-1">
                Exact fair price revealed only once you confirm your item &amp; art customization
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-[#A6831E] tabular-nums">
                14-Language Voice
              </p>
              <p className="text-xs text-[#525866] mt-1">
                Hands-free microphone translation &amp; regional audio playback
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Pan-India 18-State Craft Map */}
      <IndiaCraftMap
        selectedState={selectedState}
        activeRegionZone={regionFilter}
        onSelectState={(stateName) => {
          handleSelectStateFromMap(stateName);
          if (stateName && galleryRef.current) {
            galleryRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }}
        onInspectCraft={onSelectCraftModal}
        onCustomizeCraft={(craft) => onStartCustomize(craft, undefined, quickItem)}
      />

      {/* Section 3: Pan-India Art Forms Gallery (NO Upfront Prices) */}
      <section
        ref={galleryRef}
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8B2635]">
              Living Indian Craft Archive · Customize on Any Wearable or Jewelry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1 text-balance">
              {selectedState
                ? `${selectedState} Traditional Art Forms`
                : "Explore 24 Indian Art Forms"}
            </h2>
            <p className="text-sm text-[#525866] mt-2 max-w-2xl">
              Pick any regional art to explore stitch close-ups or customize it onto earrings, rings, necklaces, T-shirts, denim, dresses, kurtis, or sarees. Price is calculated only after you confirm your customization.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter crafts by Indian region"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFE8DC] border border-[#E5DCD0]"
          >
            {regionTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={!selectedState && !selectedArtFormId && regionFilter === tab.id}
                onClick={() => handleRegionTabClick(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  !selectedState && !selectedArtFormId && regionFilter === tab.id
                    ? "bg-white text-[#8B2635] shadow-xs font-semibold"
                    : "text-[#525866] hover:text-[#1F2937]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filter Indicator Strip */}
        {hasAnyFilter && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#FDF8F4] border border-[#D4AF37]/70 text-xs">
            <span className="text-[#1F2937]">
              Showing{" "}
              <strong className="font-mono text-[#8B2635] tabular-nums">
                {filteredCrafts.length}
              </strong>{" "}
              of {ART_FORMS.length} Indian art forms
              {selectedState ? ` · State: ${selectedState}` : ""}
            </span>
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#8B2635] hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset all filters</span>
            </button>
          </div>
        )}

        {/* Craft Grid */}
        {filteredCrafts.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-white border border-[#E5DCD0] space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-[#8B2635]/60 mx-auto" />
            <h3 className="font-display text-xl font-semibold text-[#1F2937]">
              No matching crafts for the current filter combination
            </h3>
            <p className="text-sm text-[#525866]">
              Reset filters to browse all 24 Indian art forms across 18 states.
            </p>
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="mt-2 px-4 py-2 rounded-lg bg-[#8B2635] text-white text-xs font-semibold hover:bg-[#6D1C28] transition-colors cursor-pointer"
            >
              Show All 24 Pan-India Crafts
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredCrafts.map((craft) => (
              <article
                key={craft.id}
                className="group bg-white rounded-xl border border-[#E5DCD0] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#D4AF37]/70"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCraftModal(craft)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#EFE8DC] relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B2635]"
                  >
                    <CraftSwatchVisual
                      craft={craft}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B5E51]">
                      <span className="font-semibold text-[#8B2635]">{craft.state}</span>
                      <span>{craft.regionZone} India</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCraftModal(craft)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-semibold text-[#1F2937] group-hover:text-[#8B2635] transition-colors">
                        {craft.name}
                      </h3>
                    </button>

                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {craft.shortDesc}
                    </p>

                    <div className="pt-1 flex items-center gap-2 text-xs text-[#6B5E51]">
                      <Languages className="w-3.5 h-3.5 text-[#A6831E] shrink-0" />
                      <span className="truncate">
                        {craft.masterArtisanName} · {craft.primaryLanguage}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Clean Action Footer — NO upfront prices */}
                <div className="px-5 sm:px-6 py-4 border-t border-[#F0E9DE] bg-[#FCFBF8] flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-medium text-[#6B5E51]">
                      0% Middleman Fee
                    </span>
                    <span className="text-xs font-semibold text-[#1F2937]">
                      Price after selection
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectCraftModal(craft)}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-[#1F2937] border border-[#DFD4C3] hover:bg-[#F3EDE2] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartCustomize(craft, undefined, quickItem)}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#8B2635] hover:bg-[#6D1C28] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 4: SDG 9 Editorial Callout */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[#1F2937] text-[#FAF7F2] p-8 sm:p-10 lg:p-12 border border-[#374151] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-medium text-[#D4AF37]">
              UN Sustainable Development Goal 9 · Industry, Innovation &amp; Infrastructure
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
              Direct Customization From Single Earrings to Full Sarees—Zero Middlemen
            </h2>
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-2xl">
              Whether you commission a tiny hand-painted earring or a ceremonial handloom saree, rural craftspeople across 18 Indian states receive 100% of their direct handcrafting wage with no broker markups.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={onOpenSdg9}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#C29D28] text-[#1F2937] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Read Full SDG 9 Impact</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
