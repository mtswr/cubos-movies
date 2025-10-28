import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sendMovieReleaseReminder } from '@/lib/mail'

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const moviesToRemind = await db.movie.findMany({
      where: {
        releaseDate: {
          gte: today,
          lt: tomorrow,
        },
        releaseReminderSent: false,
      },
      include: {
        user: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    })

    const results = []

    for (const movie of moviesToRemind) {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.VERCEL_URL 
          ? `https://${process.env.VERCEL_URL}` 
          : 'http://localhost:3000'
        
        const movieUrl = `${baseUrl}/movies/${movie.id}`
        
        const emailResult = await sendMovieReleaseReminder(
          movie.user.email,
          movie.title,
          movieUrl
        )

        await db.movie.update({
          where: { id: movie.id },
          data: { releaseReminderSent: true },
        })

        results.push({
          movieId: movie.id,
          title: movie.title,
          email: movie.user.email,
          status: 'sent',
          previewUrl: emailResult.previewUrl,
        })
      } catch (error) {
        results.push({
          movieId: movie.id,
          title: movie.title,
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      }
    }

    return NextResponse.json({
      success: true,
      processed: moviesToRemind.length,
      results,
    })
  } catch (error) {
    console.error('Cron job error:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    )
  }
}

