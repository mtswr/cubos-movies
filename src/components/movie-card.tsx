'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { CircularProgress } from './circular-progress'

interface MovieCardProps {
  id: string
  title: string
  genres?: string[]
  imageUrl?: string
  rating?: number
}

export function MovieCard({ id, title, genres, imageUrl, rating }: MovieCardProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/movies/${id}`)
  }

  return (
    <div className="cursor-pointer group select-none w-full max-w-[280px]" onClick={handleClick}>
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
            <span className="text-gray-500 text-sm">No image</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
          <div className="transition-transform duration-300 group-hover:-translate-y-3 translate-y-2">
            <h3 className="text-white font-medium text-sm truncate mb-1">{title}</h3>
            {genres && genres.length > 0 && (
              <p className="text-white/80 text-xs truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{genres.join(', ')}</p>
            )}
          </div>
        </div>

        <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-all duration-100 ease-out">
          <div className="relative flex items-center justify-center">
            <div className="absolute bg-black/10 backdrop-blur-[2px] rounded-full transition-all duration-500 ease-out" style={{ width: '200px', height: '200px' }}></div>
            <CircularProgress
              value={rating ?? 70}
              size={200}
              showLabel={false}
              className="stroke-white/25"
              progressClassName="stroke-[#FFE000]"
              strokeWidth={8}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[#FFE000] text-lg font-bold">
                {Math.round(rating ?? 70)}<span className="text-white text-sm">%</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
