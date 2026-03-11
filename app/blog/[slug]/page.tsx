import { getAllSlugs, getPostBySlug } from '@/lib/posts'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return getAllSlugs()
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let post
  try {
    post = await getPostBySlug(slug)
  } catch {
    notFound()
  }

  return (
    <article>
      <header className="mb-10">
        <time className="text-sm text-gray-400">{post.date}</time>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
          {post.title}
        </h1>
        <p className="mt-2 text-gray-500">{post.description}</p>
      </header>
      <div
        className="prose prose-gray max-w-none"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  )
}
