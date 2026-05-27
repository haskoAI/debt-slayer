import { ImageResponse } from "next/og";

/**
 * Brand mark renderer shared by every generated PWA icon (favicon, Apple touch
 * icon and the manifest 192/512/maskable PNGs). Keeps the crossed-swords logo
 * pixel-consistent across platforms without shipping any binary assets.
 */

// Lucide "swords" glyph, white strokes, on its own 24×24 canvas so it scales cleanly.
const SWORDS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/></svg>`;

const SWORDS_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(SWORDS_SVG).toString("base64")}`;

const BRAND_GRADIENT = "linear-gradient(135deg, #10b981 0%, #059669 50%, #7c3aed 100%)";

export function renderAppIcon({
  size,
  rounded = true,
  maskable = false,
}: {
  size: number;
  /** Round the corners (for `any` icons & favicon). iOS/maskable want full-bleed. */
  rounded?: boolean;
  /** Extra padding so nothing is clipped by an OS mask shape. */
  maskable?: boolean;
}) {
  const iconScale = maskable ? 0.42 : 0.58;
  const glyph = Math.round(size * iconScale);
  const radius = rounded ? Math.round(size * 0.22) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_GRADIENT,
          borderRadius: radius,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SWORDS_DATA_URI} width={glyph} height={glyph} alt="" />
      </div>
    ),
    { width: size, height: size },
  );
}
