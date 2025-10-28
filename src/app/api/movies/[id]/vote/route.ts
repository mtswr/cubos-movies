import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params

    const [grouped, my] = await Promise.all([
      db.movieVote.groupBy({
        by: ['movieId'],
        where: { movieId: id },
        _sum: { value: true },
        _count: { _all: true },
      }),
      db.movieVote.findUnique({
        where: { movie_user_unique: { movieId: id, userId: (session.user as { id: string }).id } },
      }),
    ])

    const stats = grouped[0]
    const total = stats?._count?._all ?? 0
    const sum = stats?._sum?.value ?? 0
    const positive = Math.max(0, (total + (sum ?? 0)) / 2)
    const rating = total > 0 ? Math.round((positive / total) * 100) : 0

    return NextResponse.json({
      total,
      positive,
      negative: total - positive,
      rating,
      myVote: my?.value ?? null,
    })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { id } = await params
    const body = await request.json().catch(() => ({}))
    const value = Number(body?.value)
    if (![1, -1].includes(value)) return NextResponse.json({ error: 'Invalid value' }, { status: 400 })

    await db.movieVote.upsert({
      where: { movie_user_unique: { movieId: id, userId: (session.user as { id: string }).id } },
      update: { value },
      create: { movieId: id, userId: (session.user as { id: string }).id, value },
    })

    return NextResponse.json({ success: true })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { id } = await params
    await db.movieVote.delete({ where: { movie_user_unique: { movieId: id, userId: (session.user as { id: string }).id } } }).catch(() => null)
    return NextResponse.json({ success: true })
  } catch (_error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


