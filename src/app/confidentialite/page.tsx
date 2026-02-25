import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité – Psychic Mali',
  description: 'Politique de confidentialité et protection des données.',
}

export default function ConfidentialitePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold text-gray-900">Politique de confidentialité</h1>
      <div className="prose-psychic mt-8 space-y-6 text-gray-700">
        <p>
          Psychic Mali s’engage à protéger vos données personnelles. Les informations que vous nous communiquez
          (nom, email, message, créneaux de rendez-vous) sont utilisées uniquement pour répondre à vos demandes
          et gérer les rendez-vous.
        </p>
        <p>
          <strong>Nous ne partageons pas</strong> vos données avec des tiers. Elles restent strictement confidentielles,
          conformément au secret professionnel et à l’éthique de la pratique en psychologie.
        </p>
        <p>
          Le site utilise le protocole HTTPS pour sécuriser les échanges. Vous pouvez à tout moment nous demander
          l’accès, la rectification ou l’effacement de vos données en nous contactant.
        </p>
      </div>
    </div>
  )
}
