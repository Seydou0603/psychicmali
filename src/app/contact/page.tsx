'use client'

import { useState } from 'react'

const contact = {
  email: 'contact@psychicmali.com',
  phone: '+223 XX XX XX XX',
  whatsapp: 'https://wa.me/223XXXXXXXX',
  facebook: 'https://facebook.com/psychicmali',
  instagram: 'https://instagram.com/psychicmali',
}

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      })
      setSent(true)
      form.reset()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Contact</h1>
      <p className="mt-2 text-gray-600">
        Une question ? Envoyez-nous un message ou utilisez les coordonnées ci-dessous.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Coordonnées</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <span className="text-gray-500">Email :</span>{' '}
              <a href={`mailto:${contact.email}`} className="text-calm-600 hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <span className="text-gray-500">Téléphone / WhatsApp :</span>{' '}
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-calm-600 hover:underline">
                {contact.phone}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-4">
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-calm-600"
              aria-label="Facebook"
            >
              Facebook
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-calm-600"
              aria-label="Instagram"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium text-gray-900">Formulaire de contact</h2>
          {sent ? (
            <p className="mt-4 text-calm-600">Votre message a bien été envoyé. Nous vous répondrons rapidement.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1 block w-full rounded-lg border border-warm-200 px-4 py-2 focus:border-calm-400 focus:ring-calm-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 block w-full rounded-lg border border-warm-200 px-4 py-2 focus:border-calm-400 focus:ring-calm-400"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 block w-full rounded-lg border border-warm-200 px-4 py-2 focus:border-calm-400 focus:ring-calm-400"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
                {loading ? 'Envoi...' : 'Envoyer'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
