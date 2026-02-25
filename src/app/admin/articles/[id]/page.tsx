import { notFound } from 'next/navigation'
import { getArticleById } from '@/lib/data'
import { ArticleForm } from './ArticleForm'

export default function EditArticlePage({ params }: { params: { id: string } }) {
  const article = getArticleById(params.id)
  if (!article) notFound()
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Modifier l’article</h1>
      <ArticleForm article={article} />
    </div>
  )
}
