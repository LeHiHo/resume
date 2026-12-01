import type { NextConfig } from "next"

const legacyPages = [
  ["/index.html", "/"],
  ["/경력기술서.html", "/career"],
  ["/석사전공소개서.html", "/masters"],
  ["/portfolio.html", "/portfolio"],
  ["/hazchem-db.html", "/portfolio/hazchem-db"],
]

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return legacyPages.map(([source, destination]) => ({
      source: encodeURI(source),
      destination,
      permanent: false,
    }))
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
    }]
  },
}

export default config
