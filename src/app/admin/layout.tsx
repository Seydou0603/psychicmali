import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-warm-100">
      <header className="border-b border-warm-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/admin" className="font-semibold text-calm-600">
            Psychic Mali – Admin
          </Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/admin" className="text-gray-600 hover:text-calm-600">Tableau de bord</Link>
            <Link href="/admin/articles" className="text-gray-600 hover:text-calm-600">Articles</Link>
            <Link href="/admin/rendez-vous" className="text-gray-600 hover:text-calm-600">Rendez-vous</Link>
            <Link href="/" className="text-gray-500 hover:text-gray-700">Voir le site</Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  )
}
