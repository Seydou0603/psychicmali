import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Nom, email et message requis' }, { status: 400 })
    }
    // Pour l'instant on accepte le formulaire (évite les erreurs côté client).
    // Vous pouvez enregistrer les messages dans un fichier ou envoyer un email ici.
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
