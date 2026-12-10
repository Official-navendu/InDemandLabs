import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { AuthorAvatar, PostCover } from "@/components/blog/post-cover"
import { PostMeta } from "@/components/blog/post-list"
import { ShareButtons } from "@/components/blog/share-buttons"
import { MDXContent } from "@/components/mdx/mdx-content"
import { CtaPanel } from "@/components/sections/cta-panel"
import { Breadcrumbs } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { authors, blogCategories } from "@/data/blog"
import { formatDate, getPost, getPosts, getRelatedPosts } from "@/lib/content"
import { absoluteUrl, articleSchema, pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const meta = pageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
    // Long headlines skip the " · InDemand Labs" suffix so search results don't truncate them
    absoluteTitle: (post.seoTitle ?? post.title).length > 45,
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
  const url = absoluteUrl(path)
  const category = blogCategories.find((c) => c.slug === post.category)!
  const author = authors[post.author]
  const related = getRelatedPosts(post.slug)
  const toc = post.toc.flatMap((h) => [h, ...h.items.map((s) => ({ ...s, sub: true }))])

  return (
    <>
      <article>
        <header className="border-b border-[#E7E2D4]">
          <div className="container-page pt-10 pb-12 md:pt-14 md:pb-16">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: category.name, path: `/blog/category/${category.slug}` },
                { name: post.title, path },
              ]}
            />
            <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-7">
                <Link
                  href={`/blog/category/${category.slug}`}
                  className="inline-flex rounded-full border border-[#E7E2D4] bg-white px-3 py-1 text-xs font-semibold tracking-wide text-[#0F6B52] transition-colors hover:border-[#0F6B52]"
                >
                  {category.name}
                </Link>
                <h1 className="mt-5 text-[1.875rem] leading-[1.15] font-semibold text-balance sm:text-[2.25rem] lg:text-[2.625rem]">
                  {post.title}
                </h1>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg">
                  {post.description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2.5">
                    <AuthorAvatar name={author.name} className="size-8 text-xs" />
                    <span className="font-medium text-foreground">{author.name}</span>
                  </span>
                  <span aria-hidden>·</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.metadata.readingTime} min read</span>
                </div>
                <ShareButtons url={url} title={post.title} className="mt-7" label="Share" />
              </div>
              <div className="lg:col-span-5">
                <PostCover
                  slug={post.slug}
                  category={post.category}
                  className="aspect-[16/10] rounded-2xl shadow-[0_24px_60px_-34px_rgb(10_38_32/0.45)]"
                />
              </div>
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
              <ShareButtons url={url} title={post.title} className="mb-10" />
              <p className="eyebrow">Written by</p>
              <div className="mt-3 flex items-center gap-3">
                <AuthorAvatar name={author.name} />
                <div>
                  <p className="font-semibold">{author.name}</p>
                  <p className="text-sm text-muted-foreground">{author.role}</p>
                </div>
              </div>
              {post.updated && (
                <p className="mt-4 text-xs text-muted-foreground">
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </p>
              )}
              {post.tags.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                  {post.tags.map((t) => (
                    <li key={t} className="rounded-full border px-3 py-1 text-xs">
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
                  <h3 className="mt-3 text-2xl leading-snug font-semibold">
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

      <CtaPanel
        title={
          <>
            Building something like this? <em className="font-normal">We can help.</em>
          </>
        }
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
