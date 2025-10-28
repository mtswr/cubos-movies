'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSession } from 'next-auth/react'
import { ThumbsUp, ThumbsDown, ArrowLeft } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AddMovieDrawer } from '@/components/add-movie-drawer'
import { CircularProgress } from '@/components/circular-progress'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatUSDShort, formatDuration, formatDate, toYouTubeEmbed, labelAgeRating, labelMovieStatus, calculateProfit, labelLanguage } from '@/lib/utils'
import { toast } from 'sonner'
import type { ContentRating, MovieStatus } from '@/lib/validations/movie'

interface Movie {
  id: string
  title: string
  originalTitle?: string | null
  description?: string | null
  releaseDate?: string | null
  duration?: number | null
  imageUrl?: string | null
  backdropUrl?: string | null
  tagline?: string | null
  ageRating?: ContentRating | null
  voteCount?: number | null
  rating?: number | null
  originalLanguage?: string | null
  status?: MovieStatus | null
  budget?: number | null
  revenue?: number | null
  genres?: string[]
  trailerUrl?: string | null
  userId: string
  myVote?: 1 | -1 | null
}

function MovieDetailsSkeleton() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative z-10">
        <Header />
      </div>

      <div className="px-4 md:px-8 pt-4">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-10 w-10 rounded-md" />
        </div>
      </div>

      <main className="flex-1 px-4 md:px-8 py-6 font-montserrat">
        <div className="max-w-7xl mx-auto">
          <div className="relative p-2">
            <div className="relative z-[5]">
              {/* Desktop Header */}
              <div className="hidden md:flex items-center justify-between gap-4 mb-6">
                <div className="flex-1">
                  <Skeleton className="h-10 w-3/4 mb-2" />
                  <Skeleton className="h-5 w-1/2" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-10 rounded-md" />
                  <Skeleton className="h-10 w-10 rounded-md" />
                </div>
              </div>

              {/* Mobile Layout */}
              <div className="flex flex-col md:hidden gap-4 items-center text-center">
                <Skeleton className="aspect-[2/3] w-full max-w-[300px] rounded-lg" />
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-10 rounded-md" />
                  <Skeleton className="h-10 w-10 rounded-md" />
                </div>
                <div className="w-full">
                  <Skeleton className="h-8 w-3/4 mx-auto mb-2" />
                  <Skeleton className="h-4 w-1/2 mx-auto" />
                </div>
                <div className="flex items-center gap-3 justify-center w-full">
                  <Card className="dark:bg-[#232225BF] dark:border-0 flex-1 max-w-[120px]">
                    <CardContent className="p-3">
                      <Skeleton className="h-3 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                  </Card>
                  <Card className="dark:bg-[#232225BF] dark:border-0 max-w-[80px]">
                    <CardContent className="p-3">
                      <Skeleton className="h-3 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4 mx-auto" />
                    </CardContent>
                  </Card>
                  <Skeleton className="w-24 h-24 rounded-full" />
                </div>
                <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                  <CardContent>
                    <Skeleton className="h-3 w-16 mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardContent>
                </Card>
                <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                  <CardContent>
                    <Skeleton className="h-3 w-16 mb-2" />
                    <div className="flex flex-wrap gap-2 justify-center">
                      <Skeleton className="h-6 w-20" />
                      <Skeleton className="h-6 w-24" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                  </CardContent>
                </Card>
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                  </div>
                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                  </div>
                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent>
                        <Skeleton className="h-3 w-full mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                  </div>
                  <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                    <CardContent>
                      <Skeleton className="h-3 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden md:grid grid-cols-[300px_1fr] gap-2 md:gap-10 px-4">
                <Skeleton className="aspect-[2/3] w-full rounded-lg" />
                
                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-4">
                    <Skeleton className="h-6 w-3/4" />
                    
                    <div className="flex items-center gap-3 justify-end">
                      <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                        <CardContent>
                          <Skeleton className="h-3 w-full mb-2" />
                          <Skeleton className="h-4 w-3/4" />
                        </CardContent>
                      </Card>
                      <Card className="dark:bg-[#232225BF] dark:border-0">
                        <CardContent>
                          <Skeleton className="h-3 w-12 mb-2 mx-auto" />
                          <Skeleton className="h-4 w-8 mx-auto" />
                        </CardContent>
                      </Card>
                      <Skeleton className="w-32 h-32 rounded-full" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-4">
                    <div className="flex flex-col gap-3">
                      <Card className="dark:bg-[#232225BF] dark:border-0">
                        <CardContent>
                          <Skeleton className="h-3 w-16 mb-2" />
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-3/4" />
                        </CardContent>
                      </Card>
                      <Card className="dark:bg-[#232225BF] dark:border-0">
                        <CardContent>
                          <Skeleton className="h-3 w-16 mb-2" />
                          <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-6 w-20" />
                            <Skeleton className="h-6 w-24" />
                            <Skeleton className="h-6 w-16" />
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                      </div>
                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                      </div>
                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent>
                            <Skeleton className="h-3 w-full mb-2" />
                            <Skeleton className="h-4 w-3/4" />
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default function MovieDetailsPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const { data: session } = useSession()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [showEdit, setShowEdit] = useState(false)

  const fetchMovie = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/movies/${params.id}`)
      if (!res.ok) throw new Error('failed')
      const data = await res.json()
      setMovie(data)
    } catch (_e) {
      toast.error('Filme não encontrado')
    } finally {
      setLoading(false)
    }
  }, [params.id])

  useEffect(() => {
    fetchMovie()
  }, [fetchMovie])

  const profit = useMemo(() => {
    if (!movie) return null
    return calculateProfit(movie.revenue, movie.budget)
  }, [movie])

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/movies/${params.id}`, { method: 'DELETE' })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Falha ao deletar')
      }
      toast.success('Filme deletado')
      router.push('/movies')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao deletar filme'
      toast.error(message)
    } finally {
      setConfirmDelete(false)
    }
  }

  const editDefaults = useMemo(() => {
    if (!movie) return undefined
    return {
      id: movie.id,
      title: movie.title || '',
      originalTitle: movie.originalTitle || '',
      description: movie.description || '',
      releaseDate: movie.releaseDate ? new Date(movie.releaseDate).toISOString() : '',
      duration: movie.duration ?? 0,
      imageUrl: movie.imageUrl || '',
      backdropUrl: movie.backdropUrl || '',
      tagline: movie.tagline || '',
      ageRating: movie.ageRating || undefined,
      voteCount: movie.voteCount ?? 0,
      rating: movie.rating ?? 0,
      originalLanguage: movie.originalLanguage || '',
      status: movie.status || undefined,
      budget: movie.budget ?? undefined,
      revenue: movie.revenue ?? undefined,
      genres: Array.isArray(movie.genres) ? movie.genres : [],
      trailerUrl: movie.trailerUrl || '',
    }
  }, [movie])

  const trailerEmbed = toYouTubeEmbed(movie?.trailerUrl || '')
  const isOwner = !!movie && !!session?.user && (session.user as { id: string }).id === movie.userId

  const submitVote = async (value: 1 | -1) => {
    try {
      const res = await fetch(`/api/movies/${params.id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      })
      if (!res.ok) {
        if (res.status === 401) {
          toast.error('Faça login para votar')
          router.push('/login')
          return
        }
        throw new Error('Falha ao votar')
      }
      fetchMovie()
    } catch (_e) {
      toast.error('Erro ao votar')
    }
  }

  if (loading) {
    return <MovieDetailsSkeleton />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative z-10">
        <Header />
      </div>

      <div className="px-4 md:px-8 pt-4">
        <div className="max-w-7xl mx-auto">
          <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Voltar">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <main className="flex-1 px-4 md:px-8 py-6 font-montserrat">
        <div className="max-w-7xl mx-auto">
          <div className="relative p-2">
            {movie?.backdropUrl && (
              <div className="hidden md:block absolute inset-0 overflow-hidden rounded-lg">
                <Image src={movie.backdropUrl} alt={movie.title} fill className="object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#121113] via-[#121113]/80 to-[#121113]/0" />
              </div>
            )}

            <div className="relative z-[5]">
              <div className="hidden md:flex items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl md:text-4xl font-semibold text-white">{movie?.title}</h1>
                  {!!movie?.originalTitle && (
                    <p className="text-white/80 text-sm md:text-base">Título original: {movie.originalTitle}</p>
                  )}
                </div>
                <div className="flex gap-2 font-sans items-center">
                  <Button variant="ghost" size="icon" onClick={() => submitVote(1)} aria-label="Voto positivo"
                    className={movie?.myVote === 1 ? 'text-emerald-400' : ''}>
                    <ThumbsUp className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => submitVote(-1)} aria-label="Voto negativo"
                    className={movie?.myVote === -1 ? 'text-red-400' : ''}>
                    <ThumbsDown className="h-5 w-5" />
                  </Button>

                  {isOwner && (
                    <>
                      <Button variant="secondary" onClick={() => setConfirmDelete(true)}>Deletar</Button>
                      <Button onClick={() => setShowEdit(true)}>Editar</Button>
                    </>
                  )}
                </div>
              </div>
              <div className="flex flex-col md:hidden gap-4 items-center text-center">
                <div className="w-full max-w-[300px]">
                  {movie?.imageUrl ? (
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
                      <Image src={movie.imageUrl} alt={movie.title || ''} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-[2/3] rounded-lg bg-muted"></div>
                  )}
                </div>
                <div className="flex gap-2 font-sans items-center justify-center">
                  <Button variant="ghost" size="icon" onClick={() => submitVote(1)} aria-label="Voto positivo"
                    className={movie?.myVote === 1 ? 'text-emerald-400' : ''}>
                    <ThumbsUp className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => submitVote(-1)} aria-label="Voto negativo"
                    className={movie?.myVote === -1 ? 'text-red-400' : ''}>
                    <ThumbsDown className="h-5 w-5" />
                  </Button>

                  {isOwner && (
                    <>
                      <Button variant="secondary" onClick={() => setConfirmDelete(true)}>Deletar</Button>
                      <Button onClick={() => setShowEdit(true)}>Editar</Button>
                    </>
                  )}
                </div>
                <div>
                  <h1 className="text-2xl font-semibold text-white">{movie?.title}</h1>
                  {!!movie?.originalTitle && (
                    <p className="text-white/80 text-sm mt-1">Título original: {movie.originalTitle}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 justify-center w-full">
                  <Card className="dark:bg-[#232225BF] dark:border-0 flex-1 max-w-[120px]">
                    <CardContent className="font-bold p-3">
                      <div className="text-[10px] text-muted-foreground mb-1">CLASSIFICAÇÃO</div>
                      <div className="text-xs">{labelAgeRating(movie?.ageRating)}</div>
                    </CardContent>
                  </Card>

                  <Card className="dark:bg-[#232225BF] dark:border-0 max-w-[80px]">
                    <CardContent className="font-bold flex flex-col justify-center items-center p-3">
                      <div className="text-[10px] text-muted-foreground mb-1">VOTOS</div>
                      <div className="text-xs">{movie?.voteCount ?? ''}</div>
                    </CardContent>
                  </Card>

                  <div className="flex items-center justify-center font-bold">
                    <div className="w-24 h-24 relative">
                      <CircularProgress
                        value={Math.round(movie?.rating ?? 0)}
                        size={96}
                        showLabel={false}
                        className="stroke-white/25"
                        progressClassName="stroke-[#FFE000]"
                        strokeWidth={8}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[#FFE000] text-xl font-bold">{Math.round(movie?.rating ?? 0)}<span className="text-white text-sm">%</span></span>
                      </div>
                    </div>
                  </div>
                </div>
                {!!movie?.tagline && (
                  <p className="italic text-muted-foreground">{movie.tagline}</p>
                )}
                {!!movie?.description && (
                  <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                    <CardContent className="font-normal">
                      <h3 className="text-xs font-bold tracking-wide mb-2">SINOPSE</h3>
                      <p className="text-sm leading-relaxed text-foreground/90 text-left">{movie.description}</p>
                    </CardContent>
                  </Card>
                )}
                {Array.isArray(movie?.genres) && movie!.genres.length > 0 && (
                  <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                    <CardContent className="font-bold">
                      <h3 className="text-xs tracking-wide mb-2">GÊNEROS</h3>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {movie!.genres.map((g: string) => (
                          <span key={g} className="text-xs font-semibold uppercase bg-primary/10 dark:bg-[#C150FF2E] text-primary px-2 py-1 rounded-[2px]">{g}</span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">LANÇAMENTO</div>
                        <div className="text-sm">{formatDate(movie?.releaseDate)}</div>
                      </CardContent>
                    </Card>

                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">DURAÇÃO</div>
                        <div className="text-sm">{formatDuration(movie?.duration)}</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">SITUAÇÃO</div>
                        <div className="text-sm">{labelMovieStatus(movie?.status)}</div>
                      </CardContent>
                    </Card>

                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">IDIOMA</div>
                        <div className="text-sm">{labelLanguage(movie?.originalLanguage)}</div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex gap-3">
                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">ORÇAMENTO</div>
                        <div className="text-sm">{formatUSDShort(movie?.budget)}</div>
                      </CardContent>
                    </Card>

                    <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                      <CardContent className="font-bold">
                        <div className="text-[10px] text-muted-foreground mb-1">RECEITA</div>
                        <div className="text-sm">{formatUSDShort(movie?.revenue)}</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="dark:bg-[#232225BF] dark:border-0 w-full">
                    <CardContent className="font-bold">
                      <div className="text-[10px] text-muted-foreground mb-1">LUCRO</div>
                      <div className="text-sm">{formatUSDShort(profit)}</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="hidden md:grid grid-cols-[300px_1fr] gap-2 md:gap-10 px-4">
                <div className="w-full md:w-[300px]">
                  {movie?.imageUrl ? (
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
                      <Image src={movie.imageUrl} alt={movie.title} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-[2/3] rounded-lg bg-muted"></div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-4">
                    <div>
                      {!!movie?.tagline && (
                        <p className="italic text-muted-foreground">{movie.tagline}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-3 justify-end">
                      <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                        <CardContent className="font-bold">
                          <div className="text-[10px] text-muted-foreground mb-1">CLASSIFICAÇÃO INDICATIVA</div>
                          <div className="text-sm">{labelAgeRating(movie?.ageRating)}</div>
                        </CardContent>
                      </Card>

                      <Card className="dark:bg-[#232225BF] dark:border-0">
                        <CardContent className="font-bold flex flex-col justify-center items-center">
                          <div className="text-[10px] text-muted-foreground mb-1">VOTOS</div>
                          <div className="text-sm">{movie?.voteCount ?? ''}</div>
                        </CardContent>
                      </Card>

                      <div className="flex items-center justify-center font-bold">
                        <div className="w-32 h-32 relative -m-4">
                          <CircularProgress
                            value={Math.round(movie?.rating ?? 0)}
                            size={128}
                            showLabel={false}
                            className="stroke-white/25"
                            progressClassName="stroke-[#FFE000]"
                            strokeWidth={10}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[#FFE000] text-2xl font-bold">{Math.round(movie?.rating ?? 0)}<span className="text-white text-lg">%</span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-4">
                    <div className="flex flex-col gap-3">
                      {!!movie?.description && (
                        <Card className="dark:bg-[#232225BF] dark:border-0">
                          <CardContent className="font-normal">
                            <h3 className="text-xs font-bold tracking-wide mb-2">SINOPSE</h3>
                            <p className="text-sm leading-relaxed text-foreground/90">{movie.description}</p>
                          </CardContent>
                        </Card>
                      )}

                      {Array.isArray(movie?.genres) && movie!.genres.length > 0 && (
                        <Card className="dark:bg-[#232225BF] dark:border-0">
                          <CardContent className="font-bold">
                            <h3 className="text-xs tracking-wide mb-2">GÊNEROS</h3>
                            <div className="flex flex-wrap gap-2">
                              {movie!.genres.map((g: string) => (
                                <span key={g} className="text-xs font-semibold uppercase bg-primary/10 dark:bg-[#C150FF2E] text-primary px-2 py-1 rounded-[2px]">{g}</span>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    <div className="flex flex-col gap-3">

                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">LANÇAMENTO</div>
                            <div className="text-sm">{formatDate(movie?.releaseDate)}</div>
                          </CardContent>
                        </Card>

                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">DURAÇÃO</div>
                            <div className="text-sm">{formatDuration(movie?.duration)}</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">SITUAÇÃO</div>
                            <div className="text-sm">{labelMovieStatus(movie?.status)}</div>
                          </CardContent>
                        </Card>

                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">IDIOMA</div>
                            <div className="text-sm">{labelLanguage(movie?.originalLanguage)}</div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="flex gap-3">
                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">ORÇAMENTO</div>
                            <div className="text-sm">{formatUSDShort(movie?.budget)}</div>
                          </CardContent>
                        </Card>

                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">RECEITA</div>
                            <div className="text-sm">{formatUSDShort(movie?.revenue)}</div>
                          </CardContent>
                        </Card>

                        <Card className="dark:bg-[#232225BF] dark:border-0 flex-1">
                          <CardContent className="font-bold">
                            <div className="text-[10px] text-muted-foreground mb-1">LUCRO</div>
                            <div className="text-sm">{formatUSDShort(profit)}</div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {trailerEmbed && (
            <div className="mt-10">
              <h3 className="text-lg font-semibold mb-3">Trailer</h3>
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full rounded-lg"
                  src={`${trailerEmbed}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogHeader>
          <DialogTitle>Remover filme?</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <p>Essa ação não pode ser desfeita.</p>
        </DialogContent>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setConfirmDelete(false)}>Cancelar</Button>
          <Button variant="destructive" onClick={handleDelete}>Deletar</Button>
        </DialogFooter>
      </Dialog>

      <AddMovieDrawer
        open={showEdit}
        onOpenChange={setShowEdit}
        onSuccess={fetchMovie}
        mode="edit"
        defaultValues={editDefaults}
      />
    </div>
  )
}