import { z } from 'zod'

const youtubeRegex = /^(https?:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[A-Za-z0-9_-]{11})(.*)?$/

export const contentRatingEnum = z.enum(['L','AGE10','AGE12','AGE14','AGE16','AGE18'])
export const movieStatusEnum = z.enum(['RUMORED','PLANNED','IN_PRODUCTION','POST_PRODUCTION','RELEASED','CANCELED'])

export const movieSchema = z.object({
  title: z.string().min(1, 'Campo obrigatório'),
  originalTitle: z.string().optional(),
  description: z.string().optional(),
  releaseDate: z.string().min(1, 'Campo obrigatório'),
  duration: z.number().positive('Valor deve ser maior que 0'),
  imageUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  backdropUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  tagline: z.string().optional(),
  ageRating: z.union([contentRatingEnum, z.literal(''), z.undefined()]).optional(),
  voteCount: z.number().int().nonnegative().optional(),
  rating: z.number().min(0).max(100).optional(),
  originalLanguage: z.string().regex(/^[a-zA-Z]{2}$/, 'Idioma inválido').optional(),
  status: z.union([movieStatusEnum, z.literal(''), z.undefined()]).optional(),
  budget: z.union([z.string(), z.number()]).optional(),
  revenue: z.union([z.string(), z.number()]).optional(),
  genres: z.array(z.string().min(1)).optional(),
  trailerUrl: z.string().url('URL inválida').regex(youtubeRegex, 'URL do YouTube inválida').optional().or(z.literal('')),
})

export const movieFilterSchema = z.object({
  search: z.string().optional(),
  duration: z.object({
    min: z.number().optional(),
    max: z.number().optional(),
  }).optional(),
  releaseDate: z.object({
    from: z.string().optional(),
    to: z.string().optional(),
  }).optional(),
  genre: z.string().optional(),
})

export type MovieInput = z.infer<typeof movieSchema>
export type MovieFilterInput = z.infer<typeof movieFilterSchema>
export type ContentRating = z.infer<typeof contentRatingEnum>
export type MovieStatus = z.infer<typeof movieStatusEnum>
