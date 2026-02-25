import { NextResponse } from 'next/server'
import { saveAppointment } from '@/lib/data'
import type { AppointmentRequest } from '@/lib/types'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message, creneau } = body
    if (!name || !email) {
      return NextResponse.json({ error: 'Nom et email requis' }, { status: 400 })
    }
    const appointment: AppointmentRequest = {
      id: generateId(),
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject || '').trim(),
      message: String(message || '').trim(),
      creneau: String(creneau || '').trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    }
    saveAppointment(appointment)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
