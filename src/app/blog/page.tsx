import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CategoryNav, PostList, PostMeta } from "@/components/blog/post-list"
import { CtaPanel } from "@/components/sections/cta-panel"
import { ExploreEcosystemLinks } from "@/components/sections/explore-links"
import { PageHero } from "@/components/sections/page-hero"
import { getPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Blog — Engineering, AI & Product Insights",
  description:
    "Practical writing on SaaS engineering, AI and automation, product design and what it really takes to build software — from the InDemand Labs team.",
  path: "/blog",
})

export default function BlogPage() {
  const posts = getPosts()
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const rest = posts.filter((p) => p.slug !== featured?.slug)

  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Blog"
        title={
          <>
            Notes from the <em className="font-normal">build</em>.
          </>
        }
        intro="Practical writing on engineering, AI, product design and the business of building software."
      />

      <section aria-label="Posts" className="container-page py-14 md:py-20">
        <CategoryNav />

        {featured && (
          <article className="theme-ink group mt-12 grid gap-8 rounded-lg p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-8">
              <p className="eyebrow mb-5">Featured</p>
              <h2 className="text-2xl leading-[1.2] md:text-[2.125rem]">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="transition-colors hover:text-accent-text"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{featured.description}</p>
            </div>
            <div className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end md:text-right">
              <PostMeta post={featured} />
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium"
                aria-label={`Read: ${featured.title}`}
              >
                Read article <ArrowRight aria-hidden className="size-4 text-accent-text" />
              </Link>
            </div>
          </article>
        )}

        <div className="mt-14">
          <PostList posts={rest} />
        </div>
      </section>

      <ExploreEcosystemLinks
        eyebrow="Related Capabilities"
        title="Services & Industries We Write About"
        surface="sand"
      />

      <CtaPanel
        title={
          <>
            Reading because you&apos;re planning something?{" "}
            <em className="font-normal">Talk to us.</em>
          </>
        }
        primary={{ label: "Book a Consultation", href: "/book-consultation" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />
    </>
  )
}
