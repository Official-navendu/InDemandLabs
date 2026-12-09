#!/usr/bin/env bash
# Lighthouse (mobile) against a running production build. Requires Google Chrome.
#   pnpm build && PORT=3100 pnpm start      # in one terminal
#   pnpm audit:lighthouse / /work /contact   # in another (defaults to a few key pages)
set -euo pipefail
BASE="${AUDIT_BASE:-http://localhost:3101}"
OUT="$(mktemp -d)"
PAGES=("$@")
[ ${#PAGES[@]} -eq 0 ] && PAGES=(/ /services/web-apps-saas /work /contact /blog)
for p in "${PAGES[@]}"; do
  f="$OUT/$(echo "$p" | tr '/' '_').json"
  npx --yes lighthouse@13.6.0 "$BASE$p" --quiet --chrome-flags="--headless=new --no-first-run" \
    --output=json --output-path="$f" >/dev/null 2>&1
  node -e '
    const r = require(process.argv[1]); const c = r.categories; const fails = []
    for (const cat of ["accessibility", "best-practices", "seo"])
      for (const ref of c[cat].auditRefs) { const a = r.audits[ref.id]; if (a.score !== null && a.score < 1 && ref.weight > 0) fails.push(a.id) }
    console.log(process.argv[2].padEnd(28),
      ["performance", "accessibility", "best-practices", "seo"].map((k) => k.slice(0, 4) + ":" + Math.round(c[k].score * 100)).join(" "),
      " LCP:" + r.audits["largest-contentful-paint"].displayValue,
      " CLS:" + r.audits["cumulative-layout-shift"].displayValue,
      fails.length ? " FAIL:" + fails.join(",") : "")
  ' "$f" "$p"
done
