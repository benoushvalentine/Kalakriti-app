import React, { useEffect } from "react";
import { X, Globe2, Languages, ArrowRight, ShieldCheck, Factory } from "lucide-react";

interface Sdg9ModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchStudio: () => void;
}

export const Sdg9Modal: React.FC<Sdg9ModalProps> = ({
  open,
  onClose,
  onLaunchStudio,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2937]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sdg9-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-xl border border-[#DFD4C3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 bg-[#1F2937] text-[#FAF7F2] border-b border-[#374151] flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#D4AF37]">
              United Nations Sustainable Development Goal 9
            </p>
            <h2
              id="sdg9-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white text-balance"
            >
              Industry, Innovation &amp; Resilient Rural Craft Infrastructure
            </h2>
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-2xl">
              How KalaKriti transforms fragmented, broker-controlled handloom supply chains into an inclusive pan-India digital marketplace.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SDG 9 modal"
            className="p-2 rounded-lg text-[#D1D5DB] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* 3 Core SDG 9 Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg border border-[#E5DCD0] p-4 space-y-2">
              <Factory className="w-5 h-5 text-[#8B2635]" />
              <h3 className="font-display text-base font-bold text-[#1F2937]">
                Target 9.3 · Value Chain Access
              </h3>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Links rural artisans and micro-entrepreneurs across 18 Indian states directly to custom jewelry, denim, western, and ethnic shoppers with 0% middleman commission.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#E5DCD0] p-4 space-y-2">
              <Languages className="w-5 h-5 text-[#A6831E]" />
              <h3 className="font-display text-base font-bold text-[#1F2937]">
                Target 9.b · Inclusive AI Tech
              </h3>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Real-time AI translation across 14 Indian languages and regional voice instructions remove literacy and language barriers between states.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-[#E5DCD0] p-4 space-y-2">
              <Globe2 className="w-5 h-5 text-[#8B2635]" />
              <h3 className="font-display text-base font-bold text-[#1F2937]">
                Zero Overproduction Waste
              </h3>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Every piece—from a single hand-painted earring to a handloom saree—is previewed via Virtual Try-On and crafted strictly to order.
              </p>
            </div>
          </div>

          {/* Value Distribution Comparison Table */}
          <div className="bg-white rounded-xl border border-[#E5DCD0] overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F3EDE2] border-b border-[#E5DCD0] flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-[#1F2937]">
                Where Every ₹100 Paid Directly Goes
              </h3>
              <span className="text-xs text-[#6B5E51]">Verified Direct Craft Share</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F0E9DE] text-[#6B5E51]">
                    <th className="px-5 py-3 font-semibold">Supply Chain Stakeholder</th>
                    <th className="px-5 py-3 font-semibold text-right">Traditional Broker Chain</th>
                    <th className="px-5 py-3 font-semibold text-right text-[#8B2635]">
                      KalaKriti Direct Bridge
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E9DE] text-[#1F2937]">
                  <tr>
                    <td className="px-5 py-3 font-medium">Rural Master Artisan Wage</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#6B5E51]">
                      ₹24 (24%)
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-bold tabular-nums text-[#244D3D]">
                      ₹68 (68%)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium">Base Materials, Threads &amp; Natural Dyes</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#6B5E51]">
                      ₹22 (22%)
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold tabular-nums">
                      ₹32 (32%)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3 font-medium">Middlemen, Traders &amp; Retail Markups</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-[#8B2635]">
                      ₹54 (54%)
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-bold tabular-nums text-[#244D3D]">
                      ₹0 (0%)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#525866]">
              <ShieldCheck className="w-4 h-4 text-[#8B2635] shrink-0" />
              <span>Supporting GI-tagged rural craft clusters across North, South, East, West &amp; Northeast India</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLaunchStudio();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Commission a Craft Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
