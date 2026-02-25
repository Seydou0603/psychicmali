import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales – Psychic Mali',
  description: 'Mentions légales du site Psychic Mali.',
}

export default function MentionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Mentions légales</h1>
      <div className="prose-psychic mt-8 space-y-6 text-gray-700">
        <p>
          Le site Psychic Mali est un site d’information et de prise de rendez-vous en psychologie et santé mentale.
        </p>
        <p>
          Les informations publiées ont un caractère informatif et ne remplacent pas une consultation professionnelle.
        </p>
        <p>
          Pour toute question relative aux mentions légales et à l’éditeur du site, veuillez utiliser la page Contact.
        </p>
      </div>
    </div>
  )
}
