"use client"

import Script from "next/script"
import { useSyncExternalStore } from "react"

import { GA_ID, PLAUSIBLE_DOMAIN, readConsent, subscribeConsent } from "@/lib/analytics"

/** Loads analytics scripts per env config and consent. Renders nothing visible. */
export function Analytics() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null)

  return (
    <>
      {PLAUSIBLE_DOMAIN && (
        <Script
          src="https://plausible.io/js/script.js"
          data-domain={PLAUSIBLE_DOMAIN}
          strategy="afterInteractive"
        />
      )}

      {GA_ID && consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
    </>
  )
}
