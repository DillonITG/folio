// Built by vite.config.ts, which fills in the two values below.
const VERSION = "80b54a6b207f";
const FILES = ["assets/af_heart-DUSo9jiI.bin","assets/af_jessica-D_2damlS.bin","assets/af_kore-6wKFG3NR.bin","assets/af_nicole-fq33G9WE.bin","assets/am_eric-7W6h58sU.bin","assets/am_liam-B2h66zOc.bin","assets/am_michael-B7PyHqSd.bin","assets/am_onyx-I_5E-vDv.bin","assets/am_puck-zmbC8giy.bin","assets/article-DyzfLHwA.js","assets/atkinson-hyperlegible-latin-400-normal-BbWidj28.woff","assets/atkinson-hyperlegible-latin-400-normal-BrHNak5F.woff2","assets/atkinson-hyperlegible-latin-700-normal-BK6Glc0m.woff","assets/atkinson-hyperlegible-latin-700-normal-GZI4o3u0.woff2","assets/bf_alice-CxO6URaM.bin","assets/bf_emma-DYBnKZZ2.bin","assets/bf_isabella-Bz_vsuIS.bin","assets/bm_fable-BVU2scYK.bin","assets/bm_george-B4RBNFoJ.bin","assets/bm_lewis-6gqGP3ON.bin","assets/docx-CpRqGBrc.js","assets/epub-DHa0vBgw.js","assets/index-DHg2LtzW.js","assets/index-DhX96hOX.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/jszip.min-COPVpgKM.js","assets/lib-DlHdW8om.js","assets/literata-cyrillic-ext-wght-normal-CGKlZYBf.woff2","assets/literata-cyrillic-wght-normal-DLqwHbi6.woff2","assets/literata-greek-ext-wght-normal-e3e57Shi.woff2","assets/literata-greek-wght-normal-CO1l-giJ.woff2","assets/literata-latin-ext-wght-normal-BnEbWgdZ.woff2","assets/literata-latin-wght-normal-DLxlUchJ.woff2","assets/literata-vietnamese-wght-normal-LcSrhZ7T.woff2","assets/markup-CR8ZZtNC.js","assets/opendyslexic-latin-400-normal-Cv3YY6GF.woff","assets/opendyslexic-latin-400-normal-nUhe5EwG.woff2","assets/opendyslexic-latin-700-normal-Bnmt45Ln.woff2","assets/opendyslexic-latin-700-normal-wYUJcbXi.woff","assets/ort-wasm-simd-threaded.jsep-B0T3yYHD.wasm","assets/ort-wasm-simd-threaded.jsep-B0TxsgQ-.mjs","assets/pdf-CmBDv-FL.js","assets/pdf-Dkmw_G0e.js","assets/pdf.worker.min-B5Yc7dP4.mjs","assets/pdf.worker.min-KjUCs6t_.js","assets/scan-CQIbGe2J.js","assets/src-BLTtAGzO.js","assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","assets/worker-Co2ciMIa.js","assets/worker.min-32WLk7pY.js","icon-180.png","icon-192.png","icon-512.png","index.html","logo.svg","manifest.webmanifest","mark.svg"];
const CACHE = `inkwren-app-${VERSION}`;

/** Lets the page use several processor cores, whatever server it came from. */
function isolate(response) {
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(FILES.map(async (file) => {
      // Files under assets/ never change under the same name, so reuse earlier copies.
      const old = file.startsWith("assets/") && await caches.match(file, { ignoreVary: true });
      if (old) return cache.put(file, old);
      const response = await fetch(file, { cache: "no-cache" });
      // Some hosts answer with a web page instead of "not found". Saving that would break the app.
      const wrong = !file.endsWith(".html") && (response.headers.get("content-type") ?? "").includes("text/html");
      if (!response.ok || wrong) throw new Error(`Could not save ${file}`);
      return cache.put(file, response);
    }));
  })());
});

// The page asks for this when "New version ready" is pressed.
self.addEventListener("message", (event) => { if (event.data === "switch") void self.skipWaiting(); });

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith("inkwren-app-") && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) return;
  // The website's front page isn't part of the app: it comes from the web as it is.
  if (/\/welcome(\.html$|\/)/.test(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(event.request.mode === "navigate" ? "index.html" : event.request, { ignoreSearch: true, ignoreVary: true });
    return isolate(saved ?? await fetch(event.request));
  })());
});
