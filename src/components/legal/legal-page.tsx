import { MDXContent } from "@/components/mdx/mdx-content"
import { PageHero } from "@/components/sections/page-hero"
import { formatDate, getLegalPage } from "@/lib/content"

export function LegalPage({ slug }: { slug: "privacy" | "terms" }) {
  const page = getLegalPage(slug)
  return (
    <>
      <PageHero
        crumbs={[{ name: page.title, path: `/${slug}` }]}
        eyebrow="Legal"
        title={page.title}
        intro={
          <>
            Last updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
          </>
        }
      />
      <div className="container-page py-14 md:py-20">
        <div className="prose-idl min-w-0">
          <MDXContent code={page.body} />
        </div>
      </div>
    </>
  )
}
