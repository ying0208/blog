import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export default function GrowthPage() {
  const posts = getAllPosts('growth')

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">個人成長</h1>
      {posts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} category="growth" />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">尚無文章</p>
      )}
    </div>
  )
}
