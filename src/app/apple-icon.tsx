import { renderAppIcon } from "@/lib/pwa-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen touch icon. Full-bleed (iOS applies its own rounded mask). */
export default function AppleIcon() {
  return renderAppIcon({ size: 180, rounded: false });
}
