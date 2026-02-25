import { Article, AppointmentRequest } from './types'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const ARTICLES_FILE = path.join(DATA_DIR, 'articles.json')
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json')

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

function readJson<T>(filePath: string, defaultValue: T): T {
  ensureDataDir()
  if (!fs.existsSync(filePath)) {
    return defaultValue
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(raw) as T
  } catch {
    return defaultValue
  }
}

function writeJson<T>(filePath: string, data: T) {
  ensureDataDir()
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

export function getArticles(): Article[] {
  const articles = readJson<Article[]>(ARTICLES_FILE, [])
  return articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getArticleBySlug(slug: string): Article | null {
  return getArticles().find((a) => a.slug === slug) ?? null
}

export function getArticleById(id: string): Article | null {
  return getArticles().find((a) => a.id === id) ?? null
}

export function saveArticle(article: Article) {
  const articles = getArticles()
  const index = articles.findIndex((a) => a.id === article.id)
  if (index >= 0) {
    articles[index] = article
  } else {
    articles.push(article)
  }
  writeJson(ARTICLES_FILE, articles)
}

export function deleteArticle(id: string) {
  const articles = getArticles().filter((a) => a.id !== id)
  writeJson(ARTICLES_FILE, articles)
}

export function getAppointments(): AppointmentRequest[] {
  const list = readJson<AppointmentRequest[]>(APPOINTMENTS_FILE, [])
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function saveAppointment(appointment: AppointmentRequest) {
  const list = getAppointments()
  list.unshift(appointment)
  writeJson(APPOINTMENTS_FILE, list)
}

export function updateAppointmentStatus(id: string, status: AppointmentRequest['status']) {
  const list = getAppointments()
  const item = list.find((a) => a.id === id)
  if (item) {
    item.status = status
    writeJson(APPOINTMENTS_FILE, list)
  }
}
