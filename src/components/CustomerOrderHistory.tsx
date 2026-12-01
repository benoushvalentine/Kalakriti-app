import React from "react";
import {
  MessageSquare,
  MapPin,
  Clock,
  CheckCircle2,
  Circle,
  Sparkles,
  Languages,
  ArrowRight,
} from "lucide-react";
import { ART_FORMS, ArtisanOrder, ChatMessage } from "../data/crafts";
import { GarmentPreviewCanvas } from "./GarmentPreviewCanvas";

interface CustomerOrderHistoryProps {
  orders: ArtisanOrder[];
  messagesByOrder: Record<string, ChatMessage[]>;
  onOpenChat: (order: ArtisanOrder) => void;
  onStartNewDesign: () => void;
}

const PROGRESS_LABELS = [
  "Raw Fabric Ready",
  "Handcrafting in Progress",
  "Ready to Ship",
];

export const CustomerOrderHistory: React.FC<CustomerOrderHistoryProps> = ({
  orders,
  messagesByOrder,
  onOpenChat,
  onStartNewDesign,
}) => {
  const visibleOrders = orders;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
      <div className="border-b border-[#E5DCD0] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#8B2635]">
            Customer Mode · Direct Commission Tracking
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1F2937] mt-1">
            My Order History &amp; Artisan Chat
          </h1>
          <p className="text-sm text-[#525866] mt-2 max-w-2xl">
            Shared demo customer profiles. Track crafting milestones and message the workshop; prepared translations support English, Hindi and Tamil.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNewDesign}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Create New Custom Design</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="rounded-xl bg-white border border-[#E5DCD0] p-12 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-[#8B2635]/60 mx-auto" />
          <h2 className="font-display text-xl font-semibold text-[#1F2937]">
            No custom orders placed yet
          </h2>
          <p className="text-sm text-[#525866] max-w-md mx-auto">
            Customize an earring, necklace, nose ring, T-shirt, jeans, denim skirt, kurti, or saree in the AI Design Studio to connect directly with an Indian artisan.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleOrders.map((order) => {
            const craft = ART_FORMS.find((c) => c.id === order.craftId) ?? ART_FORMS[0];
            const msgCount = (messagesByOrder[order.id] ?? []).length;

            return (
              <article
                key={order.id}
                className="bg-white rounded-xl border border-[#E5DCD0] p-6 space-y-5"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  <div className="flex items-start gap-4 min-w-0">
                    <GarmentPreviewCanvas
                      garmentType={order.garmentType}
                      fabricHex={order.fabricColorHex}
                      craftId={order.craftId}
                      placement={order.placement}
                      {...order.preview}
                                  compact
                    />
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5E51]">
                        <span className="font-mono font-semibold text-[#8B2635] break-all">
                          {order.id}
                        </span>
                        <span>·</span>
                        <span>{Number.isNaN(Date.parse(order.createdAt)) ? order.createdAt : new Date(order.createdAt).toLocaleString("en-IN")}</span>
                        <span>·</span>
                        <span className="font-semibold text-[#1F2937]">
                          {order.status === "active"
                            ? `Active — ${PROGRESS_LABELS[order.progressStep]}`
                            : order.status === "declined" ? "Request declined — create another design" : "Awaiting Artisan Confirmation"}
                        </span>
                      </div>

                      <h2 className="font-display text-xl font-bold text-[#1F2937]">
                        {order.fabricColorName} {order.garmentType} · {craft.name}
                      </h2>

                      <p className="text-xs text-[#525866]">
                        Motif Placement: <strong className="text-[#1F2937]">{order.placement}</strong>{" "}
                        · Artisan Cluster:{" "}
                        <strong className="text-[#1F2937]">
                          {order.artisanName} ({order.artisanVillage}, {craft.state})
                        </strong>
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#525866] pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#8B2635]" />
                          <span>Delivery: {order.customerCity}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#A6831E]" />
                          <span className="tabular-nums">{order.estimatedDays}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#8B2635] font-medium">
                          <Languages className="w-3.5 h-3.5" />
                          <span>
                            {order.customerLanguage} ↔ {order.artisanLanguage} Translation
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Price & Real-Time Chat CTA */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 shrink-0">
                    <div className="lg:text-right">
                      <span className="block text-[11px] text-[#6B5E51]">
                        Quoted Total (0% Middleman Fee)
                      </span>
                      <span className="font-mono text-xl font-bold text-[#1F2937] tabular-nums">
                        ₹{order.totalPrice.toLocaleString("en-IN")}
                      </span>
                      <span className="block text-[11px] text-[#8B2635] font-mono tabular-nums">
                        ₹{order.artisanWage.toLocaleString("en-IN")} direct to artisan
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenChat(order)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#8B2635] hover:bg-[#6D1C28] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        Chat with Artisan {msgCount > 0 ? `(${msgCount})` : ""}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Live 3-Step Handcrafting Progress Bar */}
                {order.status === "active" && (
                  <div className="pt-4 border-t border-[#F0E9DE]">
                    <p className="text-xs font-semibold text-[#374151] mb-3">
                      Live Crafting Progress (Synced with Artisan Workshop)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PROGRESS_LABELS.map((label, idx) => {
                        const completed = idx <= order.progressStep;
                        return (
                          <div
                            key={label}
                            className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs font-medium ${
                              completed
                                ? "bg-[#FDF8F4] border-[#8B2635]/40 text-[#1F2937]"
                                : "bg-[#FAF7F2] border-[#E5DCD0] text-[#6B5E51]"
                            }`}
                          >
                            {completed ? (
                              <CheckCircle2 className="w-4 h-4 text-[#8B2635] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#C4B7A6] shrink-0" />
                            )}
                            <span>
                              {idx + 1}. {label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
