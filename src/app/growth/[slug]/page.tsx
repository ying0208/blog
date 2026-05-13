import { MDXRemote } from 'next-mdx-remote/rsc'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts('growth')
  return posts.map(post => ({
    slug: post.slug,
  }))
}

export default async function GrowthPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data, content } = getPostBySlug('growth', slug)

  return (
    <div>
      <Link
        href="/growth"
        className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block"
      >
        ← 返回個人成長列表
      </Link>
      <article className="prose dark:prose-invert max-w-none">
        <h1>{data.title}</h1>
        <div className="flex gap-4 items-center text-gray-600 dark:text-gray-400 not-prose">
          <time>{data.date}</time>
          {data.tags && data.tags.length > 0 && (
            <div className="flex gap-2">
              {data.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <MDXRemote source={content} />
      </article>
    </div>
  )
}
