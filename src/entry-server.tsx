import { StrictMode } from "react";
import { renderToReadableStream } from "react-dom/server.browser";
import App from "./App";
import { prepareLanguage } from "@/i18n";
import { setBuildPath } from "@/utils/currentPath";

export { getContentDefaults } from "@/config/contentDefaults";
export { getHeadHtml, getSitemap, getPrerenderPages } from "@/config/seo";

/** Menghasilkan isi HTML satu halaman. Dipakai scripts/prerender.mjs saat build. */
export async function render(path: string): Promise<string> {
  setBuildPath(path);
  await prepareLanguage();
  let failure: unknown;
  const stream = await renderToReadableStream(<StrictMode><App /></StrictMode>, {
    progressiveChunkSize: Infinity,
    onError: (e) => { failure ??= e; },
  });
  await stream.allReady;
  const html = await new Response(stream).text();
  if (failure) throw failure;
  return html;
}
