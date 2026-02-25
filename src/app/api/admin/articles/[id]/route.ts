import { NextResponse } from 'next/server'
import { getArticleById, saveArticle, deleteArticle } from '@/lib/data'
import type { Article } from '@/lib/types'

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const existing = getArticleById(params.id)
    if (!existing) return NextResponse.json({ error: 'Article introuvable' }, { status: 404 })
    const article: Article = {
      ...existing,
      title: String(body.title ?? existing.title).trim(),
      slug: body.slug ? String(body.slug).trim() : slugify(body.title || existing.title),
      excerpt: String(body.excerpt ?? existing.excerpt).trim(),
      content: String(body.content ?? existing.content).trim(),
      image: String(body.image ?? existing.image).trim(),
      category: body.category ?? existing.category,
      updatedAt: new Date().toISOString(),
    }
    saveArticle(article)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    deleteArticle(params.id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 })
  }
}
