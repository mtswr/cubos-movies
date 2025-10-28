import nodemailer from 'nodemailer'

export async function createTestTransport() {
  const testAccount = await nodemailer.createTestAccount()
  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  })
  return transporter
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  const transporter = await createTestTransport()
  const info = await transporter.sendMail({
    from: 'no-reply@cubos-movies.dev',
    to,
    subject: 'Redefinição de senha',
    text: `Clique no link para redefinir sua senha: ${resetUrl}`,
    html: `<p>Clique no link para redefinir sua senha:</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  })
  return {
    messageId: info.messageId,
    previewUrl: nodemailer.getTestMessageUrl(info),
  }
}

export async function sendMovieReleaseReminder(to: string, movieTitle: string, movieUrl: string) {
  const transporter = await createTestTransport()
  const info = await transporter.sendMail({
    from: 'no-reply@cubos-movies.dev',
    to,
    subject: `🎬 ${movieTitle} foi lançado hoje!`,
    text: `O filme "${movieTitle}" que você cadastrou foi lançado hoje! Acesse: ${movieUrl}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8E4EC6;">🎬 Lançamento de Filme!</h2>
        <p>O filme <strong>"${movieTitle}"</strong> que você cadastrou foi lançado hoje!</p>
        <p>
          <a href="${movieUrl}" style="display: inline-block; padding: 12px 24px; background-color: #8E4EC6; color: white; text-decoration: none; border-radius: 4px;">
            Ver Detalhes do Filme
          </a>
        </p>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">
          Este é um lembrete automático da sua coleção de filmes.
        </p>
      </div>
    `,
  })
  return {
    messageId: info.messageId,
    previewUrl: nodemailer.getTestMessageUrl(info),
  }
}


