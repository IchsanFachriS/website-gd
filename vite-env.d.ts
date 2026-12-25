/// <reference types="vite/client" />

/** Diisi saat build, lihat vite.config.ts */
declare const __BUILD_YEAR__: number;

declare module "react-dom/server.browser" {
  export { renderToReadableStream } from "react-dom/server";
}
