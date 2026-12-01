import React, { useState, useEffect } from "react";
import { X, ZoomIn, ZoomOut, ArrowRight, MapPin, Clock, Award, Languages } from "lucide-react";
import { ArtForm, CraftSampleProduct } from "../data/crafts";
import { CraftSwatchVisual } from "./CraftSwatchVisual";

interface CraftDetailModalProps {
  craft: ArtForm | null;
  onClose: () => void;
  onCustomize: (craft: ArtForm, sample?: CraftSampleProduct) => void;
}

export const CraftDetailModal: React.FC<CraftDetailModalProps> = ({
  craft,
  onClose,
  onCustomize,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [craft?.id]);

  useEffect(() => {
    if (!craft) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [craft, onClose]);

  if (!craft) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2937]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="craft-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-xl border border-[#DFD4C3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close craft details"
          className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-[#FAF7F2]/90 border border-[#E5DCD0] text-[#1F2937] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: High-res Stitch & Technique Close-Up */}
          <div className="lg:col-span-5 bg-[#EFE8DC] flex flex-col">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[300px] lg:flex-1 overflow-hidden bg-[#E7DEC9]">
              <CraftSwatchVisual
                craft={craft}
                zoomed={zoomed}
                onClick={() => setZoomed((z) => !z)}
                className="w-full h-full object-cover cursor-zoom-in"
              />

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FAF7F2]/95 border border-[#DFD4C3] text-xs font-medium text-[#1F2937] hover:bg-white transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                <span>{zoomed ? "Reset Zoom" : "Inspect Stitch Detail"}</span>
              </button>
            </div>

            <div className="p-5 border-t border-[#E5DCD0] bg-[#F3EDE2] space-y-2 text-xs text-[#4B5563]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#1F2937]">Master Artisan Lead</span>
                <span className="text-right">{craft.masterArtisanName}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#1F2937]">Village Cluster</span>
                <span className="text-right">{craft.artisanVillage}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#1F2937] flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-[#8B2635]" />
                  <span>Artisan Language</span>
                </span>
                <span className="font-medium text-[#8B2635]">
                  {craft.primaryLanguage} (AI Auto-Translated)
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#1F2937]">Recommended Base</span>
                <span className="text-right">{craft.recommendedFabrics.slice(0, 2).join(", ")}</span>
              </div>
            </div>
          </div>

          {/* Right: Cultural Origin, Technique, Samples & Primary CTA */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8B2635]">
                <span>{craft.state}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#525866]">{craft.giStatus}</span>
              </div>

              <div>
                <h2
                  id="craft-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#1F2937] text-balance"
                >
                  {craft.name}
                </h2>
                <p className="text-sm text-[#525866] mt-1.5">{craft.shortDesc}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#E5DCD0]">
                <div>
                  <p className="text-xs text-[#6B5E51] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#8B2635]" />
                    <span>Artisan Guild</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1F2937]">
                    {craft.state}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B5E51] flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#A6831E]" />
                    <span>Pricing</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1F2937]">
                    After Selection
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B5E51] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8B2635]" />
                    <span>Middleman Fee</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1F2937] font-mono tabular-nums">
                    0% Direct
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[#1F2937]">
                  Cultural Origin & Heritage
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  {craft.culturalOrigin}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[#1F2937]">
                  Stitch & Technique Close-Up
                </h3>
                <p className="text-xs text-[#8B2635] font-medium mt-0.5">
                  Signature Motifs: {craft.motifSignature}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#374151]">
                  {craft.stitchDetails.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Artisan Sample Inspirations (No Upfront Prices) */}
              <div>
                <h3 className="font-display text-base font-semibold text-[#1F2937]">
                  Style Inspirations (Customize on 32+ Items: Jewelry, Denim, Western &amp; Ethnic)
                </h3>
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {craft.samples.map((sample) => (
                    <button
                      key={sample.title}
                      type="button"
                      onClick={() => onCustomize(craft, sample)}
                      className="text-left p-3 rounded-lg bg-white border border-[#E5DCD0] hover:border-[#8B2635] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-xs font-semibold text-[#1F2937] group-hover:text-[#8B2635] transition-colors">
                          <span
                            className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: sample.fabricHex }}
                          />
                          <span className="truncate">{sample.title}</span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#8B2635] shrink-0">
                          Customize →
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#525866]">
                        {sample.garment} · {sample.placement} · {sample.note}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5DCD0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="text-xs text-[#525866]">
                Price is calculated only after you choose &amp; confirm your item and art placement
              </div>
              <button
                type="button"
                onClick={() => onCustomize(craft)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Customize Any Item with this Art</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
