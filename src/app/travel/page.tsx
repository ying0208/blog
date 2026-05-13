import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'

export default function TravelPage() {
  const posts = getAllPosts('travel')

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">旅遊規劃</h1>
      {posts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} category="travel" />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-400">尚無文章</p>
      )}
    </div>
  )
}
