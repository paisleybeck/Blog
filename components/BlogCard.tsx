import Link from 'next/link'
import type { PostMeta } from '@/lib/posts'

export default function BlogCard({ slug, title, date, description }: PostMeta) {
  return (
    <Link href={`/blog/${slug}`} className="block group">
      <article className="py-6 border-b border-gray-100">
        <time className="text-sm text-gray-400">{date}</time>
        <h2 className="mt-1 text-lg font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">
          {title}
        </h2>
        <p className="mt-1 text-gray-600 text-sm leading-relaxed">{description}</p>
      </article>
    </Link>
  )
}
