import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            我的部落格
          </Link>
          <div className="flex gap-6">
            <Link href="/books" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              讀書心得
            </Link>
            <Link href="/travel" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              旅遊規劃
            </Link>
            <Link href="/growth" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              個人成長
            </Link>
          </div>
        </div>
        <ThemeToggle />
      </nav>
    </header>
  )
}
