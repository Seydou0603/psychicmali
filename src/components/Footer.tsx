import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-warm-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-semibold text-calm-600">Psychic Mali</p>
            <p className="mt-2 text-sm text-gray-600">
              Psychologie et santé mentale. Un espace de confiance et d&apos;écoute.
            </p>
          </div>
          <div>
            <p className="font-medium text-gray-800">Navigation</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-calm-600">Accueil</Link></li>
              <li><Link href="/blog" className="hover:text-calm-600">Blog</Link></li>
              <li><Link href="/rendez-vous" className="hover:text-calm-600">Prendre rendez-vous</Link></li>
              <li><Link href="/contact" className="hover:text-calm-600">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-800">Confidentialité</p>
            <p className="mt-2 text-sm text-gray-600">
              Vos données sont protégées et ne sont jamais partagées. Échanges strictement confidentiels.
            </p>
          </div>
          <div>
            <p className="font-medium text-gray-800">Mentions</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li><Link href="/mentions" className="hover:text-calm-600">Mentions légales</Link></li>
              <li><Link href="/confidentialite" className="hover:text-calm-600">Politique de confidentialité</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-warm-200 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Psychic Mali. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
