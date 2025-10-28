'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const startPage = Math.max(1, currentPage - 2)
      const endPage = Math.min(totalPages, currentPage + 2)

      if (startPage > 1) {
        pages.push(1)
        if (startPage > 2) pages.push('...')
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) pages.push('...')
        pages.push(totalPages)
      }
    }

    return pages
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={`w-10 h-10 rounded-[2px] ${
          currentPage === 1 
            ? 'bg-[#EBEAF814] text-gray-400' 
            : 'bg-[#8E4EC6] text-white hover:!bg-[#9A5CD0]'
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      {getPageNumbers().map((page, index) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${index}`} className="text-gray-400 px-2">
              ...
            </span>
          )
        }

        const pageNum = page as number
        const isActive = pageNum === currentPage

        return (
          <Button
            key={pageNum}
            variant="ghost"
            onClick={() => onPageChange(pageNum)}
            disabled={isActive}
            className={`w-10 h-10 rounded-[2px] ${
              isActive
                ? 'bg-[#EBEAF814] text-gray-400'
                : 'bg-[#8E4EC6] text-white hover:!bg-[#9A5CD0]'
            }`}
          >
            {pageNum}
          </Button>
        )
      })}

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={`w-10 h-10 rounded-[2px] ${
          currentPage === totalPages 
            ? 'bg-[#EBEAF814] text-gray-400' 
            : 'bg-[#8E4EC6] text-white hover:!bg-[#9A5CD0]'
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  )
}
