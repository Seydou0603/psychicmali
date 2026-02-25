'use client'

import { useState } from 'react'

export default function RendezVousPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      const res = await fetch('/api/rendez-vous', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
          creneau: data.get('creneau'),
        }),
      })
      if (!res.ok) throw new Error('Erreur lors de l\'envoi')
      setSent(true)
      form.reset()
    } catch {
      setError('Une erreur est survenue. Vous pouvez nous contacter par email ou téléphone.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-24 text-center">
        <div className="rounded-2xl border border-calm-200 bg-calm-50 p-8">
          <p className="text-2xl text-calm-600">✓ Demande envoyée</p>
          <p className="mt-4 text-gray-600">
            Votre demande de rendez-vous a bien été reçue. Nous vous recontacterons rapidement pour confirmer le créneau.
          </p>
          <p className="mt-6 text-sm text-gray-500">
            En cas d&apos;urgence, n&apos;hésitez pas à nous joindre par téléphone ou WhatsApp (voir page Contact).
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Prendre rendez-vous</h1>
      <p className="mt-2 text-gray-600">
        Remplissez le formulaire ci-dessous. Nous vous recontacterons pour confirmer votre rendez-vous.
      </p>
      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
        )}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1 block w-full rounded-lg border border-warm-200 bg-white px-4 py-3 text-gray-900 focus:border-calm-400 focus:ring-calm-400"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 block w-full rounded-lg border border-warm-200 bg-white px-4 py-3 text-gray-900 focus:border-calm-400 focus:ring-calm-400"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
            Sujet
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Ex. Première consultation, suivi..."
            className="mt-1 block w-full rounded-lg border border-warm-200 bg-white px-4 py-3 text-gray-900 focus:border-calm-400 focus:ring-calm-400"
          />
        </div>
        <div>
          <label htmlFor="creneau" className="block text-sm font-medium text-gray-700">
            Créneau souhaité
          </label>
          <input
            id="creneau"
            name="creneau"
            type="text"
            placeholder="Ex. Mardi après-midi, mercredi matin..."
            className="mt-1 block w-full rounded-lg border border-warm-200 bg-white px-4 py-3 text-gray-900 focus:border-calm-400 focus:ring-calm-400"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Décrivez brièvement votre demande si vous le souhaitez..."
            className="mt-1 block w-full rounded-lg border border-warm-200 bg-white px-4 py-3 text-gray-900 focus:border-calm-400 focus:ring-calm-400"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-50"
        >
          {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
        </button>
      </form>
      <p className="mt-6 text-sm text-gray-500">
        Vos informations sont traitées de manière confidentielle et ne sont jamais partagées.
      </p>
    </div>
  )
}
