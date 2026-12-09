import Link from "next/link"

import { blogCategories } from "@/data/blog"

import { PostCover } from "./post-cover"
import { formatDate, type Post } from "@/lib/content"
import { cn } from "@/lib/utils"

export function CategoryNav({ active }: { active?: string }) {
  const items = [{ slug: "", name: "All posts" }, ...blogCategories]
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => {
          const href = c.slug ? `/blog/category/${c.slug}` : "/blog"
          const isActive = (active ?? "") === c.slug
          return (
            <li key={c.slug || "all"}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors",
                  isActive
                    ? "border-transparent bg-foreground text-background"
                    : "text-muted-foreground hover:border-border-strong hover:text-foreground",
                )}
              >
                {c.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const categoryName = (slug: string) => blogCategories.find((c) => c.slug === slug)?.name ?? slug

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <p className={cn("font-mono text-xs text-muted-foreground", className)}>
      <span className="text-accent-text">{categoryName(post.category)}</span>
      <span aria-hidden> · </span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden> · </span>
      {post.metadata.readingTime} min read
    </p>
  )
}

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="py-12 text-muted-foreground">No posts in this category yet.</p>
  }
  return (
    <ol className="border-t">
      {posts.map((post) => (
        <li key={post.slug} className="reveal border-b">
          <article className="group grid gap-4 py-8 md:grid-cols-12 md:items-center md:gap-8">
            <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden className="md:col-span-3">
              <PostCover
                slug={post.slug}
                category={post.category}
                showLabel={false}
                className="aspect-[4/3] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
              />
            </Link>
            <div className="md:col-span-9">
              <PostMeta post={post} className="mb-3" />
              <h2 className="text-2xl leading-snug font-medium md:text-3xl">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors group-hover:text-accent-text"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">{post.description}</p>
            </div>
          </article>
        </li>
      ))}
    </ol>
  )
}
