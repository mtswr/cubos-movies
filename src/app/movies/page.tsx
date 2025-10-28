'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { Skeleton } from '@/components/ui/skeleton'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MovieCard } from '@/components/movie-card'
import { Pagination } from '@/components/pagination'
import { FiltersModal } from '@/components/filters-modal'
import { AddMovieDrawer } from '@/components/add-movie-drawer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MovieFilterInput } from '@/lib/validations/movie'

interface Movie {
  id: string
  title: string
  genres?: string[]
  imageUrl?: string
  rating?: number
}

interface MoviesResponse {
  movies: Movie[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<MovieFilterInput>({
    search: '',
    duration: { min: undefined, max: undefined },
    releaseDate: { from: '', to: '' },
    genre: '',
  })
  const [showFilters, setShowFilters] = useState(false)
  const [showAddMovie, setShowAddMovie] = useState(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout>()

  const fetchMovies = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
      })
      
      if (filters.search) params.set('search', filters.search)
      if (filters.duration?.min) params.set('durationMin', filters.duration.min.toString())
      if (filters.duration?.max) params.set('durationMax', filters.duration.max.toString())
      if (filters.releaseDate?.from) params.set('dateFrom', filters.releaseDate.from)
      if (filters.releaseDate?.to) params.set('dateTo', filters.releaseDate.to)
      if (filters.genre) params.set('genre', filters.genre)

      const response = await fetch(`/api/movies?${params}`)
      if (!response.ok) return

      const data: MoviesResponse = await response.json()
      await new Promise(resolve => setTimeout(resolve, 150))
      
      setMovies(data.movies)
      setTotalPages(data.pagination.pages)
    } catch (_error) {
    } finally {
      setLoading(false)
    }
  }, [currentPage, filters])

  useEffect(() => {
    fetchMovies()
  }, [fetchMovies])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current)
    searchTimeoutRef.current = setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: value }))
    }, 500)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleApplyFilters = (newFilters: MovieFilterInput) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen login-background flex flex-col">
      <div className="relative z-10">
        <Header />
      </div>
      
      <main className="flex-1 px-6 py-8 relative z-10">
        <div className="w-full">
        <div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-end">
            <div className="relative w-full lg:max-w-md">
              <Input
                type="text"
                placeholder="Pesquise por filmes"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pr-10 rounded-[4px]"
              />
              <Image src="/search-icon-alt.svg" alt="Buscar" width={20} height={20} className="absolute right-3 top-1/2 -translate-y-1/2 dark:hidden" />
              <Image src="/search-icon.svg" alt="Buscar" width={20} height={20} className="absolute right-3 top-1/2 -translate-y-1/2 hidden dark:block" />
            </div>

            <div className="w-full grid grid-cols-2 gap-4 lg:w-auto lg:flex">
              <Button
                variant="secondary"
                onClick={() => setShowFilters(true)}
                className="w-full lg:w-auto"
              >
                Filtros
              </Button>
              <Button
                onClick={() => setShowAddMovie(true)}
                className="w-full lg:w-auto"
              >
                Adicionar Filme
              </Button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[400px]">
          {loading ? (
            <div className="bg-[#EBEAF814] rounded-[4px] p-6 mt-6 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-full max-w-[280px]">
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-muted mb-2">
                      <Skeleton className="w-full h-full" />
                      <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/30 to-transparent">
                        <Skeleton className="h-4 w-3/4 mb-2 bg-white/20" />
                        <Skeleton className="h-3 w-1/2 bg-white/15" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : movies.length === 0 ? (
            <div className="flex items-center justify-center py-24">
              <p className="text-lg text-muted-foreground text-center">Nenhum filme encontrado, adicione um filme para começar.</p>
            </div>
          ) : (
            <div className="bg-[#EBEAF814] rounded-[4px] p-6 mt-6 max-w-7xl mx-auto transition-all duration-300 ease-in-out">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    genres={movie.genres}
                    imageUrl={movie.imageUrl}
                    rating={movie.rating}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <FiltersModal
        open={showFilters}
        onOpenChange={setShowFilters}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />

      <AddMovieDrawer
        open={showAddMovie}
        onOpenChange={setShowAddMovie}
        onSuccess={fetchMovies}
      />
    </div>
  )
}
