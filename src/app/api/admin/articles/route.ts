import { NextResponse } from 'next/server'
import { saveArticle } from '@/lib/data'
import type { Article } from '@/lib/types'

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const id = body.id || `art-${Date.now()}`
    const slug = body.slug || slugify(body.title || '')
    const article: Article = {
      id,
      title: String(body.title || '').trim(),
      slug: slug || id,
      excerpt: String(body.excerpt || '').trim(),
      content: String(body.content || '').trim(),
      image: String(body.image || '').trim(),
      category: body.category in { depression: 1, traumatismes: 1, anxiete: 1, 'sante-mentale': 1, education: 1 }
        ? body.category
        : 'sante-mentale',
      publishedAt: body.publishedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    saveArticle(article)
    return NextResponse.json({ ok: true, id: article.id })
  } catch (e) {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 })
  }
}
