import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { resetPasswordSchema } from '@/lib/validations/auth'

const BCRYPT_SALT_ROUNDS = 12

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, password } = resetPasswordSchema.parse(body)

    const tokenRecord = await db.passwordResetToken.findUnique({ where: { token } })
    const isTokenInvalid = !tokenRecord || tokenRecord.expiresAt < new Date()
    
    if (isTokenInvalid) {
      return NextResponse.json({ error: 'Token inválido ou expirado' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS)

    await db.$transaction([
      db.user.update({ where: { id: tokenRecord.userId }, data: { password: hashedPassword } }),
      db.passwordResetToken.delete({ where: { token } }),
    ])

    return NextResponse.json({ ok: true })
  } catch (_error) {
    return NextResponse.json({ error: 'Erro ao redefinir senha' }, { status: 400 })
  }
}


