/**
 * SEO audit for a running production build (default http://localhost:3100).
 * Checks every sitemap URL: status, title/description length, canonical, single <h1>,
 * og:image reachable, and required fields in each JSON-LD block.
 *
 *   pnpm build && PORT=3100 pnpm start   # in one terminal
 *   pnpm audit:seo                        # in another
 */
const BASE = process.env.AUDIT_BASE ?? "http://localhost:3101"
const PROD = process.env.NEXT_PUBLIC_SITE_URL ?? "https://indemandlabs.com"

const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const required = {
  Organization: ["name", "url", "logo"],
  WebSite: ["name", "url"],
  BreadcrumbList: ["itemListElement"],
  FAQPage: ["mainEntity"],
  Service: ["name", "provider", "description"],
  Article: ["headline", "image", "datePublished", "author", "publisher"],
  JobPosting: ["title", "description", "datePosted", "hiringOrganization", "employmentType"],
}
const issues = []
const typeCount = {}

for (const url of urls) {
  const path = url.replace(PROD, "") || "/"
  const res = await fetch(BASE + path)
  const html = await res.text()
  const note = (m) => issues.push(`${path}: ${m}`)
  if (res.status !== 200) note(`status ${res.status}`)
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1]
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (title.length < 15 || title.length > 70) note(`title length ${title.length}`)
  if (desc.length < 70 || desc.length > 170) note(`description length ${desc.length}`)
  if (canon !== url && !(path === "/" && canon === PROD)) note(`canonical ${canon}`)
  if (h1 !== 1) note(`h1 count ${h1}`)
  if (!og) note("no og:image")
  else {
    const r = await fetch(og.replace(PROD, BASE))
    if (r.status !== 200) note(`og:image ${r.status}`)
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data
    try {
      data = JSON.parse(m[1])
    } catch {
      note("invalid JSON-LD")
      continue
    }
    for (const item of [].concat(data)) {
      const t = item["@type"]
      typeCount[t] = (typeCount[t] || 0) + 1
      for (const f of required[t] || [])
        if (item[f] == null || item[f] === "") note(`${t} missing ${f}`)
    }
  }
}

console.log(`Checked ${urls.length} URLs · JSON-LD: ${JSON.stringify(typeCount)}`)
if (issues.length) {
  console.log(`ISSUES (${issues.length}):\n${issues.join("\n")}`)
  process.exit(1)
}
console.log("No issues")
