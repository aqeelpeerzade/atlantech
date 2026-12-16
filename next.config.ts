import type { NextConfig } from "next";

const basePath = "";

/**
 * Two deployment modes:
 *  - default (Node hosting): server rendering plus the /api/lead route that keeps the form key private.
 *  - STATIC_EXPORT=true (static hosting): plain files in /out; forms post straight to Web3Forms.
 */
const staticExport = process.env.STATIC_EXPORT === "true";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  devIndicators: false,
  poweredByHeader: false,
  allowedDevOrigins: ["192.168.1.6"],
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // The API route lives in route.server.ts so static builds can leave it out.
  pageExtensions: staticExport ? ["tsx", "ts", "jsx", "js"] : ["tsx", "ts", "jsx", "js", "server.ts"],
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // "Send your resume" popup: the Node route locally / on Node hosting, the PHP mailer on static cPanel hosting.
    NEXT_PUBLIC_RESUME_ENDPOINT: staticExport ? "/api/resume.php" : "/api/resume/",
  },
  ...(staticExport
    ? { output: "export" as const }
    : {
        headers: async () => [{ source: "/:path*", headers: securityHeaders }],
        // /careers/openroles/ has no page; send it to the roles list. Static hosting does this in public/.htaccess.
        redirects: async () => [{ source: "/careers/openroles", destination: "/careers/#openroles", permanent: false }],
      }),
};

export default nextConfig;
