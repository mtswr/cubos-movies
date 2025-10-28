'use client'

import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative z-50 bg-background text-foreground border rounded-lg shadow-lg max-w-lg w-full mx-4">
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex items-center justify-between p-6 border-b', className)}
      {...props}
    />
  )
}

export function DialogTitle({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <h2
      className={cn('text-xl font-semibold', className)}
      {...props}
    />
  )
}

export function DialogContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('p-6', className)}
      {...props}
    />
  )
}

export function DialogClose({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      className={cn(
        'text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted/50',
        className
      )}
      {...props}
    >
      <X className="h-5 w-5" />
    </button>
  )
}

export function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex items-center justify-end gap-2 p-6 border-t', className)}
      {...props}
    />
  )
}
