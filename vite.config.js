import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { STATS } from "./src/data/siteplan.ts";
import { ADDRESS, EMAIL, PHONES, SITE_NAME, SITE_URL } from "./src/data/site.ts";

/** JSON-LD derived from the data files, injected into the landing page only. */
function jsonLd() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: "Tambun Selatan",
    addressRegion: "Jawa Barat",
    postalCode: ADDRESS.postalCode,
    addressCountry: "ID",
  };
  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-kavling.jpg`,
    telephone: `+${PHONES[0].wa}`,
    email: EMAIL,
    address,
    areaServed: "Bekasi",
    makesOffer: {
      "@type": "AggregateOffer",
      name: "Kavling siap bangun",
      offerCount: STATS.available,
      availability: STATS.available > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
    },
  };
  return {
    name: "jmr-jsonld",
    transformIndexHtml(html, ctx) {
      if (!ctx.path.endsWith("/index.html") || ctx.path.includes("peta-kavling")) return html;
      return [{ tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(data), injectTo: "head" }];
    },
  };
}

const root = fileURLToPath(new URL(".", import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), jsonLd()],
  base: "/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        petaKavling: resolve(root, "peta-kavling/index.html"),
      },
    },
  },
});
