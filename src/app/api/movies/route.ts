import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'
import { movieSchema } from '@/lib/validations/movie'
import { Prisma } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const durationMin = searchParams.get('durationMin')
    const durationMax = searchParams.get('durationMax')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')
    const genre = searchParams.get('genre')

    const skip = (page - 1) * limit

    const where: Prisma.MovieWhereInput = {
      userId: (session.user as { id: string }).id,
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { originalTitle: { contains: search, mode: 'insensitive' as const } },
        ]
      }),
      ...(durationMin && { duration: { gte: parseInt(durationMin) } }),
      ...(durationMax && { duration: { lte: parseInt(durationMax) } }),
      ...(dateFrom && dateTo && {
        releaseDate: {
          gte: new Date(dateFrom),
          lte: new Date(dateTo)
        }
      }),
      ...(genre ? ({ genres: { has: genre } } as Prisma.MovieWhereInput) : {})
    }

    const [movies, total] = await Promise.all([
      db.movie.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      db.movie.count({ where })
    ])

    const ids = movies.map(m => m.id)
    const grouped = ids.length > 0 ? await db.movieVote.groupBy({
      by: ['movieId'],
      where: { movieId: { in: ids } },
      _sum: { value: true },
      _count: { _all: true },
    }) : []
    const byId = new Map(grouped.map(g => [g.movieId, g]))
    const moviesWithVotes = movies.map(m => {
      const g = byId.get(m.id)
      const count = g?._count?._all ?? 0
      const sum = g?._sum?.value ?? 0
      const positive = Math.max(0, (count + (sum ?? 0)) / 2)
      const rating = count > 0 ? Math.round((positive / count) * 100) : 0
      return { ...m, voteCount: count, rating }
    })

    return NextResponse.json({
      movies: moviesWithVotes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = movieSchema.parse(body)

    const genresArray = Array.isArray(validatedData.genres)
      ? validatedData.genres
      : typeof validatedData.genres === 'string' && validatedData.genres
      ? [validatedData.genres]
      : []

    const createData: Record<string, unknown> = {
      title: validatedData.title,
      originalTitle: validatedData.originalTitle || null,
      description: validatedData.description || null,
      releaseDate: new Date(validatedData.releaseDate),
      duration: validatedData.duration,
      imageUrl: validatedData.imageUrl || null,
      backdropUrl: validatedData.backdropUrl || null,
      tagline: validatedData.tagline || null,
      ageRating: validatedData.ageRating || null,
      voteCount: validatedData.voteCount ?? 0,
      rating: validatedData.rating || null,
      originalLanguage: validatedData.originalLanguage || null,
      status: validatedData.status || null,
      userId: (session.user as { id: string }).id,
    }

    if (validatedData.budget !== undefined && validatedData.budget !== null && `${validatedData.budget}` !== '') {
      createData.budget = Number(validatedData.budget)
    }
    if (validatedData.revenue !== undefined && validatedData.revenue !== null && `${validatedData.revenue}` !== '') {
      createData.revenue = Number(validatedData.revenue)
    }
    if (genresArray.length > 0) createData.genres = genresArray
    if (validatedData.trailerUrl) createData.trailerUrl = validatedData.trailerUrl

    const movie = await db.movie.create({
      data: createData as Prisma.MovieUncheckedCreateInput
    })

    return NextResponse.json(movie, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
