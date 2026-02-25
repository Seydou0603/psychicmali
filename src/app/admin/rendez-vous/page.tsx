import { getAppointments } from '@/lib/data'
import { StatusButtons } from './StatusButtons'

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const statusLabels: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmé',
  cancelled: 'Annulé',
}

export default function AdminRendezVousPage() {
  const appointments = getAppointments()
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Demandes de rendez-vous</h1>
      <p className="mt-1 text-gray-600">
        Les demandes sont listées ci-dessous. Vous pouvez les confirmer ou les annuler après avoir recontacté le client.
      </p>
      {appointments.length === 0 ? (
        <p className="mt-8 text-gray-500">Aucune demande pour le moment.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {appointments.map((a) => (
            <li
              key={a.id}
              className="rounded-xl border border-warm-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-900">{a.name}</p>
                  <p className="text-calm-600">{a.email}</p>
                  {a.subject && <p className="mt-2 text-gray-600">Sujet : {a.subject}</p>}
                  {a.creneau && <p className="text-gray-600">Créneau souhaité : {a.creneau}</p>}
                  {a.message && (
                    <p className="mt-2 text-sm text-gray-500 border-l-2 border-warm-200 pl-3">{a.message}</p>
                  )}
                  <time className="mt-2 block text-sm text-gray-400">{formatDate(a.createdAt)}</time>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-sm ${
                    a.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    a.status === 'cancelled' ? 'bg-gray-100 text-gray-600' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {statusLabels[a.status] || a.status}
                  </span>
                  <StatusButtons id={a.id} status={a.status} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
