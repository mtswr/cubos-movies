import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import crypto from 'crypto'
import { forgotPasswordSchema } from '@/lib/validations/auth'
import { sendPasswordResetEmail } from '@/lib/mail'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = forgotPasswordSchema.parse(body)

    const user = await db.user.findUnique({ where: { email } })
    if (!user) {
      return NextResponse.json({ ok: true })
    }

    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000)

    await db.passwordResetToken.create({
      data: { token, userId: user.id, expiresAt },
    })

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `${request.nextUrl.origin}`
    const resetUrl = `${baseUrl}/reset-password?token=${token}`
    const result = await sendPasswordResetEmail(email, resetUrl)

    return NextResponse.json({ ok: true, previewUrl: result.previewUrl })
  } catch (_error) {
    return NextResponse.json({ error: 'Erro ao processar solicitação' }, { status: 400 })
  }
}


