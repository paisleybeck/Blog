import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import BlogCard from '@/components/BlogCard'
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'

const socials = [
  { href: '#', icon: FaGithub,   label: 'GitHub',    handle: '@paisley_beck' },
  { href: '#', icon: FaLinkedin, label: 'LinkedIn',  handle: 'Paisley Beck' },
  { href: '#', icon: FaTwitter,  label: 'Twitter/X', handle: '@paisley_beck' },
  { href: '#', icon: FaInstagram,label: 'Instagram', handle: '@paisley_beck' },
  { href: '#', icon: FaYoutube,  label: 'YouTube',   handle: '@paisley_beck' },
  { href: '#', icon: FaTiktok,   label: 'TikTok',    handle: '@paisley_beck' },
]

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Hi, I'm [Your Name]
        </h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          Welcome to my corner of the internet. I write about things I find interesting.
        </p>
      </section>

      {/* About */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">About</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          A short paragraph about yourself. What do you do? What are you interested in?
          Feel free to update this section in <code className="text-sm bg-gray-100 px-1 rounded">app/page.tsx</code>.
        </p>
        <div className="flex flex-col gap-3">
          {socials.map(({ href, icon: Icon, label, handle }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 text-gray-500 hover:text-gray-900 transition-colors w-fit group"
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-sm">
                <span className="font-medium text-gray-700 group-hover:text-gray-900">{label}</span>
                <span className="ml-2 text-gray-400">{handle}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      {posts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold text-gray-900">Recent Posts</h2>
            <Link href="/blog" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              All posts →
            </Link>
          </div>
          <div>
            {posts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
