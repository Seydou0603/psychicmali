'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'
import { CATEGORY_LABELS } from '@/lib/types'
import type { Article } from '@/lib/types'

const categories = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label }))

export function ArticleForm({ article }: { article: Article }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content,
    image: article.image,
    category: article.category,
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/articles/${article.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) router.push('/admin/articles')
      else alert('Erreur lors de l’enregistrement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-8">
      <Link href="/admin/articles" className="text-sm text-calm-600 hover:underline">← Retour aux articles</Link>
      <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Titre</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Slug (URL)</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Catégorie</label>
          <select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Article['category'] }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2"
          >
            {categories.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Résumé (extrait)</label>
          <textarea
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Image (URL)</label>
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Contenu</label>
          <textarea
            rows={12}
            required
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-warm-200 px-4 py-2 font-mono text-sm"
          />
        </div>
        <div className="flex gap-4">
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <Link href="/admin/articles" className="btn-secondary">Annuler</Link>
        </div>
      </form>
    </div>
  )
}
