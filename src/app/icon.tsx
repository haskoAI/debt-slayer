import { renderAppIcon } from "@/lib/pwa-icon";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser favicon / tab icon. */
export default function Icon() {
  return renderAppIcon({ size: 64, rounded: true });
}
