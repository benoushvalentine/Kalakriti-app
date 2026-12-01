import React, { useId } from "react";
import { CraftId, GarmentType, MotifPlacement } from "../data/crafts";

interface GarmentPreviewCanvasProps {
  garmentType: GarmentType;
  fabricHex: string;
  craftId: CraftId;
  placement: MotifPlacement;
  compact?: boolean;
  photoUrl?: string | null;
  overlayScale?: number;
  overlayOffsetY?: number;
  overlayOffsetX?: number;
  overlayOpacity?: number;
}

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.68;
}

export const GarmentPreviewCanvas: React.FC<GarmentPreviewCanvasProps> = ({
  garmentType,
  fabricHex,
  craftId,
  placement,
  compact = false,
  photoUrl = null,
  overlayScale = 1,
  overlayOffsetY = 0,
  overlayOffsetX = 0,
  overlayOpacity = 0.94,
}) => {
  const uid = useId().replace(/:/g, "");
  const lightFabric = isLightHex(fabricHex);

  const primaryThread =
    craftId === "lucknowi-chikankari"
      ? lightFabric
        ? "#8B7D6B"
        : "#F9F6F0"
      : craftId === "kanjeevaram-silk" ||
          craftId === "banarasi-brocade" ||
          craftId === "paithani-maharashtra" ||
          craftId === "muga-assam" ||
          craftId === "chanderi-mp"
        ? "#E4BE55"
        : craftId === "toda-tamilnadu" || craftId === "moirang-manipur"
          ? lightFabric
            ? "#8B2635"
            : "#F5DC8B"
          : craftId === "warli-maharashtra"
            ? lightFabric
              ? "#252930"
              : "#FAF7F2"
            : lightFabric
              ? "#8B2635"
              : "#E8C77B";

  const secondaryThread =
    craftId === "lucknowi-chikankari"
      ? lightFabric
        ? "#B5A795"
        : "#E8E1D5"
      : craftId === "toda-tamilnadu"
        ? "#252930"
        : craftId === "kutchi-mirror"
          ? "#D94A38"
          : lightFabric
            ? "#244D3D"
            : "#F6E29F";

  const outlineStroke = lightFabric ? "rgba(31, 41, 55, 0.28)" : "rgba(255, 255, 255, 0.24)";

  const renderCraftPattern = () => {
    const patternId = `craft-pat-${uid}`;

    if (craftId === "kashmiri-sozni") {
      return (
        <pattern id={patternId} width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M19 4 C26 4, 30 12, 23 19 C18 24, 12 20, 15 13 C17 9, 21 10, 20 14" fill="none" stroke={primaryThread} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M7 28 Q13 22 19 28 T31 28" fill="none" stroke={secondaryThread} strokeWidth="1.1" />
          <circle cx="9" cy="10" r="1.7" fill={secondaryThread} />
          <circle cx="30" cy="14" r="1.4" fill={primaryThread} />
        </pattern>
      );
    }

    if (craftId === "lucknowi-chikankari") {
      return (
        <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="6" fill="none" stroke={primaryThread} strokeWidth="0.9" strokeDasharray="2 1.5" />
          <circle cx="16" cy="16" r="2" fill={primaryThread} opacity="0.85" />
          <path d="M16 4 L18 9 L16 11 L14 9 Z M16 28 L18 23 L16 21 L14 23 Z M4 16 L9 14 L11 16 L9 18 Z M28 16 L23 14 L21 16 L23 18 Z" fill={secondaryThread} opacity="0.9" />
        </pattern>
      );
    }

    if (
      craftId === "kanjeevaram-silk" ||
      craftId === "paithani-maharashtra" ||
      craftId === "muga-assam" ||
      craftId === "banarasi-brocade" ||
      craftId === "chanderi-mp"
    ) {
      return (
        <pattern id={patternId} width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M0 18 L9 6 L18 18 L27 6 L36 18" fill="none" stroke="#E4BE55" strokeWidth="1.6" />
          <path d="M0 24 L36 24 M0 28 L36 28" stroke="#F6E29F" strokeWidth="1" opacity="0.85" />
          <polygon points="9,12 12,17 9,22 6,17" fill="#E4BE55" opacity="0.85" />
          <polygon points="27,12 30,17 27,22 24,17" fill="#E4BE55" opacity="0.85" />
        </pattern>
      );
    }

    if (craftId === "kutchi-mirror") {
      return (
        <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
          <polygon points="16,3 29,16 16,29 3,16" fill="none" stroke={primaryThread} strokeWidth="1.5" />
          <polygon points="16,7 25,16 16,25 7,16" fill="none" stroke={secondaryThread} strokeWidth="1.2" />
          <circle cx="16" cy="16" r="4" fill="#E8F3F8" stroke={primaryThread} strokeWidth="1.2" />
          <path d="M14 14 L17.5 13.5 L15 17.5 Z" fill="#FFFFFF" opacity="0.95" />
        </pattern>
      );
    }

    if (craftId === "bandhani-gujarat") {
      return (
        <pattern id={patternId} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="5" r="2" fill="none" stroke={primaryThread} strokeWidth="1.4" />
          <circle cx="21" cy="13" r="2" fill="none" stroke={primaryThread} strokeWidth="1.4" />
          <circle cx="13" cy="21" r="2" fill="none" stroke={primaryThread} strokeWidth="1.4" />
          <circle cx="5" cy="13" r="2" fill="none" stroke={primaryThread} strokeWidth="1.4" />
          <circle cx="13" cy="13" r="2.1" fill={secondaryThread} />
        </pattern>
      );
    }

    if (craftId === "warli-maharashtra" || craftId === "gond-mp") {
      return (
        <pattern id={patternId} width="36" height="36" patternUnits="userSpaceOnUse">
          <polygon points="18,7 12,17 24,17" fill="none" stroke={primaryThread} strokeWidth="1.2" />
          <polygon points="18,27 12,17 24,17" fill="none" stroke={primaryThread} strokeWidth="1.2" />
          <circle cx="18" cy="4.5" r="1.8" fill={primaryThread} />
          <path d="M2 31 L10 26 L18 31 L26 26 L34 31" fill="none" stroke={secondaryThread} strokeWidth="1" />
        </pattern>
      );
    }

    if (craftId === "toda-tamilnadu" || craftId === "moirang-manipur" || craftId === "kullu-himachal") {
      return (
        <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
          <line x1="0" y1="6" x2="32" y2="6" stroke={primaryThread} strokeWidth="2.2" />
          <line x1="0" y1="26" x2="32" y2="26" stroke={secondaryThread} strokeWidth="1.8" />
          <polygon points="8,10 15,16 8,22 1,16" fill={primaryThread} />
          <polygon points="24,10 31,16 24,22 17,16" fill={secondaryThread} />
        </pattern>
      );
    }

    if (craftId === "kantha-bengal" || craftId === "ilkal-karnataka") {
      return (
        <pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 8 Q8 4 16 8 T32 8 M0 16 Q8 12 16 16 T32 16 M0 24 Q8 20 16 24 T32 24" fill="none" stroke={primaryThread} strokeWidth="1.3" strokeDasharray="4 2.5" />
          <circle cx="16" cy="16" r="5" fill="none" stroke={secondaryThread} strokeWidth="1.2" strokeDasharray="2 1.5" />
        </pattern>
      );
    }

    if (craftId === "pochampally-telangana" || craftId === "sambalpuri-odisha") {
      return (
        <pattern id={patternId} width="34" height="34" patternUnits="userSpaceOnUse">
          <polygon points="17,3 31,17 17,31 3,17" fill="none" stroke={primaryThread} strokeWidth="1.6" />
          <polygon points="17,9 25,17 17,25 9,17" fill="none" stroke={secondaryThread} strokeWidth="1.2" strokeDasharray="2.5 1.5" />
          <rect x="14.5" y="14.5" width="5" height="5" transform="rotate(45 17 17)" fill={primaryThread} />
        </pattern>
      );
    }

    if (craftId === "phulkari-punjab") {
      return (
        <pattern id={patternId} width="30" height="30" patternUnits="userSpaceOnUse">
          <polygon points="15,2 28,15 15,28 2,15" fill={primaryThread} fillOpacity="0.3" stroke={primaryThread} strokeWidth="1.4" />
          <path d="M15 4 L15 26 M4 15 L26 15" stroke={secondaryThread} strokeWidth="1.2" />
        </pattern>
      );
    }

    if (craftId === "kasavu-kerala") {
      return (
        <pattern id={patternId} width="34" height="34" patternUnits="userSpaceOnUse">
          <line x1="0" y1="11" x2="34" y2="11" stroke="#D4AF37" strokeWidth="3.2" />
          <line x1="0" y1="17" x2="34" y2="17" stroke="#F6E29F" strokeWidth="1.4" />
          <line x1="0" y1="21" x2="34" y2="21" stroke="#D4AF37" strokeWidth="1.6" />
        </pattern>
      );
    }

    if (craftId === "bagru-rajasthan" || craftId === "ajrakh-gujarat") {
      return (
        <pattern id={patternId} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="8.5" fill="none" stroke={primaryThread} strokeWidth="1.1" strokeDasharray="2.5 2" />
          <path d="M18 7 C21 11, 21 15, 18 18 C15 15, 15 11, 18 7 Z M18 29 C21 25, 21 21, 18 18 C15 21, 15 25, 18 29 Z M7 18 C11 15, 15 15, 18 18 C15 21, 11 21, 7 18 Z M29 18 C25 15, 21 15, 18 18 C21 21, 25 21, 29 18 Z" fill={primaryThread} fillOpacity="0.8" />
          <circle cx="18" cy="18" r="2.2" fill={secondaryThread} />
        </pattern>
      );
    }

    // Madhubani & Kalamkari
    return (
      <pattern id={patternId} width="42" height="42" patternUnits="userSpaceOnUse">
        <path d="M0 4 L42 4 M0 7 L42 7" stroke={primaryThread} strokeWidth="1" />
        <path d="M21 13 C26 13, 29 19, 21 29 C13 19, 16 13, 21 13 Z" fill={secondaryThread} fillOpacity="0.45" stroke={primaryThread} strokeWidth="1.2" />
        <path d="M11 23 C15 17, 18 21, 21 29 C24 21, 27 17, 31 23" fill="none" stroke={primaryThread} strokeWidth="1.2" />
        <circle cx="21" cy="20" r="2" fill={primaryThread} />
      </pattern>
    );
  };

  const renderSingleJhumka = (cx: number, cy: number, scale = 1, clipSuffix = "") => {
    const patUrl = `url(#craft-pat-${uid})`;
    const gradUrl = `url(#fabric-grad-${uid})`;
    const cid = `jhumka-clip-${uid}${clipSuffix}`;
    return (
      <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
        {/* Ear Hook */}
        <path d="M0 -106 C-12 -106, -12 -86, 0 -80 C8 -76, 8 -64, 0 -58" fill="none" stroke="#B7922E" strokeWidth="3.2" strokeLinecap="round" />
        {/* Stud Medallion */}
        <circle cx="0" cy="-42" r="20" fill={fabricHex} stroke={outlineStroke} strokeWidth="1.8" />
        <circle cx="0" cy="-42" r="20" fill={gradUrl} />
        {(placement === "Full Body" || placement === "Neckline" || placement === "Center Accent") && (
          <circle cx="0" cy="-42" r="16" fill={patUrl} stroke={primaryThread} strokeWidth="1.2" />
        )}
        {/* Connector Ring */}
        <circle cx="0" cy="-16" r="5" fill="none" stroke="#B7922E" strokeWidth="2.5" />
        {/* Jhumka Bell Dome */}
        <defs>
          <clipPath id={cid}>
            <path d="M-12 -12 C-42 6, -54 44, -56 76 L56 76 C54 44, 42 6, 12 -12 Z" />
          </clipPath>
        </defs>
        <path d="M-12 -12 C-42 6, -54 44, -56 76 L56 76 C54 44, 42 6, 12 -12 Z" fill={fabricHex} stroke={outlineStroke} strokeWidth="1.8" />
        <path d="M-12 -12 C-42 6, -54 44, -56 76 L56 76 C54 44, 42 6, 12 -12 Z" fill={gradUrl} />
        <g clipPath={`url(#${cid})`}>
          {placement === "Full Body" && <rect x="-58" y="-14" width="116" height="94" fill={patUrl} opacity="0.95" />}
          {placement === "Border" && <rect x="-58" y="42" width="116" height="36" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
          {placement === "Center Accent" && <circle cx="0" cy="34" r="26" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
          {placement === "Neckline" && <rect x="-58" y="-14" width="116" height="44" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
          {placement === "Sleeves" && (
            <>
              <rect x="-58" y="0" width="32" height="78" fill={patUrl} />
              <rect x="26" y="0" width="32" height="78" fill={patUrl} />
            </>
          )}
        </g>
        {/* Rim & Ghungroo Drops */}
        <line x1="-56" y1="76" x2="56" y2="76" stroke="#D4AF37" strokeWidth="3" />
        {[-44, -26, -9, 9, 26, 44].map((bx) => (
          <g key={bx}>
            <line x1={bx} y1="78" x2={bx} y2="88" stroke="#B7922E" strokeWidth="1.5" />
            <circle cx={bx} cy="92" r="4.8" fill={primaryThread} stroke="#FAF7F2" strokeWidth="1" />
          </g>
        ))}
      </g>
    );
  };

  const renderGarmentGeometry = () => {
    const patUrl = `url(#craft-pat-${uid})`;
    const gradUrl = `url(#fabric-grad-${uid})`;
    const clipId = `garment-clip-${uid}`;

    // ─── JEWELRY & ORNAMENTS ───────────────────────────────────────────────────
    if (garmentType === "Earring (Single Piece)") {
      return renderSingleJhumka(160, 198, 1.18, "-single");
    }

    if (garmentType === "Earrings (Pair / Jhumkas)") {
      return (
        <>
          {renderSingleJhumka(104, 198, 0.88, "-left")}
          {renderSingleJhumka(216, 198, 0.88, "-right")}
        </>
      );
    }

    if (garmentType === "Nose Ring (Nath / Stud)") {
      return (
        <>
          {/* Graceful Nath Hoop */}
          <path
            d="M158 92 A82 82 0 1 1 94 148"
            fill="none"
            stroke="#C9A13B"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M158 92 A82 82 0 1 1 94 148"
            fill="none"
            stroke="#F6E29F"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Decorative Artisan Floral Cluster along bottom-right arc */}
          <defs>
            <clipPath id={clipId}>
              <circle cx="218" cy="212" r="38" />
            </clipPath>
          </defs>
          <circle cx="218" cy="212" r="38" fill={fabricHex} stroke="#C9A13B" strokeWidth="3.5" />
          <circle cx="218" cy="212" r="38" fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            <rect x="176" y="170" width="84" height="84" fill={patUrl} opacity="0.95" />
          </g>
          {/* Accent pearls along the curve */}
          {[
            [170, 254],
            [142, 258],
            [244, 166],
            [240, 134],
          ].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="7" fill="#FAF7F2" stroke="#C9A13B" strokeWidth="2" />
          ))}
          {/* Hanging pearl drop */}
          <line x1="218" y1="250" x2="218" y2="274" stroke="#C9A13B" strokeWidth="2.5" />
          <ellipse cx="218" cy="284" rx="8" ry="12" fill={primaryThread} stroke="#FAF7F2" strokeWidth="1.5" />
        </>
      );
    }

    if (garmentType === "Finger Ring") {
      return (
        <>
          {/* Sculpted Metallic Ring Band */}
          <ellipse cx="160" cy="238" rx="68" ry="52" fill="none" stroke={fabricHex} strokeWidth="18" />
          <ellipse cx="160" cy="238" rx="68" ry="52" fill="none" stroke="#C9A13B" strokeWidth="3" />
          <ellipse cx="160" cy="238" rx="59" ry="43" fill="none" stroke={outlineStroke} strokeWidth="1.4" />
          {/* Statement Artisan Bezel Centerpiece */}
          <defs>
            <clipPath id={clipId}>
              <ellipse cx="160" cy="146" rx="58" ry="68" />
            </clipPath>
          </defs>
          <ellipse cx="160" cy="146" rx="64" ry="74" fill="#C9A13B" stroke="#7A5D18" strokeWidth="2" />
          <ellipse cx="160" cy="146" rx="58" ry="68" fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <ellipse cx="160" cy="146" rx="58" ry="68" fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Border" ? (
              <ellipse cx="160" cy="146" rx="52" ry="62" fill="none" stroke={patUrl} strokeWidth="22" />
            ) : (
              <rect x="98" y="76" width="124" height="140" fill={patUrl} opacity="0.95" />
            )}
          </g>
          {/* Decorative bezel dots */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={160 + Math.cos(rad) * 61}
                cy={146 + Math.sin(rad) * 71}
                r="3"
                fill="#FAF7F2"
              />
            );
          })}
        </>
      );
    }

    if (garmentType === "Necklace / Choker") {
      const collarPath =
        "M68 94 C78 192, 114 234, 160 234 C206 234, 242 192, 252 94 L224 94 C216 170, 190 202, 160 202 C130 202, 104 170, 96 94 Z";
      const pendantPath = "M160 230 L196 276 L160 326 L124 276 Z";
      return (
        <>
          {/* Back Dori Ties */}
          <path d="M82 94 C82 54, 122 46, 160 46 C198 46, 238 54, 238 94" fill="none" stroke="#C9A13B" strokeWidth="3" strokeDasharray="5 3" />
          <defs>
            <clipPath id={clipId}>
              <path d={collarPath} />
              <path d={pendantPath} />
            </clipPath>
          </defs>
          <path d={collarPath} fill={fabricHex} stroke="#C9A13B" strokeWidth="2.4" />
          <path d={collarPath} fill={gradUrl} />
          <path d={pendantPath} fill={fabricHex} stroke="#C9A13B" strokeWidth="2.4" />
          <path d={pendantPath} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {(placement === "Full Body" || placement === "Neckline" || placement === "Border") && (
              <rect x="64" y="90" width="192" height="150" fill={patUrl} opacity="0.92" />
            )}
            <rect x="120" y="226" width="80" height="104" fill={patUrl} opacity="0.95" />
          </g>
          {/* Hanging Ghungroo Beads */}
          {[104, 130, 160, 190, 216].map((x) => (
            <circle key={x} cx={x} cy={x === 160 ? 336 : 238} r="4.5" fill="#D4AF37" stroke="#6D1C28" strokeWidth="0.9" />
          ))}
        </>
      );
    }

    if (garmentType === "Anklets (Payal Pair)") {
      const renderPayal = (yOffset: number, suffix: string) => {
        const band = `M58 ${yOffset} Q160 ${yOffset + 58} 262 ${yOffset} L262 ${yOffset + 32} Q160 ${yOffset + 90} 58 ${yOffset + 32} Z`;
        const cid = `payal-${uid}-${suffix}`;
        return (
          <g>
            <defs><clipPath id={cid}><path d={band} /></clipPath></defs>
            <path d={band} fill={fabricHex} stroke="#B7922E" strokeWidth="2.2" />
            <path d={band} fill={gradUrl} />
            <g clipPath={`url(#${cid})`}>
              <rect x="54" y={yOffset - 10} width="212" height="110" fill={patUrl} opacity="0.94" />
            </g>
            {/* Ghungroo bells hanging below payal */}
            {[78, 104, 132, 160, 188, 216, 242].map((bx) => {
              const curveY = yOffset + 36 + Math.sin(((bx - 58) / 204) * Math.PI) * 30;
              return (
                <g key={bx}>
                  <line x1={bx} y1={curveY} x2={bx} y2={curveY + 12} stroke="#B7922E" strokeWidth="1.6" />
                  <circle cx={bx} cy={curveY + 16} r="4.5" fill="#D4AF37" stroke="#6D1C28" strokeWidth="0.9" />
                </g>
              );
            })}
          </g>
        );
      };
      return (
        <>
          {renderPayal(106, "top")}
          {renderPayal(218, "bottom")}
        </>
      );
    }

    if (garmentType === "Bangles / Bracelet") {
      const cuff = "M76 124 C76 92, 244 92, 244 124 L244 236 C244 268, 76 268, 76 236 Z";
      return (
        <>
          <ellipse cx="160" cy="124" rx="84" ry="26" fill="#2A241E" opacity="0.22" />
          <defs><clipPath id={clipId}><path d={cuff} /></clipPath></defs>
          <path d={cuff} fill={fabricHex} stroke="#C9A13B" strokeWidth="3" />
          <path d={cuff} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Border" ? (
              <>
                <rect x="74" y="102" width="172" height="36" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="74" y="218" width="172" height="36" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            ) : placement === "Center Accent" ? (
              <circle cx="160" cy="184" r="38" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />
            ) : (
              <rect x="74" y="96" width="172" height="170" fill={patUrl} opacity="0.94" />
            )}
          </g>
          <ellipse cx="160" cy="124" rx="84" ry="24" fill="#FAF7F2" stroke="#C9A13B" strokeWidth="3" />
          <ellipse cx="160" cy="124" rx="70" ry="16" fill="none" stroke={outlineStroke} strokeWidth="1.2" />
        </>
      );
    }

    if (garmentType === "Maang Tikka / Hair Clip") {
      const drop = "M160 156 C206 186, 214 252, 160 296 C106 252, 114 186, 160 156 Z";
      return (
        <>
          {/* Forehead beaded chain */}
          <line x1="160" y1="54" x2="160" y2="156" stroke="#C9A13B" strokeWidth="3.2" />
          {[68, 90, 112, 134].map((y) => (
            <circle key={y} cx="160" cy={y} r="6" fill={fabricHex} stroke="#C9A13B" strokeWidth="2" />
          ))}
          <defs><clipPath id={clipId}><path d={drop} /></clipPath></defs>
          <path d={drop} fill={fabricHex} stroke="#C9A13B" strokeWidth="3" />
          <path d={drop} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            <rect x="104" y="152" width="112" height="148" fill={patUrl} opacity="0.95" />
          </g>
          {[132, 160, 188].map((x) => (
            <circle key={x} cx={x} cy={x === 160 ? 308 : 292} r="5.5" fill="#D4AF37" stroke="#FAF7F2" strokeWidth="1.2" />
          ))}
        </>
      );
    }

    // ─── WESTERN & DENIM EVERYDAY WEAR ─────────────────────────────────────────
    if (garmentType === "T-Shirt" || garmentType === "Crop Top / Casual Top") {
      const isCrop = garmentType === "Crop Top / Casual Top";
      const bottomY = isCrop ? 236 : 302;
      const teePath = `M108 66 L138 56 C148 76, 172 76, 182 56 L212 66 L268 118 L244 152 L218 130 L218 ${bottomY} L102 ${bottomY} L102 130 L76 152 L52 118 Z`;
      return (
        <>
          <defs><clipPath id={clipId}><path d={teePath} /></clipPath></defs>
          <path d={teePath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.6" />
          <path d={teePath} fill={gradUrl} />
          {/* Crew neck rib */}
          <path d="M134 58 C146 82, 174 82, 186 58" fill="none" stroke={outlineStroke} strokeWidth="2.4" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="50" y="54" width="220" height="252" fill={patUrl} opacity="0.92" />}
            {placement === "Center Accent" && <rect x="122" y="114" width="76" height="76" rx="10" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Neckline" && <path d="M120 56 L200 56 L200 124 C178 142, 142 142, 120 124 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Border" && <rect x="98" y={bottomY - 56} width="124" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Sleeves" && (
              <>
                <path d="M52 118 L92 78 L112 116 L76 152 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                <path d="M268 118 L228 78 L208 116 L244 152 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Jeans" || garmentType === "Pants / Trousers") {
      const isJeans = garmentType === "Jeans";
      const pantsPath = "M104 56 L216 56 L232 338 L174 338 L160 176 L146 338 L88 338 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={pantsPath} /></clipPath></defs>
          <path d={pantsPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.6" />
          <path d={pantsPath} fill={gradUrl} />
          {/* Waistband, button & fly */}
          <line x1="104" y1="76" x2="216" y2="76" stroke={outlineStroke} strokeWidth="1.6" />
          <line x1="160" y1="76" x2="160" y2="146" stroke={outlineStroke} strokeWidth="1.4" strokeDasharray={isJeans ? "4 2" : "none"} />
          <circle cx="160" cy="66" r="3.5" fill="#D4AF37" />
          {/* Curved front pockets */}
          <path d="M104 114 C124 114, 134 98, 136 76" fill="none" stroke={outlineStroke} strokeWidth="1.5" />
          <path d="M216 114 C196 114, 186 98, 184 76" fill="none" stroke={outlineStroke} strokeWidth="1.5" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="86" y="56" width="148" height="284" fill={patUrl} opacity="0.88" />}
            {placement === "Border" && <rect x="84" y="274" width="152" height="66" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Neckline" && <rect x="100" y="56" width="120" height="44" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {(placement === "Sleeves" || placement === "Center Accent") && (
              <>
                <rect x="98" y="80" width="46" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="176" y="80" width="46" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                {placement === "Sleeves" && (
                  <>
                    <rect x="86" y="138" width="24" height="200" fill={patUrl} opacity="0.9" />
                    <rect x="210" y="138" width="24" height="200" fill={patUrl} opacity="0.9" />
                  </>
                )}
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Denim Skirt" || garmentType === "Skirt (Flare / Midi)") {
      const isDenim = garmentType === "Denim Skirt";
      const skirtPath = isDenim
        ? "M110 74 L210 74 L244 294 L76 294 Z"
        : "M114 68 L206 68 L260 326 C200 342, 120 342, 60 326 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={skirtPath} /></clipPath></defs>
          <path d={skirtPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.6" />
          <path d={skirtPath} fill={gradUrl} />
          <line x1="110" y1="92" x2="210" y2="92" stroke={outlineStroke} strokeWidth="1.5" />
          {isDenim ? (
            <>
              <line x1="160" y1="74" x2="160" y2="294" stroke={outlineStroke} strokeWidth="1.4" strokeDasharray="4 2" />
              {[104, 144, 184, 224, 264].map((y) => (
                <circle key={y} cx="160" cy={y} r="3" fill="#D4AF37" />
              ))}
              <rect x="104" y="114" width="38" height="42" rx="4" fill="none" stroke={outlineStroke} strokeWidth="1.3" />
              <rect x="178" y="114" width="38" height="42" rx="4" fill="none" stroke={outlineStroke} strokeWidth="1.3" />
            </>
          ) : (
            <path d="M138 92 L104 334 M160 92 L160 338 M182 92 L216 334" stroke={outlineStroke} strokeWidth="1.1" />
          )}
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="58" y="68" width="204" height="276" fill={patUrl} opacity="0.9" />}
            {placement === "Border" && <rect x="58" y={isDenim ? 232 : 258} width="204" height="86" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Neckline" && <rect x="104" y="68" width="112" height="48" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {(placement === "Center Accent" || placement === "Sleeves") && (
              <>
                <rect x="100" y="112" width="46" height="50" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="174" y="112" width="46" height="50" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Dress (Midi / Sundress)") {
      const dressPath = "M118 60 L132 60 L136 96 C150 108, 170 108, 184 96 L188 60 L202 60 L214 148 L256 328 C196 344, 124 344, 64 328 L106 148 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={dressPath} /></clipPath></defs>
          <path d={dressPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.6" />
          <path d={dressPath} fill={gradUrl} />
          <line x1="106" y1="154" x2="214" y2="154" stroke={outlineStroke} strokeWidth="1.3" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="60" y="58" width="200" height="286" fill={patUrl} opacity="0.9" />}
            {placement === "Neckline" && <rect x="106" y="88" width="108" height="68" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Border" && <rect x="60" y="264" width="200" height="80" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Center Accent" && <circle cx="160" cy="196" r="40" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Sleeves" && (
              <>
                <rect x="114" y="58" width="26" height="96" fill={patUrl} />
                <rect x="180" y="58" width="26" height="96" fill={patUrl} />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Denim Jacket") {
      const jacketPath = "M104 58 L138 46 L160 72 L182 46 L216 58 L268 122 L242 152 L218 126 L216 286 L104 286 L102 126 L78 152 L52 122 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={jacketPath} /></clipPath></defs>
          <path d={jacketPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.6" />
          <path d={jacketPath} fill={gradUrl} />
          <line x1="160" y1="72" x2="160" y2="286" stroke={outlineStroke} strokeWidth="1.6" />
          {[104, 144, 184, 224, 260].map((y) => (
            <circle key={y} cx="160" cy={y} r="3.2" fill="#D4AF37" />
          ))}
          <rect x="116" y="122" width="32" height="36" fill="none" stroke={outlineStroke} strokeWidth="1.3" />
          <rect x="172" y="122" width="32" height="36" fill="none" stroke={outlineStroke} strokeWidth="1.3" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="50" y="46" width="220" height="244" fill={patUrl} opacity="0.9" />}
            {placement === "Neckline" && <path d="M122 46 L198 46 L202 114 L118 114 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Border" && <rect x="100" y="230" width="120" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Center Accent" && (
              <>
                <rect x="114" y="120" width="36" height="40" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="170" y="120" width="36" height="40" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            )}
            {placement === "Sleeves" && (
              <>
                <path d="M52 122 L92 78 L112 118 L78 154 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                <path d="M268 122 L228 78 L208 118 L242 154 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
              </>
            )}
          </g>
        </>
      );
    }

    // ─── BAGS & FOOTWEAR ───────────────────────────────────────────────────────
    if (garmentType === "Potli Pouch / Clutch") {
      const potliBody = "M124 128 C76 164, 70 286, 160 302 C250 286, 244 164, 196 128 L210 92 C180 106, 140 106, 110 92 Z";
      return (
        <>
          {/* Drawstring handle */}
          <path d="M122 122 C110 56, 210 56, 198 122" fill="none" stroke="#D4AF37" strokeWidth="3.5" />
          <defs><clipPath id={clipId}><path d={potliBody} /></clipPath></defs>
          <path d={potliBody} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.8" />
          <path d={potliBody} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Border" ? (
              <rect x="74" y="242" width="172" height="62" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
            ) : placement === "Center Accent" ? (
              <circle cx="160" cy="214" r="42" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
            ) : (
              <rect x="72" y="92" width="176" height="214" fill={patUrl} opacity="0.93" />
            )}
          </g>
          {/* Gold drawstring cord & tassels */}
          <line x1="118" y1="128" x2="202" y2="128" stroke="#D4AF37" strokeWidth="4" />
          <circle cx="110" cy="144" r="7" fill="#D4AF37" />
          <circle cx="210" cy="144" r="7" fill="#D4AF37" />
        </>
      );
    }

    if (garmentType === "Canvas Tote Bag") {
      const totePath = "M84 126 L236 126 L248 318 L72 318 Z";
      return (
        <>
          <path d="M122 126 C122 58, 198 58, 198 126" fill="none" stroke={fabricHex} strokeWidth="11" strokeLinecap="round" />
          <path d="M122 126 C122 58, 198 58, 198 126" fill="none" stroke={outlineStroke} strokeWidth="1.5" />
          <defs><clipPath id={clipId}><path d={totePath} /></clipPath></defs>
          <path d={totePath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.8" />
          <path d={totePath} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="70" y="124" width="180" height="196" fill={patUrl} opacity="0.92" />}
            {placement === "Center Accent" && <rect x="110" y="168" width="100" height="100" rx="10" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Border" && <rect x="70" y="256" width="180" height="64" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {(placement === "Neckline" || placement === "Sleeves") && <rect x="76" y="126" width="168" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
          </g>
        </>
      );
    }

    if (garmentType === "Handcrafted Jutti / Footwear") {
      const renderShoe = (tx: number, ty: number, flip: number, suffix: string) => {
        const shoePath = "M-44 -76 C-16 -104, 16 -104, 44 -76 C56 -24, 48 64, 34 100 C16 116, -16 116, -34 100 C-48 64, -56 -24, -44 -76 Z";
        const cid = `jutti-${uid}-${suffix}`;
        return (
          <g transform={`translate(${tx}, ${ty}) scale(${flip}, 1)`}>
            <defs><clipPath id={cid}><path d={shoePath} /></clipPath></defs>
            <path d={shoePath} fill={fabricHex} stroke="#8B6E2A" strokeWidth="2.2" />
            <path d={shoePath} fill={gradUrl} />
            <g clipPath={`url(#${cid})`}>
              {placement === "Center Accent" ? (
                <circle cx="0" cy="-42" r="28" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              ) : (
                <rect x="-56" y="-106" width="112" height="224" fill={patUrl} opacity="0.94" />
              )}
            </g>
            {/* Inner foot opening */}
            <path d="M-24 2 C-18 -20, 18 -20, 24 2 C30 42, 24 84, 16 96 C6 102, -6 102, -16 96 C-24 84, -30 42, -24 2 Z" fill="#EFE7D6" stroke="#8B6E2A" strokeWidth="1.8" />
          </g>
        );
      };
      return (
        <>
          {renderShoe(106, 194, 0.84, "L")}
          {renderShoe(214, 194, -0.84, "R")}
        </>
      );
    }

    // ─── INDIAN ETHNIC & TRADITIONAL WEAR ──────────────────────────────────────
    if (garmentType === "Saree") {
      const sareeBody = "M98 62 L214 54 L232 342 L86 342 L98 188 Z";
      const palluPath = "M96 62 L182 56 L228 196 L144 218 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={sareeBody} /></clipPath></defs>
          <path d={sareeBody} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={sareeBody} fill={gradUrl} />
          <path d="M138 190 L130 342 M160 190 L158 342 M182 190 L186 342" stroke={outlineStroke} strokeWidth="1.2" />
          <path d={palluPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={palluPath} fill={gradUrl} opacity="0.6" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="82" y="52" width="156" height="292" fill={patUrl} opacity="0.88" />}
            {placement === "Border" && (
              <>
                <rect x="84" y="282" width="152" height="60" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />
                <path d="M96 62 L120 60 L166 210 L144 218 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            )}
            {(placement === "Neckline" || placement === "Center Accent") && (
              <path d={palluPath} fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
            )}
            {placement === "Sleeves" && (
              <>
                <path d="M160 56 L214 54 L224 148 L184 146 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                <rect x="84" y="306" width="152" height="36" fill={patUrl} stroke={primaryThread} strokeWidth="1.2" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Blouse") {
      const blousePath = "M96 86 L130 74 C144 102, 176 102, 190 74 L224 86 L272 152 L240 176 L216 146 L216 248 L104 248 L104 146 L80 176 L48 152 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={blousePath} /></clipPath></defs>
          <path d={blousePath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={blousePath} fill={gradUrl} />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="46" y="72" width="228" height="178" fill={patUrl} opacity="0.92" />}
            {placement === "Neckline" && <path d="M118 76 L202 76 L202 146 C180 166, 140 166, 118 146 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Center Accent" && <circle cx="160" cy="176" r="34" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Border" && <rect x="100" y="204" width="120" height="44" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Sleeves" && (
              <>
                <path d="M48 152 L92 94 L112 138 L80 178 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                <path d="M272 152 L228 94 L208 138 L240 178 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Dupatta" || garmentType === "Shawl / Stole") {
      const drapePath = garmentType === "Shawl / Stole" ? "M76 64 L244 64 L254 326 L66 326 Z" : "M86 52 L234 52 L246 332 L74 332 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={drapePath} /></clipPath></defs>
          <path d={drapePath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={drapePath} fill={gradUrl} />
          {[80, 102, 124, 146, 168, 190, 212, 234].map((x) => (
            <line key={x} x1={x} y1={328} x2={x} y2={344} stroke={primaryThread} strokeWidth="2" />
          ))}
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="64" y="50" width="192" height="284" fill={patUrl} opacity="0.92" />}
            {placement === "Border" && (
              <>
                <rect x="64" y="50" width="192" height="48" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="64" y="274" width="192" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
              </>
            )}
            {placement === "Center Accent" && <circle cx="160" cy="190" r="48" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Neckline" && <rect x="76" y="52" width="168" height="96" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Sleeves" && (
              <>
                <rect x="66" y="52" width="46" height="280" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <rect x="208" y="52" width="46" height="280" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Lehenga Skirt") {
      const skirtPath = "M118 66 L202 66 L264 334 C202 350, 118 350, 56 334 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={skirtPath} /></clipPath></defs>
          <path d={skirtPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={skirtPath} fill={gradUrl} />
          <path d="M138 82 L104 340 M160 82 L160 344 M182 82 L216 340" stroke={outlineStroke} strokeWidth="1.1" />
          <rect x="116" y="64" width="88" height="16" fill={fabricHex} stroke={primaryThread} strokeWidth="1.2" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="54" y="64" width="212" height="286" fill={patUrl} opacity="0.9" />}
            {placement === "Border" && <rect x="52" y="264" width="216" height="86" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Center Accent" && <circle cx="160" cy="212" r="46" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Neckline" && <rect x="104" y="64" width="112" height="58" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Sleeves" && (
              <>
                <path d="M118 66 L142 66 L108 342 L56 334 Z" fill={patUrl} opacity="0.88" />
                <path d="M202 66 L178 66 L212 342 L264 334 Z" fill={patUrl} opacity="0.88" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Anarkali Gown") {
      const gownPath = "M114 54 L142 44 C152 60, 168 60, 178 44 L206 54 L258 108 L236 134 L208 112 L202 154 L268 336 C204 352, 116 352, 52 336 L118 154 L112 112 L84 134 L62 108 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={gownPath} /></clipPath></defs>
          <path d={gownPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={gownPath} fill={gradUrl} />
          <line x1="118" y1="154" x2="202" y2="154" stroke={outlineStroke} strokeWidth="1.2" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="50" y="44" width="220" height="308" fill={patUrl} opacity="0.88" />}
            {placement === "Neckline" && <rect x="114" y="46" width="92" height="108" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Center Accent" && <circle cx="160" cy="112" r="34" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Border" && <rect x="50" y="274" width="220" height="78" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {placement === "Sleeves" && (
              <>
                <path d="M62 108 L98 68 L116 106 L84 136 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
                <path d="M258 108 L222 68 L204 106 L236 136 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Palazzo / Dhoti Pants") {
      const pantsPath = "M108 66 L212 66 L246 336 L176 336 L160 186 L144 336 L74 336 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={pantsPath} /></clipPath></defs>
          <path d={pantsPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={pantsPath} fill={gradUrl} />
          <line x1="108" y1="84" x2="212" y2="84" stroke={outlineStroke} strokeWidth="1.4" />
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="72" y="66" width="176" height="272" fill={patUrl} opacity="0.9" />}
            {placement === "Border" && <rect x="72" y="274" width="176" height="64" fill={patUrl} stroke={primaryThread} strokeWidth="1.6" />}
            {(placement === "Neckline" || placement === "Center Accent") && <rect x="104" y="66" width="112" height="48" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Sleeves" && (
              <>
                <rect x="74" y="180" width="70" height="156" fill={patUrl} opacity="0.88" />
                <rect x="176" y="180" width="70" height="156" fill={patUrl} opacity="0.88" />
              </>
            )}
          </g>
        </>
      );
    }

    if (garmentType === "Nehru Jacket" || garmentType === "Sherwani / Bandhgala") {
      const isLong = garmentType === "Sherwani / Bandhgala";
      const jacketPath = isLong
        ? "M106 54 L142 42 L160 62 L178 42 L214 54 L268 116 L244 146 L220 120 L226 338 L164 338 L160 318 L156 338 L94 338 L100 120 L76 146 L52 116 Z"
        : "M110 58 L142 46 L160 64 L178 46 L210 58 L224 128 L222 292 L164 292 L160 274 L156 292 L98 292 L96 128 Z";
      return (
        <>
          <defs><clipPath id={clipId}><path d={jacketPath} /></clipPath></defs>
          <path d={jacketPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
          <path d={jacketPath} fill={gradUrl} />
          <line x1="160" y1="64" x2="160" y2={isLong ? "318" : "274"} stroke={outlineStroke} strokeWidth="1.6" />
          {[100, 134, 168, 202, 236].map((y) => (
            <circle key={y} cx="160" cy={y} r="3.4" fill="#D4AF37" stroke="#6D1C28" strokeWidth="0.8" />
          ))}
          <g clipPath={`url(#${clipId})`}>
            {placement === "Full Body" && <rect x="52" y="42" width="218" height="298" fill={patUrl} opacity="0.9" />}
            {placement === "Neckline" && <path d="M126 44 L194 44 L196 156 L124 156 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Center Accent" && <rect x="172" y="102" width="38" height="44" rx="4" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
            {placement === "Border" && <rect x="92" y={isLong ? "274" : "234"} width="136" height="64" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
            {placement === "Sleeves" && (
              isLong ? (
                <>
                  <path d="M52 116 L94 74 L112 114 L76 148 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                  <path d="M268 116 L226 74 L208 114 L244 148 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />
                </>
              ) : (
                <rect x="96" y="130" width="128" height="72" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              )
            )}
          </g>
        </>
      );
    }

    // Kurta, Kurti, Ethnic Shirt, and Salwar Suit Set
    const isShirt = garmentType === "Ethnic Shirt";
    const isKurti = garmentType === "Kurti";
    const isSuit = garmentType === "Salwar Suit Set";
    const bodyPath = isShirt
      ? "M108 58 L142 46 L160 66 L178 46 L212 58 L268 118 L244 146 L218 122 L218 282 L102 282 L102 122 L76 146 L52 118 Z"
      : isKurti
        ? "M110 58 L142 46 C152 60, 168 60, 178 46 L210 58 L262 114 L240 140 L214 118 L224 282 L96 282 L106 118 L80 140 L58 114 Z"
        : "M108 54 L142 42 C152 56, 168 56, 178 42 L212 54 L268 112 L244 138 L216 116 L224 316 L96 316 L104 116 L76 138 L52 112 Z";

    return (
      <>
        <defs><clipPath id={clipId}><path d={bodyPath} /></clipPath></defs>
        {isSuit && (
          <>
            <path d="M112 308 L156 308 L148 352 L116 352 Z M164 308 L208 308 L204 352 L172 352 Z" fill={fabricHex} opacity="0.82" stroke={outlineStroke} strokeWidth="1.2" />
            <path d="M100 54 L132 48 L224 236 L196 248 Z" fill={fabricHex} stroke={primaryThread} strokeWidth="1.3" opacity="0.92" />
          </>
        )}
        <path d={bodyPath} fill={fabricHex} stroke={outlineStroke} strokeWidth="1.5" />
        <path d={bodyPath} fill={gradUrl} pointerEvents="none" />
        <path d="M140 46 C150 62, 170 62, 180 46 M160 58 L160 154" fill="none" stroke={outlineStroke} strokeWidth="1.5" />
        <g clipPath={`url(#${clipId})`}>
          {placement === "Full Body" && <rect x="50" y="42" width="220" height="278" fill={patUrl} opacity="0.9" />}
          {placement === "Center Accent" && <rect x="132" y="88" width="56" height="68" rx="8" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
          {placement === "Neckline" && <path d="M130 45 L190 45 L196 136 C176 156, 144 156, 124 136 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />}
          {placement === "Border" && <rect x="92" y={isShirt || isKurti ? "228" : "256"} width="136" height="62" fill={patUrl} stroke={primaryThread} strokeWidth="1.5" />}
          {placement === "Sleeves" && (
            <>
              <path d="M52 112 L92 70 L114 106 L76 142 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
              <path d="M268 112 L228 70 L206 106 L244 142 Z" fill={patUrl} stroke={primaryThread} strokeWidth="1.4" />
            </>
          )}
        </g>
      </>
    );
  };

  if (compact) {
    return (
      <div className="w-20 h-24 rounded-lg bg-[#FAF7F2] border border-[#E5DCD0] flex items-center justify-center p-1.5 shrink-0">
        <svg viewBox="36 32 248 326" className="w-full h-full drop-shadow-xs" aria-label={`${garmentType} custom preview`}>
          <defs>
            {renderCraftPattern()}
            <linearGradient id={`fabric-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {renderGarmentGeometry()}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/4.6] max-h-[500px] rounded-xl overflow-hidden bg-gradient-to-b from-[#F5EFE4] via-[#FAF7F2] to-[#EDE3D3] border border-[#E5DCD0] flex items-center justify-center select-none">
      {!photoUrl && (
        <div
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#B8A992 0.8px, transparent 0.8px)",
            backgroundSize: "20px 20px",
          }}
        />
      )}

      {photoUrl && (
        <img
          src={photoUrl}
          alt="Customer virtual try-on portrait"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      )}

      <div
        className="relative z-10 w-full h-full flex items-center justify-center p-6 transition-transform duration-150"
        style={{
          transform: photoUrl
            ? `translate(${overlayOffsetX}px, ${overlayOffsetY}px) scale(${overlayScale})`
            : "none",
          opacity: photoUrl ? overlayOpacity : 1,
        }}
      >
        <svg
          viewBox="32 30 256 330"
          className="w-full h-full max-w-[330px] drop-shadow-[0_14px_24px_rgba(31,41,55,0.22)]"
          role="img"
          aria-label={`Customized ${garmentType} with ${craftId} on ${placement}`}
        >
          <defs>
            {renderCraftPattern()}
            <linearGradient id={`fabric-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.26" />
            </linearGradient>
          </defs>
          {renderGarmentGeometry()}
        </svg>
      </div>

      <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between text-xs text-[#1F2937]/80 pointer-events-none">
        <span className="bg-[#FAF7F2]/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#E5DCD0]">
          {photoUrl ? "Virtual Try-On Overlay Active" : "Custom Item Preview"}
        </span>
        <span className="bg-[#FAF7F2]/90 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#E5DCD0] font-mono tabular-nums">
          {garmentType} · {placement}
        </span>
      </div>
    </div>
  );
};
