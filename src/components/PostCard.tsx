import Link from 'next/link'
import type { Post } from '@/lib/posts'

type PostCardProps = {
  post: Post
  category: string
}

export default function PostCard({ post, category }: PostCardProps) {
  return (
    <Link
      href={`/${category}/${post.slug}`}
      className="block p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
    >
      <h3 className="text-xl font-semibold mb-2 hover:text-blue-600 dark:hover:text-blue-400">
        {post.title}
      </h3>
      <time className="text-sm text-gray-500 dark:text-gray-400 mb-3 block">
        {post.date}
      </time>
      {post.description && (
        <p className="text-gray-700 dark:text-gray-300 mb-3">
          {post.description}
        </p>
      )}
      {post.tags && post.tags.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
