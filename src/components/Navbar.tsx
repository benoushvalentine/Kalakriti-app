import React, { useState } from "react";
import { Menu, X, Mic } from "lucide-react";

export type AppMode = "customer" | "artisan";
export type ActiveTab = "explore" | "studio" | "orders" | "bridge" | "sdg9";

interface NavbarProps {
  mode: AppMode;
  activeTab: ActiveTab;
  incomingCount: number;
  activeOrdersCount: number;
  onNavigate: (tab: ActiveTab) => void;
  onModeChange: (mode: AppMode) => void;
  onOpenVoiceMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  activeTab,
  incomingCount,
  activeOrdersCount,
  onNavigate,
  onModeChange,
  onOpenVoiceMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string; badge?: number }[] = [
    { id: "explore", label: "Explore Crafts" },
    { id: "studio", label: "AI Design Studio" },
    {
      id: "orders",
      label: "Order History",
      badge: activeOrdersCount > 0 ? activeOrdersCount : undefined,
    },
    {
      id: "bridge",
      label: "Artisan Bridge",
      badge: incomingCount > 0 ? incomingCount : undefined,
    },
    { id: "sdg9", label: "SDG 9 Impact" },
  ];

  const handleLinkClick = (id: ActiveTab) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DCD0]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand Wordmark + Tagline */}
        <button
          type="button"
          onClick={() => handleLinkClick("explore")}
          className="flex flex-col items-start text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
        >
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#8B2635] leading-none whitespace-nowrap">
            KalaKriti
          </span>
          <span className="hidden xl:block text-[11px] font-medium text-[#6B5E51] tracking-wide mt-0.5 whitespace-nowrap">
            Indian Heritage, Customized For You
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Text Navigation + Voice & Translate Trigger */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B2635] ${
                  isActive
                    ? "text-[#8B2635]"
                    : "text-[#1F2937]/75 hover:text-[#8B2635]"
                }`}
              >
                {item.label}
                {item.badge !== undefined && (
                  <span className="ml-1 font-mono text-xs tabular-nums text-[#8B2635] font-semibold">
                    ({item.badge})
                  </span>
                )}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#8B2635]" />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenVoiceMode}
            className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-[#8B2635] hover:text-[#6D1C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mic className="w-4 h-4 text-[#A6831E]" />
            <span>Voice &amp; Translate</span>
          </button>
        </nav>

        {/* Zone 3: Mode Switcher Toggle + Mobile Voice & Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenVoiceMode}
            aria-label="Open Voice and Translation Mode"
            className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1F2937] text-[#FAF7F2] text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Mic className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">Voice</span>
          </button>

          <div
            role="group"
            aria-label="Application Mode Switcher"
            className="inline-flex items-center p-1 rounded-lg bg-[#EDE5D8] border border-[#DFD4C3]"
          >
            <button
              type="button"
              onClick={() => onModeChange("customer")}
              className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                mode === "customer"
                  ? "bg-[#8B2635] text-white shadow-xs"
                  : "text-[#1F2937]/75 hover:text-[#1F2937]"
              }`}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => onModeChange("artisan")}
              className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                mode === "artisan"
                  ? "bg-[#8B2635] text-white shadow-xs"
                  : "text-[#1F2937]/75 hover:text-[#1F2937]"
              }`}
            >
              <span>Artisan</span>
              {incomingCount > 0 && (
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    mode === "artisan" ? "text-[#F5DC8B]" : "text-[#8B2635]"
                  }`}
                >
                  {incomingCount}
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 rounded-lg text-[#1F2937] hover:bg-[#EDE5D8] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5DCD0] bg-[#FAF7F2] px-4 py-3 space-y-1">
          <p className="text-xs text-[#6B5E51] pb-2 border-b border-[#E5DCD0]">
            Indian Heritage, Customized For You
          </p>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                  isActive
                    ? "bg-[#8B2635]/10 text-[#8B2635]"
                    : "text-[#1F2937] hover:bg-[#EDE5D8]/60"
                }`}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="font-mono text-xs tabular-nums text-[#8B2635]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenVoiceMode();
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#8B2635] hover:bg-[#EDE5D8]/60 flex items-center gap-2"
          >
            <Mic className="w-4 h-4 text-[#A6831E]" />
            <span>Voice &amp; Translation Mode</span>
          </button>
        </div>
      )}
    </header>
  );
};
