import Link from 'next/link'
import { getArticles, getAppointments } from '@/lib/data'

export default function AdminDashboard() {
  const articles = getArticles()
  const appointments = getAppointments()
  const pending = appointments.filter((a) => a.status === 'pending').length
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Tableau de bord</h1>
      <p className="mt-1 text-gray-600">Bienvenue dans l’espace d’administration.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Link
          href="/admin/articles"
          className="rounded-xl border border-warm-200 bg-white p-6 shadow-sm hover:shadow-md"
        >
          <h2 className="text-lg font-medium text-gray-900">Articles</h2>
          <p className="mt-2 text-3xl font-semibold text-calm-600">{articles.length}</p>
          <p className="mt-1 text-sm text-gray-500">Gérer et publier des articles</p>
        </Link>
        <Link
          href="/admin/rendez-vous"
          className="rounded-xl border border-warm-200 bg-white p-6 shadow-sm hover:shadow-md"
        >
          <h2 className="text-lg font-medium text-gray-900">Rendez-vous</h2>
          <p className="mt-2 text-3xl font-semibold text-calm-600">{appointments.length}</p>
          <p className="mt-1 text-sm text-gray-500">
            {pending > 0 ? `${pending} en attente` : 'Voir les demandes'}
          </p>
        </Link>
      </div>
    </div>
  )
}
