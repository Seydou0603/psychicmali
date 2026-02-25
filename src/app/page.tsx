import Link from 'next/link'

const values = [
  {
    title: 'Confidentialité',
    description: 'Toutes les informations partagées restent strictement confidentielles. Votre parole est protégée.',
    icon: '🔒',
  },
  {
    title: 'Écoute',
    description: 'Un espace sans jugement pour être entendu et compris, à votre rythme.',
    icon: '👂',
  },
  {
    title: 'Accompagnement',
    description: 'Un soutien bienveillant pour avancer vers un mieux-être mental et émotionnel.',
    icon: '🤝',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-calm-50 to-warm-50 px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Psychic Mali
          </h1>
          <p className="mt-4 text-lg text-gray-600 sm:text-xl">
            Psychologie et santé mentale au Mali. Un espace numérique professionnel, bienveillant et rassurant.
          </p>
          <p className="mt-6 text-xl font-medium text-calm-600">
            « Chaque pas vers la parole est un pas vers le mieux-être. »
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/rendez-vous" className="btn-primary w-full sm:w-auto">
              Prendre rendez-vous
            </Link>
            <Link href="/blog" className="btn-secondary w-full sm:w-auto">
              Lire les articles
            </Link>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="border-t border-warm-200 bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold text-gray-900 sm:text-3xl">
            Nos valeurs
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
            Psychic Mali repose sur des principes qui garantissent un cadre de confiance et de respect.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-warm-200 bg-warm-50/50 p-6 text-center shadow-sm"
              >
                <span className="text-3xl" role="img" aria-hidden>{v.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{v.title}</h3>
                <p className="mt-2 text-gray-600">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="border-t border-warm-200 bg-calm-50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-gray-900">
            Prêt à en parler ?
          </h2>
          <p className="mt-3 text-gray-600">
            Prenez rendez-vous ou parcourez nos articles pour en savoir plus sur la santé mentale.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/rendez-vous" className="btn-primary w-full sm:w-auto">
              Prendre rendez-vous
            </Link>
            <Link href="/contact" className="btn-secondary w-full sm:w-auto">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
