'use client'

import { useRouter } from 'next/navigation'

export function DeleteButton({ articleId, articleTitle }: { articleId: string; articleTitle: string }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm(`Supprimer l’article « ${articleTitle} » ?`)) return
    const res = await fetch(`/api/admin/articles/${articleId}`, { method: 'DELETE' })
    if (res.ok) router.refresh()
    else alert('Erreur lors de la suppression')
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
    >
      Supprimer
    </button>
  )
}
