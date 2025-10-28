'use client'

import { useState } from 'react'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter, DialogClose } from './ui/dialog'
import { Input } from './ui/input'
import { DatePicker } from './ui/date-picker'
import { Button } from './ui/button'
import { Label } from './ui/label'
import { MovieFilterInput } from '@/lib/validations/movie'

interface FiltersModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onApplyFilters: (filters: MovieFilterInput) => void
  currentFilters: MovieFilterInput
}

export function FiltersModal({ open, onOpenChange, onApplyFilters, currentFilters }: FiltersModalProps) {
  const [filters, setFilters] = useState<MovieFilterInput>(currentFilters)

  const handleApply = () => {
    onApplyFilters(filters)
    onOpenChange(false)
  }

  const handleClear = () => {
    const clearedFilters: MovieFilterInput = {
      search: '',
      duration: { min: undefined, max: undefined },
      releaseDate: { from: '', to: '' },
      genre: '',
    }
    setFilters(clearedFilters)
    onApplyFilters(clearedFilters)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>Filtros</DialogTitle>
        <DialogClose onClick={() => onOpenChange(false)} />
      </DialogHeader>
      
      <DialogContent className="bg-background text-foreground">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Duração (minutos)</Label>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="durationMin" className="text-xs text-gray-400">
                  Mínimo
                </Label>
                <Input
                  id="durationMin"
                  type="number"
                  placeholder="Ex: 60"
                  value={filters.duration?.min || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      duration: {
                        ...filters.duration,
                        min: e.target.value ? parseInt(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="durationMax" className="text-xs text-gray-400">
                  Máximo
                </Label>
                <Input
                  id="durationMax"
                  type="number"
                  placeholder="Ex: 180"
                  value={filters.duration?.max || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      duration: {
                        ...filters.duration,
                        max: e.target.value ? parseInt(e.target.value) : undefined,
                      },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Data de Lançamento</Label>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="dateFrom" className="text-xs text-gray-400">
                  De
                </Label>
                <DatePicker
                  id="dateFrom"
                  value={filters.releaseDate?.from || ''}
                  onChange={(iso) =>
                    setFilters({
                      ...filters,
                      releaseDate: { ...filters.releaseDate, from: iso },
                    })
                  }
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="dateTo" className="text-xs text-gray-400">
                  Até
                </Label>
                <DatePicker
                  id="dateTo"
                  value={filters.releaseDate?.to || ''}
                  onChange={(iso) =>
                    setFilters({
                      ...filters,
                      releaseDate: { ...filters.releaseDate, to: iso },
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Gênero</Label>
            <Input
              id="genre"
              type="text"
              placeholder="Ex: Ação, Aventura, Ficção Científica"
              value={filters.genre || ''}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  genre: e.target.value,
                })
              }
            />
          </div>
        </div>
      </DialogContent>

      <DialogFooter>
        <Button variant="secondary" onClick={handleClear}>
          Limpar
        </Button>
        <Button onClick={handleApply}>Aplicar Filtros</Button>
      </DialogFooter>
    </Dialog>
  )
}
