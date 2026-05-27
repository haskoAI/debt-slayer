/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep server bundles lean; these are server-only and shouldn't be bundled.
  serverExternalPackages: ["@prisma/client", "openai"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // Types are verified separately via `npm run typecheck`; don't let an
  // optional lint setup block production deploys.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
