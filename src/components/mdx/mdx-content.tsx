import Link from "next/link"
import type { ComponentProps, ComponentType } from "react"
import * as runtime from "react/jsx-runtime"

import { Callout, Figure, Stats } from "./mdx-blocks"

/** Internal links use next/link; external links open safely in a new tab. */
function Anchor({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...props} />
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
}

const sharedComponents = { a: Anchor, Callout, Figure, Stats }

type MDXComponents = Record<string, ComponentType<never>>

/**
 * Evaluates Velite's compiled MDX (function-body output). Runs only on the server
 * during prerendering — content comes from our own repository, never from users.
 */
type MDXRender = (props: { components?: MDXComponents }) => React.ReactNode

const compiled = new Map<string, MDXRender>()

function getMDXRender(code: string): MDXRender {
  let render = compiled.get(code)
  if (!render) {
    const fn = new Function(code)
    render = fn({ ...runtime }).default as MDXRender
    compiled.set(code, render)
  }
  return render
}

export function MDXContent({ code, components }: { code: string; components?: MDXComponents }) {
  // MDX output is a hook-free render function, so it can be called directly.
  return getMDXRender(code)({
    components: { ...(sharedComponents as MDXComponents), ...components },
  })
}
