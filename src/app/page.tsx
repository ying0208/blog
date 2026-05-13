import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export default function Home() {
  const booksPosts = getAllPosts('books').slice(0, 3)
  const travelPosts = getAllPosts('travel').slice(0, 3)
  const growthPosts = getAllPosts('growth').slice(0, 3)

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold mb-4">歡迎來到我的部落格</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          分享讀書心得、旅遊規劃與個人成長的點點滴滴
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">讀書心得</h2>
          <Link
            href="/books"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            查看全部 →
          </Link>
        </div>
        {booksPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {booksPosts.map(post => (
              <PostCard key={post.slug} post={post} category="books" />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">尚無文章</p>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">旅遊規劃</h2>
          <Link
            href="/travel"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            查看全部 →
          </Link>
        </div>
        {travelPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {travelPosts.map(post => (
              <PostCard key={post.slug} post={post} category="travel" />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">尚無文章</p>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">個人成長</h2>
          <Link
            href="/growth"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            查看全部 →
          </Link>
        </div>
        {growthPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {growthPosts.map(post => (
              <PostCard key={post.slug} post={post} category="growth" />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">尚無文章</p>
        )}
      </section>
    </div>
  )
}
