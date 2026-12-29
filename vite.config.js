import { resolve } from "node:path"
import { defineConfig } from "vite"

export default defineConfig({
  base: "/under-wraps/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        organizer: resolve(import.meta.dirname, "html/org/organizer.html"),
        exchange: resolve(import.meta.dirname, "html/org/exchange.html"),
        participant: resolve(import.meta.dirname, "html/participant/participant.html"),
        exchangeviewer: resolve(import.meta.dirname, "html/participant/exchangeviewer.html")
      }
    }
  }
})