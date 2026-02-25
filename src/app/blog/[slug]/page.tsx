import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticleBySlug, getArticles } from '@/lib/data'
import { CATEGORY_LABELS } from '@/lib/types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export async function generateStaticParams() {
  const articles = getArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug)
  if (!article) notFound()
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href="/blog" className="text-sm text-calm-600 hover:underline">
        ← Retour au blog
      </Link>
      <header className="mt-6">
        <span className="text-sm font-medium text-calm-600">
          {CATEGORY_LABELS[article.category]}
        </span>
        <h1 className="mt-2 text-3xl font-semibold text-gray-900 sm:text-4xl">
          {article.title}
        </h1>
        <time className="mt-3 block text-gray-500" dateTime={article.publishedAt}>
          {formatDate(article.publishedAt)}
        </time>
      </header>
      {article.image && (
        <div className="mt-8 aspect-video overflow-hidden rounded-xl bg-calm-100">
          <img src={article.image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
      <div className="prose-psychic mt-8 whitespace-pre-wrap text-gray-700">
        {article.content.split('\n').map((block, i) => {
          if (block.startsWith('## ')) {
            return <h2 key={i} className="mt-8 text-xl font-semibold text-gray-900">{block.slice(3)}</h2>
          }
          if (block.startsWith('- ')) {
            const items = block.split('\n').filter(Boolean).map((line) => line.replace(/^- /, ''))
            return (
              <ul key={i} className="mt-4 list-disc pl-6 space-y-1">
                {items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            )
          }
          if (block.trim()) return <p key={i} className="mt-4">{block}</p>
          return null
        })}
      </div>
      <p className="mt-12">
        <Link href="/blog" className="text-calm-600 hover:underline">
          ← Retour au blog
        </Link>
      </p>
    </article>
  )
}
