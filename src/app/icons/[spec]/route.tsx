import { renderAppIcon } from "@/lib/pwa-icon";

// Prerender the three manifest icon sizes at build time.
export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ spec: "192" }, { spec: "512" }, { spec: "maskable" }];
}

/** PNG icons referenced by the web manifest: /icons/192, /icons/512, /icons/maskable. */
export async function GET(_req: Request, { params }: { params: Promise<{ spec: string }> }) {
  const { spec } = await params;
  if (spec === "192") return renderAppIcon({ size: 192, rounded: true });
  if (spec === "512") return renderAppIcon({ size: 512, rounded: true });
  if (spec === "maskable") return renderAppIcon({ size: 512, rounded: false, maskable: true });
  return new Response("Not found", { status: 404 });
}
