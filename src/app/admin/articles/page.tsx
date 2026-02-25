import Link from 'next/link'
import { getArticles } from '@/lib/data'
import { CATEGORY_LABELS } from '@/lib/types'
import { DeleteButton } from './DeleteButton'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function AdminArticlesPage() {
  const articles = getArticles()
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Articles</h1>
        <Link href="/admin/articles/nouveau" className="btn-primary">
          Nouvel article
        </Link>
      </div>
      <p className="mt-1 text-gray-600">Modifiez ou supprimez des articles depuis ici.</p>
      {articles.length === 0 ? (
        <p className="mt-8 text-gray-500">Aucun article. <Link href="/admin/articles/nouveau" className="text-calm-600 hover:underline">Créer le premier</Link>.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {articles.map((a) => (
            <li
              key={a.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-warm-200 bg-white p-4"
            >
              <div>
                <span className="text-sm text-calm-600">{CATEGORY_LABELS[a.category]}</span>
                <h2 className="font-medium text-gray-900">{a.title}</h2>
                <time className="text-sm text-gray-500">{formatDate(a.publishedAt)}</time>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/articles/${a.id}`} className="btn-secondary py-2 px-4 text-sm">
                  Modifier
                </Link>
                <DeleteButton articleId={a.id} articleTitle={a.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
