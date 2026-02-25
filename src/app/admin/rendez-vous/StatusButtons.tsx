'use client'

import { useRouter } from 'next/navigation'

export function StatusButtons({ id, status }: { id: string; status: string }) {
  const router = useRouter()

  async function updateStatus(newStatus: 'pending' | 'confirmed' | 'cancelled') {
    await fetch(`/api/admin/rendez-vous/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      {status !== 'confirmed' && (
        <button
          type="button"
          onClick={() => updateStatus('confirmed')}
          className="rounded-lg bg-green-600 px-3 py-1.5 text-sm text-white hover:bg-green-700"
        >
          Confirmer
        </button>
      )}
      {status !== 'cancelled' && (
        <button
          type="button"
          onClick={() => updateStatus('cancelled')}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
        >
          Annuler
        </button>
      )}
      {status !== 'pending' && (
        <button
          type="button"
          onClick={() => updateStatus('pending')}
          className="rounded-lg border border-amber-300 px-3 py-1.5 text-sm text-amber-700 hover:bg-amber-50"
        >
          En attente
        </button>
      )}
    </div>
  )
}
