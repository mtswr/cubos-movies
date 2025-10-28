import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { movieSchema } from '@/lib/validations/movie'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const movie = await db.movie.findFirst({
      where: {
        id,
        userId: (session.user as { id: string }).id,
      },
    })

    if (!movie) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    const [grouped, my] = await Promise.all([
      db.movieVote.groupBy({
        by: ['movieId'],
        where: { movieId: movie.id },
        _sum: { value: true },
        _count: { _all: true },
      }),
      db.movieVote.findUnique({
        where: { movie_user_unique: { movieId: movie.id, userId: (session.user as { id: string }).id } },
      }),
    ])
    const stats = grouped[0]
    const total = stats?._count?._all ?? 0
    const sum = stats?._sum?.value ?? 0
    const positive = Math.max(0, (total + (sum ?? 0)) / 2)
    const rating = total > 0 ? Math.round((positive / total) * 100) : 0

    return NextResponse.json({ ...movie, voteCount: total, rating, myVote: my?.value ?? null })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const existing = await db.movie.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    if (existing.userId !== (session.user as { id: string }).id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const validated = movieSchema.parse(body)

    const genresArray = Array.isArray(validated.genres)
      ? validated.genres
      : typeof validated.genres === 'string' && validated.genres
      ? [validated.genres]
      : []

    const updateData: Record<string, unknown> = {
      title: validated.title,
      originalTitle: validated.originalTitle || null,
      description: validated.description || null,
      releaseDate: new Date(validated.releaseDate),
      duration: validated.duration,
      imageUrl: validated.imageUrl || null,
      backdropUrl: validated.backdropUrl || null,
      tagline: validated.tagline || null,
      ageRating: validated.ageRating || null,
      voteCount: validated.voteCount ?? existing.voteCount ?? 0,
      rating: validated.rating || null,
      originalLanguage: validated.originalLanguage || null,
      status: validated.status || null,
    }

    if (validated.budget !== undefined && validated.budget !== null && `${validated.budget}` !== '') {
      updateData.budget = Number(validated.budget)
    } else {
      updateData.budget = null
    }
    if (validated.revenue !== undefined && validated.revenue !== null && `${validated.revenue}` !== '') {
      updateData.revenue = Number(validated.revenue)
    } else {
      updateData.revenue = null
    }
    if (genresArray.length > 0) updateData.genres = genresArray
    if (validated.trailerUrl !== undefined) updateData.trailerUrl = validated.trailerUrl || null

    const updated = await db.movie.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(updated)
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const existing = await db.movie.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    if (existing.userId !== (session.user as { id: string }).id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await db.movie.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


