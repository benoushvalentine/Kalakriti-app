import React, { useState, useMemo } from "react";
import { MapPin, ArrowRight, RotateCcw, Languages, Clock } from "lucide-react";
import { ART_FORMS, ArtForm } from "../data/crafts";
import { CraftSwatchVisual } from "./CraftSwatchVisual";

interface IndiaCraftMapProps {
  selectedState: string | null;
  activeRegionZone: "All" | "Featured" | "North" | "South" | "East" | "West" | "Northeast";
  onSelectState: (state: string | null) => void;
  onInspectCraft: (craft: ArtForm) => void;
  onCustomizeCraft: (craft: ArtForm) => void;
}

interface StateMapGeometry {
  state: string;
  shortCode: string;
  path: string;
  pinX: number;
  pinY: number;
  labelX: number;
  labelY: number;
}

// 18 Linked Indian Craft States covering all 24 KalaKriti Heritage Crafts
const STATE_GEOMETRIES: StateMapGeometry[] = [
  {
    state: "Jammu & Kashmir",
    shortCode: "J&K",
    path: "M154 34 L196 24 L232 42 L248 74 L224 108 L194 118 L168 108 L148 84 L144 56 Z",
    pinX: 192,
    pinY: 74,
    labelX: 192,
    labelY: 96,
  },
  {
    state: "Himachal Pradesh",
    shortCode: "HP",
    path: "M176 110 L220 108 L228 142 L192 148 L178 134 Z",
    pinX: 202,
    pinY: 126,
    labelX: 202,
    labelY: 141,
  },
  {
    state: "Punjab",
    shortCode: "PB",
    path: "M148 110 L176 112 L186 138 L168 164 L138 158 L134 132 Z",
    pinX: 160,
    pinY: 138,
    labelX: 160,
    labelY: 152,
  },
  {
    state: "Rajasthan",
    shortCode: "RJ",
    path: "M136 160 L176 166 L204 202 L192 254 L148 268 L104 252 L82 214 L106 176 Z",
    pinX: 146,
    pinY: 214,
    labelX: 146,
    labelY: 234,
  },
  {
    state: "Uttar Pradesh",
    shortCode: "UP",
    path: "M196 154 L238 162 L292 194 L302 232 L264 248 L218 242 L198 206 Z",
    pinX: 248,
    pinY: 204,
    labelX: 248,
    labelY: 222,
  },
  {
    state: "Bihar",
    shortCode: "BR",
    path: "M294 196 L354 204 L356 244 L304 248 L294 230 Z",
    pinX: 326,
    pinY: 222,
    labelX: 326,
    labelY: 238,
  },
  {
    state: "Assam",
    shortCode: "AS",
    path: "M418 198 L478 178 L508 192 L494 218 L452 224 L424 232 L408 216 Z",
    pinX: 458,
    pinY: 204,
    labelX: 458,
    labelY: 220,
  },
  {
    state: "Manipur",
    shortCode: "MN",
    path: "M478 222 L506 218 L512 248 L488 262 L472 244 Z",
    pinX: 492,
    pinY: 238,
    labelX: 492,
    labelY: 253,
  },
  {
    state: "West Bengal",
    shortCode: "WB",
    path: "M356 206 L386 196 L396 220 L388 264 L366 296 L342 284 L344 246 Z",
    pinX: 366,
    pinY: 254,
    labelX: 366,
    labelY: 272,
  },
  {
    state: "Gujarat",
    shortCode: "GJ",
    path: "M78 258 L138 266 L154 302 L134 338 L108 332 L96 312 L68 318 L54 292 L64 274 Z",
    pinX: 106,
    pinY: 294,
    labelX: 106,
    labelY: 312,
  },
  {
    state: "Madhya Pradesh",
    shortCode: "MP",
    path: "M154 268 L218 244 L276 250 L282 296 L252 332 L212 320 L154 302 Z",
    pinX: 218,
    pinY: 288,
    labelX: 218,
    labelY: 306,
  },
  {
    state: "Odisha",
    shortCode: "OD",
    path: "M296 292 L346 286 L360 314 L328 358 L288 352 L280 318 Z",
    pinX: 318,
    pinY: 320,
    labelX: 318,
    labelY: 338,
  },
  {
    state: "Maharashtra",
    shortCode: "MH",
    path: "M138 338 L216 322 L252 346 L236 392 L176 414 L144 416 L130 374 Z",
    pinX: 184,
    pinY: 368,
    labelX: 184,
    labelY: 386,
  },
  {
    state: "Telangana",
    shortCode: "TS",
    path: "M236 368 L280 364 L288 408 L254 432 L222 414 Z",
    pinX: 254,
    pinY: 396,
    labelX: 254,
    labelY: 413,
  },
  {
    state: "Andhra Pradesh",
    shortCode: "AP",
    path: "M228 432 L256 432 L288 408 L314 364 L326 370 L290 448 L266 492 L222 490 Z",
    pinX: 264,
    pinY: 454,
    labelX: 264,
    labelY: 472,
  },
  {
    state: "Karnataka",
    shortCode: "KA",
    path: "M154 418 L218 416 L228 456 L216 502 L182 510 L158 474 Z",
    pinX: 190,
    pinY: 462,
    labelX: 190,
    labelY: 480,
  },
  {
    state: "Kerala",
    shortCode: "KL",
    path: "M168 506 L192 514 L204 568 L192 590 L174 566 L164 532 Z",
    pinX: 184,
    pinY: 546,
    labelX: 170,
    labelY: 562,
  },
  {
    state: "Tamil Nadu",
    shortCode: "TN",
    path: "M214 500 L264 494 L256 544 L224 588 L204 584 L196 534 Z",
    pinX: 230,
    pinY: 538,
    labelX: 230,
    labelY: 556,
  },
];

const CONTEXT_LANDMASS_PATHS = [
  "M278 248 L342 252 L340 286 L296 292 L280 318 L278 288 Z",
  "M412 196 L464 154 L526 172 L520 212 L478 178 Z",
];

export const IndiaCraftMap: React.FC<IndiaCraftMapProps> = ({
  selectedState,
  activeRegionZone,
  onSelectState,
  onInspectCraft,
  onCustomizeCraft,
}) => {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const craftsByState = useMemo(() => {
    const map: Record<string, ArtForm[]> = {};
    for (const craft of ART_FORMS) {
      if (!map[craft.state]) map[craft.state] = [];
      map[craft.state].push(craft);
    }
    return map;
  }, []);

  const spotlightStateName = hoveredState || selectedState || "Tamil Nadu";
  const spotlightCrafts = craftsByState[spotlightStateName] ?? [ART_FORMS[2]];
  const spotlightCraft = spotlightCrafts[0];

  const isRegionHighlighted = (stateCrafts: ArtForm[]) => {
    if (selectedState) return stateCrafts.some((c) => c.state === selectedState);
    if (activeRegionZone === "All") return true;
    if (activeRegionZone === "Featured") return stateCrafts.some((c) => c.featured);
    return stateCrafts.some((c) => c.regionZone === activeRegionZone);
  };

  return (
    <section
      aria-label="Interactive Pan-India Craft Atlas"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-white rounded-xl border border-[#E5DCD0] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E5DCD0] bg-[#FCFBF8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#8B2635]">
              Interactive Regional Craft Atlas · 18 Indian States · 24 Traditional Crafts
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] mt-0.5">
              Click Any State to Filter Regional Art Forms
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-4 text-[#525866]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#E6D5B8] border border-[#B79B6D]" />
                <span>Linked State</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#8B2635]" />
                <span>Selected</span>
              </span>
            </div>

            {selectedState && (
              <button
                type="button"
                onClick={() => onSelectState(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Show All States</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Interactive SVG Atlas of India */}
          <div className="lg:col-span-7 p-4 sm:p-6 bg-gradient-to-b from-[#FAF7F2] to-[#F3EDE2]/70 border-b lg:border-b-0 lg:border-r border-[#E5DCD0] flex flex-col items-center justify-center">
            <svg
              viewBox="30 12 520 596"
              className="w-full max-w-[500px] h-auto select-none"
              role="img"
              aria-label="Interactive map of 18 Indian heritage craft states"
            >
              <g stroke="#DFD4C3" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.7">
                <line x1="40" y1="160" x2="540" y2="160" />
                <line x1="40" y1="310" x2="540" y2="310" />
                <line x1="40" y1="460" x2="540" y2="460" />
                <line x1="190" y1="20" x2="190" y2="595" />
                <line x1="340" y1="20" x2="340" y2="595" />
              </g>

              <g>
                {CONTEXT_LANDMASS_PATHS.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="#EFE9DE"
                    stroke="#D8CCBA"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              <g>
                {STATE_GEOMETRIES.map((geo) => {
                  const stateCrafts = craftsByState[geo.state];
                  if (!stateCrafts || stateCrafts.length === 0) return null;

                  const isSelected = selectedState === geo.state;
                  const isHovered = hoveredState === geo.state;
                  const inActiveRegion = isRegionHighlighted(stateCrafts);

                  const fill = isSelected
                    ? "#8B2635"
                    : isHovered
                      ? "#B83B4B"
                      : inActiveRegion
                        ? "#E6D5B8"
                        : "#EFE9DE";

                  const stroke = isSelected
                    ? "#D4AF37"
                    : isHovered
                      ? "#8B2635"
                      : inActiveRegion
                        ? "#B79B6D"
                        : "#D8CCBA";

                  return (
                    <g
                      key={geo.state}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`Filter crafts by ${geo.state} (${stateCrafts.length} crafts)`}
                      onClick={() => onSelectState(isSelected ? null : geo.state)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectState(isSelected ? null : geo.state);
                        }
                      }}
                      onMouseEnter={() => setHoveredState(geo.state)}
                      onMouseLeave={() => setHoveredState(null)}
                      onFocus={() => setHoveredState(geo.state)}
                      onBlur={() => setHoveredState(null)}
                      className="cursor-pointer focus:outline-none"
                    >
                      <path
                        d={geo.path}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected || isHovered ? 2.2 : 1.3}
                        strokeLinejoin="round"
                        className="transition-colors duration-150"
                      />
                      <circle
                        cx={geo.pinX}
                        cy={geo.pinY}
                        r={isSelected ? 6 : isHovered ? 5.5 : 4.2}
                        fill={isSelected ? "#D4AF37" : isHovered ? "#FAF7F2" : "#8B2635"}
                        stroke="#FAF7F2"
                        strokeWidth="1.5"
                      />
                      <text
                        x={geo.labelX}
                        y={geo.labelY}
                        textAnchor="middle"
                        className="font-mono text-[9.5px] font-semibold pointer-events-none select-none"
                        fill={isSelected || isHovered ? "#FFFFFF" : "#3E3228"}
                      >
                        {geo.shortCode}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Right: State Spotlight + Dropdown & Clickable State Index */}
          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5 bg-white">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#8B2635] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {spotlightCraft.state} ({spotlightCrafts.length}{" "}
                    {spotlightCrafts.length === 1 ? "craft" : "crafts"})
                  </span>
                </span>
                <span className="font-medium text-[#525866]">
                  Price after customization
                </span>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E5DCD0] bg-[#FAF7F2]">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFE8DC]">
                  <CraftSwatchVisual
                    craft={spotlightCraft}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1F2937]">
                      {spotlightCraft.name}
                    </h3>
                    <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                      {spotlightCraft.shortDesc}
                    </p>
                    {spotlightCrafts.length > 1 && (
                      <p className="text-[11px] font-medium text-[#8B2635] mt-1">
                        Also in {spotlightCraft.state}:{" "}
                        {spotlightCrafts
                          .slice(1)
                          .map((c) => c.name)
                          .join(", ")}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5DCD0] text-xs text-[#525866]">
                    <div className="flex items-center gap-1.5">
                      <Languages className="w-3.5 h-3.5 text-[#8B2635] shrink-0" />
                      <span className="truncate">{spotlightCraft.primaryLanguage}</span>
                    </div>
                    <div className="flex items-center gap-1.5 justify-end font-mono tabular-nums text-[#1F2937] font-semibold">
                      <Clock className="w-3.5 h-3.5 text-[#A6831E] shrink-0" />
                      <span>{spotlightCraft.daysLabel}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onInspectCraft(spotlightCraft)}
                      className="flex-1 px-3 py-2 rounded-lg bg-white hover:bg-[#F3EDE2] border border-[#D8CCBA] text-xs font-semibold text-[#1F2937] transition-colors cursor-pointer"
                    >
                      Stitch &amp; Samples
                    </button>
                    <button
                      type="button"
                      onClick={() => onCustomizeCraft(spotlightCraft)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Customize</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* State Dropdown + Compact 18-State Grid */}
            <div className="space-y-3 pt-4 border-t border-[#E5DCD0]">
              <div>
                <label
                  htmlFor="map-state-dropdown"
                  className="block text-xs font-semibold text-[#1F2937] mb-1.5"
                >
                  Quick Select State from Dropdown (No Typing)
                </label>
                <select
                  id="map-state-dropdown"
                  value={selectedState ?? ""}
                  onChange={(e) => onSelectState(e.target.value || null)}
                  className="w-full px-3 py-2 rounded-lg bg-[#FAF7F2] border border-[#D8CCBA] text-xs font-medium text-[#1F2937] focus:outline-none focus:border-[#8B2635]"
                >
                  <option value="">All 18 Linked Indian States (24 Crafts)</option>
                  {STATE_GEOMETRIES.map((geo) => {
                    const count = (craftsByState[geo.state] ?? []).length;
                    return (
                      <option key={geo.state} value={geo.state}>
                        {geo.state} ({count} {count === 1 ? "craft" : "crafts"})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-[168px] overflow-y-auto pr-0.5">
                {STATE_GEOMETRIES.map((geo) => {
                  const active = selectedState === geo.state;
                  const count = (craftsByState[geo.state] ?? []).length;
                  return (
                    <button
                      key={geo.state}
                      type="button"
                      onClick={() => onSelectState(active ? null : geo.state)}
                      onMouseEnter={() => setHoveredState(geo.state)}
                      onMouseLeave={() => setHoveredState(null)}
                      className={`px-2 py-1.5 rounded-md text-left text-[11px] transition-colors flex items-center justify-between gap-1 cursor-pointer border ${
                        active
                          ? "bg-[#8B2635] text-white border-[#8B2635] font-semibold"
                          : "bg-[#FAF7F2] text-[#1F2937] border-[#EBE3D6] hover:border-[#8B2635]/50"
                      }`}
                    >
                      <span className="truncate">{geo.state}</span>
                      <span
                        className={`font-mono text-[10px] shrink-0 ${
                          active ? "text-[#F5DC8B]" : "text-[#8B2635]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
