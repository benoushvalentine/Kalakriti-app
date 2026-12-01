import React, { useState, useId } from "react";
import { ArtForm } from "../data/crafts";

interface CraftSwatchVisualProps {
  craft: ArtForm;
  className?: string;
  zoomed?: boolean;
  onClick?: () => void;
}

export const CraftSwatchVisual: React.FC<CraftSwatchVisualProps> = ({
  craft,
  className = "w-full h-full object-cover",
  zoomed = false,
  onClick,
}) => {
  const [imgError, setImgError] = useState(false);
  const uid = useId().replace(/:/g, "");

  if (craft.image && !imgError) {
    return (
      <img
        src={craft.image}
        alt={`${craft.name} heritage textile from ${craft.state}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        onClick={onClick}
        className={`${className} transition-transform duration-300 ${
          zoomed ? "scale-150 cursor-zoom-out" : ""
        }`}
      />
    );
  }

  const [baseColor, accentColor, highlightColor] = craft.swatchPalette;
  const patId = `swatch-pat-${uid}`;
  const grainId = `swatch-grain-${uid}`;

  const renderPattern = () => {
    switch (craft.swatchPatternStyle) {
      case "kantha":
        return (
          <pattern id={patId} width="52" height="52" patternUnits="userSpaceOnUse">
            <path
              d="M0 10 Q13 4 26 10 T52 10 M0 22 Q13 16 26 22 T52 22 M0 34 Q13 28 26 34 T52 34 M0 46 Q13 40 26 46 T52 46"
              fill="none"
              stroke={accentColor}
              strokeWidth="1.8"
              strokeDasharray="5 3.5"
              opacity="0.88"
            />
            <circle cx="26" cy="26" r="9" fill="none" stroke={highlightColor} strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="26" cy="26" r="3" fill={highlightColor} />
          </pattern>
        );
      case "ikat":
        return (
          <pattern id={patId} width="48" height="48" patternUnits="userSpaceOnUse">
            <polygon points="24,4 44,24 24,44 4,24" fill="none" stroke={accentColor} strokeWidth="2.4" />
            <polygon points="24,11 37,24 24,37 11,24" fill="none" stroke={highlightColor} strokeWidth="1.6" strokeDasharray="3 1.5" />
            <rect x="20" y="20" width="8" height="8" transform="rotate(45 24 24)" fill={accentColor} opacity="0.85" />
            <path d="M0 0 L8 8 M48 0 L40 8 M0 48 L8 40 M48 48 L40 40" stroke={highlightColor} strokeWidth="1.5" />
          </pattern>
        );
      case "phulkari":
        return (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <polygon points="22,2 42,22 22,42 2,22" fill={accentColor} fillOpacity="0.32" stroke={highlightColor} strokeWidth="1.8" />
            <path d="M22 6 L22 38 M6 22 L38 22" stroke={highlightColor} strokeWidth="1.4" />
            <polygon points="22,12 32,22 22,32 12,22" fill={accentColor} stroke={highlightColor} strokeWidth="1.2" />
          </pattern>
        );
      case "kasavu":
        return (
          <pattern id={patId} width="60" height="60" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="60" height="60" fill={baseColor} />
            <line x1="0" y1="42" x2="60" y2="42" stroke={accentColor} strokeWidth="6" />
            <line x1="0" y1="49" x2="60" y2="49" stroke={highlightColor} strokeWidth="2" />
            <line x1="0" y1="54" x2="60" y2="54" stroke={accentColor} strokeWidth="2.5" />
            <path d="M6 34 L12 26 L18 34 L24 26 L30 34 L36 26 L42 34 L48 26 L54 34" fill="none" stroke={accentColor} strokeWidth="1.6" />
          </pattern>
        );
      case "block":
        return (
          <pattern id={patId} width="54" height="54" patternUnits="userSpaceOnUse">
            <circle cx="27" cy="27" r="14" fill="none" stroke={highlightColor} strokeWidth="1.4" strokeDasharray="3 2.5" />
            <path
              d="M27 12 C32 18, 32 24, 27 27 C22 24, 22 18, 27 12 Z M27 42 C32 36, 32 30, 27 27 C22 30, 22 36, 27 42 Z M12 27 C18 22, 24 22, 27 27 C24 32, 18 32, 12 27 Z M42 27 C36 22, 30 22, 27 27 C30 32, 36 32, 42 27 Z"
              fill={accentColor}
              fillOpacity="0.82"
              stroke={highlightColor}
              strokeWidth="0.9"
            />
            <circle cx="27" cy="27" r="3.5" fill={highlightColor} />
            <circle cx="6" cy="6" r="2" fill={highlightColor} opacity="0.7" />
            <circle cx="48" cy="48" r="2" fill={highlightColor} opacity="0.7" />
          </pattern>
        );
      case "bandhani":
        return (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="22" cy="8" r="2.6" fill="none" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="36" cy="22" r="2.6" fill="none" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="22" cy="36" r="2.6" fill="none" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="8" cy="22" r="2.6" fill="none" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="22" cy="22" r="3.2" fill={highlightColor} stroke={accentColor} strokeWidth="1.5" />
            <circle cx="15" cy="15" r="1.6" fill={accentColor} />
            <circle cx="29" cy="15" r="1.6" fill={accentColor} />
            <circle cx="15" cy="29" r="1.6" fill={accentColor} />
            <circle cx="29" cy="29" r="1.6" fill={accentColor} />
          </pattern>
        );
      case "warli":
        return (
          <pattern id={patId} width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M0 6 L56 6 M0 50 L56 50" stroke={accentColor} strokeWidth="1.3" />
            <polygon points="28,16 20,28 36,28" fill="none" stroke={accentColor} strokeWidth="1.5" />
            <polygon points="28,40 20,28 36,28" fill="none" stroke={accentColor} strokeWidth="1.5" />
            <circle cx="28" cy="12" r="2.5" fill={accentColor} />
            <circle cx="10" cy="28" r="2" fill={highlightColor} />
            <circle cx="46" cy="28" r="2" fill={highlightColor} />
            <path d="M4 44 L14 36 L24 44 L34 36 L44 44 L54 36" fill="none" stroke={accentColor} strokeWidth="1.2" />
          </pattern>
        );
      case "toda":
        return (
          <pattern id={patId} width="48" height="48" patternUnits="userSpaceOnUse">
            <line x1="0" y1="8" x2="48" y2="8" stroke={accentColor} strokeWidth="3.5" />
            <line x1="0" y1="40" x2="48" y2="40" stroke={highlightColor} strokeWidth="3.5" />
            <polygon points="12,14 22,24 12,34 2,24" fill={accentColor} />
            <polygon points="36,14 46,24 36,34 26,24" fill={highlightColor} />
            <circle cx="24" cy="24" r="2.2" fill={accentColor} />
          </pattern>
        );
      case "kullu":
        return (
          <pattern id={patId} width="52" height="52" patternUnits="userSpaceOnUse">
            <line x1="0" y1="10" x2="52" y2="10" stroke={accentColor} strokeWidth="3" />
            <line x1="0" y1="42" x2="52" y2="42" stroke={highlightColor} strokeWidth="3" />
            <path d="M0 26 L13 14 L26 26 L39 14 L52 26 L39 38 L26 26 L13 38 Z" fill={accentColor} fillOpacity="0.65" stroke={highlightColor} strokeWidth="1.5" />
            <circle cx="13" cy="26" r="2.4" fill={highlightColor} />
            <circle cx="39" cy="26" r="2.4" fill={highlightColor} />
          </pattern>
        );
      default:
        return (
          <pattern id={patId} width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M0 10 L50 10 M0 40 L50 40" stroke={accentColor} strokeWidth="2.5" />
            <path d="M0 25 L12.5 12 L25 25 L37.5 12 L50 25" fill="none" stroke={accentColor} strokeWidth="2" />
            <polygon points="25,18 30,25 25,32 20,25" fill={highlightColor} stroke={accentColor} strokeWidth="1.2" />
            <circle cx="12.5" cy="25" r="2.6" fill={accentColor} />
            <circle cx="37.5" cy="25" r="2.6" fill={accentColor} />
          </pattern>
        );
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative w-full h-full overflow-hidden select-none transition-transform duration-300 ${
        zoomed ? "scale-150 cursor-zoom-out" : ""
      }`}
      style={{ backgroundColor: baseColor }}
      role="img"
      aria-label={`${craft.name} woven textile swatch from ${craft.state}`}
    >
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          {renderPattern()}
          <pattern id={grainId} width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M0 3 L6 3 M3 0 L3 6" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.7" />
          </pattern>
          <linearGradient id={`fold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill={baseColor} />
        <rect width="320" height="240" fill={`url(#${patId})`} />
        <rect width="320" height="240" fill={`url(#${grainId})`} />
        <rect width="320" height="240" fill={`url(#fold-${uid})`} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent flex items-end justify-between text-white">
        <span className="text-[11px] font-medium tracking-wide opacity-95">
          {craft.state} Craft Swatch
        </span>
        <span className="text-[11px] font-mono opacity-85">
          {craft.primaryLanguage}
        </span>
      </div>
    </div>
  );
};
