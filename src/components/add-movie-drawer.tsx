'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { movieSchema, type MovieInput } from '@/lib/validations/movie'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LanguageSelect } from '@/components/ui/language-select'
import { TagsInput } from '@/components/ui/tags-input'
import { DatePicker } from '@/components/ui/date-picker'
import { Textarea } from '@/components/ui/textarea'
import { Upload, Image as ImageIcon, X } from 'lucide-react'

interface AddMovieDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  mode?: 'create' | 'edit'
  defaultValues?: Partial<MovieInput> & { id?: string }
}

export function AddMovieDrawer({ open, onOpenChange, onSuccess, mode = 'create', defaultValues }: AddMovieDrawerProps) {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<MovieInput>({
    resolver: zodResolver(movieSchema),
    defaultValues: (defaultValues as MovieInput) ?? {
      title: '',
      originalTitle: '',
      description: '',
      releaseDate: '',
      duration: 0,
      imageUrl: '',
      backdropUrl: '',
      tagline: '',
      ageRating: undefined,
      voteCount: 0,
      rating: 0,
      originalLanguage: '',
      status: undefined,
      budget: undefined,
      revenue: undefined,
      genres: [],
      trailerUrl: '',
    },
  })

  React.useEffect(() => {
    if (mode === 'edit' && defaultValues) {
      reset(defaultValues as MovieInput)
    }
  }, [mode, defaultValues, reset])

  const onSubmit = async (data: MovieInput) => {
    setIsLoading(true)
    
    try {
      const payload: MovieInput = {
        ...data,
        genres: Array.isArray(data.genres)
          ? data.genres
          : String(data.genres || '')
              .split(',')
              .map((g) => g.trim())
              .filter(Boolean),
      } as unknown as MovieInput

      const isEdit = mode === 'edit' && defaultValues?.id
      const response = await fetch(isEdit ? `/api/movies/${defaultValues?.id}` : '/api/movies', {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (response.ok) {
        if (isEdit) {
          toast.success('Filme atualizado!')
        } else {
          toast.success('Filme adicionado com sucesso!', {
            description: `${data.title} foi adicionado à sua coleção`,
          })
          reset()
        }
        onOpenChange(false)
        onSuccess()
      } else {
        toast.error(isEdit ? 'Erro ao atualizar filme' : 'Erro ao adicionar filme', {
          description: result.error || (isEdit ? 'Erro ao atualizar' : 'Erro ao criar filme'),
        })
      }
    } catch (_error) {
      toast.error('Erro ao conectar', {
        description: 'Erro ao conectar com o servidor',
      })
   
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-xl">{mode === 'edit' ? 'Editar Filme' : 'Adicionar Filme'}</SheetTitle>
        </SheetHeader>

                  <div className="px-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <div className="col-span-2">
                <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                  Título *
                </label>
                <Input
                  id="title"
                  placeholder="Digite o título do filme"
                  {...register('title')}
                  disabled={isLoading}
                />
                {errors.title && (
                  <p className="text-sm text-red-400 mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="originalTitle" className="block text-sm font-medium text-foreground mb-2">
                    Título Original
                  </label>
                  <Input
                    id="originalTitle"
                    placeholder="Digite o título original"
                    {...register('originalTitle')}
                    disabled={isLoading}
                  />
                  {errors.originalTitle && (
                    <p className="text-sm text-red-400 mt-1">{errors.originalTitle.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="tagline" className="block text-sm font-medium text-foreground mb-2">
                    Frase de efeito
                  </label>
                  <Input
                    id="tagline"
                    placeholder="Ex: Todo herói tem um começo."
                    {...register('tagline')}
                    disabled={isLoading}
                  />
                  {errors.tagline && (
                    <p className="text-sm text-red-400 mt-1">{errors.tagline.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="releaseDate" className="block text-sm font-medium text-foreground mb-2">
                    Data de Lançamento *
                  </label>
                  <DatePicker
                    id="releaseDate"
                    value={watch('releaseDate')}
                    onChange={(iso) => setValue('releaseDate', iso)}
                    disabled={isLoading}
                  />
                  {errors.releaseDate && (
                    <p className="text-sm text-red-400 mt-1">{errors.releaseDate.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="originalLanguage" className="block text-sm font-medium text-foreground mb-2">
                    Idioma Original
                  </label>
                  <LanguageSelect
                    id="originalLanguage"
                    value={watch('originalLanguage')}
                    onChange={(code) => setValue('originalLanguage', code)}
                    disabled={isLoading}
                  />
                  {errors.originalLanguage && (
                    <p className="text-sm text-red-400 mt-1">{errors.originalLanguage.message}</p>
                  )}
                </div>
              </div>

              <div className="col-span-2">
                <label htmlFor="genres" className="block text-sm font-medium text-foreground mb-2">
                  Gêneros
                </label>
                <TagsInput
                  value={(watch('genres') as unknown as string[]) || []}
                  onChange={(tags) => setValue('genres', tags as unknown as string[])}
                  placeholder="Digite e pressione espaço para adicionar"
                  disabled={isLoading}
                />
                {errors.genres && (
                  <p className="text-sm text-red-400 mt-1">{errors.genres.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-foreground mb-2">
                    Orçamento
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="budget"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Ex: 50000000.00"
                      {...register('budget', { valueAsNumber: false })}
                      disabled={isLoading}
                      className="pl-7"
                    />
                  </div>
                  {errors.budget && (
                    <p className="text-sm text-red-400 mt-1">{errors.budget.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="revenue" className="block text-sm font-medium text-foreground mb-2">
                    Receita
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      id="revenue"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Ex: 150000000.00"
                      {...register('revenue', { valueAsNumber: false })}
                      disabled={isLoading}
                      className="pl-7"
                    />
                  </div>
                  {errors.revenue && (
                    <p className="text-sm text-red-400 mt-1">{errors.revenue.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="ageRating" className="block text-sm font-medium text-foreground mb-2">
                    Classificação Indicativa
                  </label>
                  <select id="ageRating" className="w-full bg-background text-foreground border rounded px-3 py-2" {...register('ageRating')} disabled={isLoading}>
                    <option value="">Selecione</option>
                    <option value="L">Livre</option>
                    <option value="AGE10">10 anos</option>
                    <option value="AGE12">12 anos</option>
                    <option value="AGE14">14 anos</option>
                    <option value="AGE16">16 anos</option>
                    <option value="AGE18">18 anos</option>
                  </select>
                  {errors.ageRating && (
                    <p className="text-sm text-red-400 mt-1">{String(errors.ageRating.message)}</p>
                  )}
                </div>
              </div>

              <div className="col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                  Descrição
                </label>
                <Textarea
                  id="description"
                  placeholder="Digite a descrição do filme"
                  rows={4}
                  {...register('description')}
                  disabled={isLoading}
                />
                {errors.description && (
                  <p className="text-sm text-red-400 mt-1">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-foreground mb-2">
                    Situação
                  </label>
                  <select id="status" className="w-full bg-background text-foreground border rounded px-3 py-2" {...register('status')} disabled={isLoading}>
                  <option value="">Selecione</option>
                  <option value="RUMORED">Rumor</option>
                  <option value="PLANNED">Planejado</option>
                  <option value="IN_PRODUCTION">Em produção</option>
                  <option value="POST_PRODUCTION">Pós-produção</option>
                  <option value="RELEASED">Lançado</option>
                  <option value="CANCELED">Cancelado</option>
                  </select>
                  {errors.status && (
                    <p className="text-sm text-red-400 mt-1">{String(errors.status.message)}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="duration" className="block text-sm font-medium text-foreground mb-2">
                    Duração *
                  </label>
                  <Input
                    id="duration"
                    type="number"
                    placeholder="Ex: 120"
                    {...register('duration', { valueAsNumber: true })}
                    disabled={isLoading}
                  />
                  {errors.duration && (
                    <p className="text-sm text-red-400 mt-1">{errors.duration.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="trailerUrl" className="block text-sm font-medium text-foreground mb-2">
                  URL do Trailer
                </label>
                <Input
                  id="trailerUrl"
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=XXXXXXXXXXX"
                  {...register('trailerUrl')}
                  disabled={isLoading}
                />
                {errors.trailerUrl && (
                  <p className="text-sm text-red-400 mt-1">{errors.trailerUrl.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Poster
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isLoading}
                      id="poster-upload"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        setIsLoading(true)
                        try {
                          const res = await fetch('/api/uploads/presign?method=put', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ type: 'poster', contentType: file.type, size: file.size })
                          })
                          if (!res.ok) throw new Error('failed to presign')
                          const data = await res.json()
                          const up = await fetch(data.url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } })
                          if (!(up.status === 200 || up.status === 201)) throw new Error('upload failed')
                          const base = (process.env.NEXT_PUBLIC_S3_BASE_URL as string) || ''
                          const normalizedBase = base.replace(/\/+$/, '')
                          const withProto = normalizedBase && !/^https?:\/\//i.test(normalizedBase)
                            ? `https://${normalizedBase}`
                            : normalizedBase
                          const finalUrl = withProto ? `${withProto}/${data.key}` : (data.publicUrl as string)
                          setValue('imageUrl', finalUrl)
                          toast.success('Poster enviado com sucesso!')
                        } catch (_err) {
                          toast.error('Falha no upload do poster')
                        } finally {
                          setIsLoading(false)
                        }
                      }}
                    />
                    <label
                      htmlFor="poster-upload"
                      className={`
                        flex items-center justify-center gap-2
                        w-full h-12 px-3 py-2
                        border-2 border-dashed rounded-lg
                        cursor-pointer transition-colors
                        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary hover:bg-primary/5'}
                        ${watch('imageUrl') ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
                      `}
                    >
                      {watch('imageUrl') ? (
                        <>
                          <ImageIcon className="h-4 w-4 text-primary" />
                          <span className="text-xs text-muted-foreground">Carregada</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()
                              setValue('imageUrl', '')
                            }}
                            className="text-red-500 hover:text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Clique para enviar</span>
                        </>
                      )}
                    </label>
                  </div>
                  {errors.imageUrl && (
                    <p className="text-sm text-red-400 mt-1">{errors.imageUrl.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Background
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isLoading}
                      id="backdrop-upload"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        setIsLoading(true)
                        try {
                          const res = await fetch('/api/uploads/presign?method=put', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ type: 'backdrop', contentType: file.type, size: file.size })
                          })
                          if (!res.ok) throw new Error('failed to presign')
                          const data = await res.json()
                          const up = await fetch(data.url, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } })
                          if (!(up.status === 200 || up.status === 201)) throw new Error('upload failed')
                          const base = (process.env.NEXT_PUBLIC_S3_BASE_URL as string) || ''
                          const normalizedBase = base.replace(/\/+$/, '')
                          const withProto = normalizedBase && !/^https?:\/\//i.test(normalizedBase)
                            ? `https://${normalizedBase}`
                            : normalizedBase
                          const finalUrl = withProto ? `${withProto}/${data.key}` : (data.publicUrl as string)
                          setValue('backdropUrl', finalUrl)
                          toast.success('Background enviado com sucesso!')
                        } catch (_err) {
                          toast.error('Falha no upload do background')
                        } finally {
                          setIsLoading(false)
                        }
                      }}
                    />
                    <label
                      htmlFor="backdrop-upload"
                      className={`
                        flex items-center justify-center gap-2
                        w-full h-12 px-3 py-2
                        border-2 border-dashed rounded-lg
                        cursor-pointer transition-colors
                        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary hover:bg-primary/5'}
                        ${watch('backdropUrl') ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
                      `}
                    >
                      {watch('backdropUrl') ? (
                        <>
                          <ImageIcon className="h-4 w-4 text-primary" />
                          <span className="text-xs text-muted-foreground">Carregada</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()
                              setValue('backdropUrl', '')
                            }}
                            className="text-red-500 hover:text-red-600"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Clique para enviar</span>
                        </>
                      )}
                    </label>
                  </div>
                  {errors.backdropUrl && (
                    <p className="text-sm text-red-400 mt-1">{errors.backdropUrl.message}</p>
                  )}
                </div>
              </div>
            </div>

          <div className="flex gap-4 pb-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1"
            >
              {isLoading ? 'Salvando...' : (mode === 'edit' ? 'Salvar Alterações' : 'Salvar Filme')}
            </Button>
          </div>
        </form>
        </div>
      </SheetContent>
    </Sheet>
  )
}
