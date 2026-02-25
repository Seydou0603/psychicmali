export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  category: 'depression' | 'traumatismes' | 'anxiete' | 'sante-mentale' | 'education'
  publishedAt: string
  updatedAt?: string
}

export interface AppointmentRequest {
  id: string
  name: string
  email: string
  subject: string
  message: string
  creneau: string
  createdAt: string
  status: 'pending' | 'confirmed' | 'cancelled'
}

export const CATEGORY_LABELS: Record<Article['category'], string> = {
  depression: 'Dépression',
  traumatismes: 'Traumatismes',
  anxiete: 'Anxiété',
  'sante-mentale': 'Santé mentale',
  education: 'Éducation psychologique',
}
