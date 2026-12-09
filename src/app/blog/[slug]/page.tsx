import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { AuthorAvatar, PostCover } from "@/components/blog/post-cover"
import { PostMeta } from "@/components/blog/post-list"
import { MDXContent } from "@/components/mdx/mdx-content"
import { CtaPanel } from "@/components/sections/cta-panel"
import { ExploreEcosystemLinks } from "@/components/sections/explore-links"
import { Breadcrumbs } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { authors, blogCategories } from "@/data/blog"
import { formatDate, getPost, getPosts, getRelatedPosts } from "@/lib/content"
import { articleSchema, pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const meta = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    // Long headlines skip the " · InDemand Labs" suffix so search results don't truncate them
    absoluteTitle: post.title.length > 45,
  })
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
    },
  }
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const path = `/blog/${post.slug}`
  const category = blogCategories.find((c) => c.slug === post.category)!
  const author = authors[post.author]
  const related = getRelatedPosts(post.slug)
  const toc = post.toc.flatMap((h) => [h, ...h.items.map((s) => ({ ...s, sub: true }))])

  return (
    <>
      <article>
        <header className="border-b">
          <div className="container-page pt-10 pb-14 md:pt-14 md:pb-20">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: category.name, path: `/blog/category/${category.slug}` },
                { name: post.title, path },
              ]}
            />
            <div className="mt-12 max-w-4xl md:mt-16">
              <PostMeta post={post} />
              <h1 className="mt-5 text-[2rem] leading-[1.15] sm:text-[2.5rem] lg:text-[3rem]">
                {post.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </div>
          </div>
        </header>

        <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-12">
          {toc.length > 0 && (
            <nav
              aria-label="On this page"
              className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start"
            >
              <p className="eyebrow mb-4">On this page</p>
              <ol className="space-y-2 border-l text-sm">
                {toc.map((h) => (
                  <li key={h.url} className={"sub" in h ? "pl-7" : "pl-4"}>
                    <a
                      href={h.url}
                      className="block leading-snug text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {h.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className={
              toc.length > 0 ? "min-w-0 lg:col-span-8 lg:col-start-5" : "min-w-0 lg:col-span-8"
            }
          >
            <div className="prose-idl">
              <MDXContent code={post.body} />
            </div>

            <footer className="mt-16 max-w-[44rem] border-t pt-8">
              <p className="eyebrow">Written by</p>
              <div className="mt-3 flex items-center gap-3">
                <AuthorAvatar name={author.name} />
                <div>
                  <p className="font-medium">{author.name}</p>
                  <p className="text-sm text-muted-foreground">{author.role}</p>
                </div>
              </div>
              {post.updated && (
                <p className="mt-4 font-mono text-xs text-muted-foreground">
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </p>
              )}
              {post.tags.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                  {post.tags.map((t) => (
                    <li key={t} className="rounded-full border px-3 py-1 font-mono text-xs">
                      #{t}
                    </li>
                  ))}
                </ul>
              )}
            </footer>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-sunken py-16 md:py-20">
          <div className="container-page">
            <h2 id="related-title" className="eyebrow mb-8">
              Keep reading
            </h2>
            <ul className="grid gap-10 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug} className="group">
                  <Link href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden>
                    <PostCover
                      slug={p.slug}
                      category={p.category}
                      className="mb-5 aspect-[16/9] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
                    />
                  </Link>
                  <PostMeta post={p} />
                  <h3 className="mt-3 text-2xl leading-snug font-medium">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="transition-colors hover:text-accent-text"
                    >
                      {p.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ExploreEcosystemLinks
        eyebrow="Related Services & Industries"
        title="How We Put These Ideas Into Production"
        surface="ivory"
      />

      <CtaPanel
        title={
          <>
            Building something like this? <em className="font-normal">We can help.</em>
          </>
        }
        primary={{ label: "Book a Consultation", href: "/book-consultation" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />

      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          path,
          datePublished: post.date,
          dateModified: post.updated,
          authorName: author.name,
          section: category.name,
          keywords: post.tags,
        })}
      />
    </>
  )
}
