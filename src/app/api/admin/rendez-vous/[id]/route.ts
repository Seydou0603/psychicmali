import { NextResponse } from 'next/server'
import { updateAppointmentStatus } from '@/lib/data'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const status = body.status
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return NextResponse.json({ error: 'Statut invalide' }, { status: 400 })
    }
    updateAppointmentStatus(params.id, status)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 })
  }
}
