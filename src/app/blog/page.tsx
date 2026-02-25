import Link from 'next/link'
import { getArticles } from '@/lib/data'
import { CATEGORY_LABELS } from '@/lib/types'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BlogPage() {
  const articles = getArticles()
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Blog</h1>
      <p className="mt-2 text-gray-600">
        Articles sur la psychologie, la santé mentale, l&apos;anxiété, les traumatismes et l&apos;éducation psychologique.
      </p>
      {articles.length === 0 ? (
        <p className="mt-12 text-gray-500">Aucun article pour le moment. Revenez bientôt.</p>
      ) : (
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/blog/${article.slug}`}
                className="group block overflow-hidden rounded-2xl border border-warm-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-video bg-calm-100">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-calm-400 text-4xl">📄</div>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-sm font-medium text-calm-600">
                    {CATEGORY_LABELS[article.category]}
                  </span>
                  <h2 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-calm-600">
                    {article.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {article.excerpt}
                  </p>
                  <time className="mt-3 block text-sm text-gray-500" dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
