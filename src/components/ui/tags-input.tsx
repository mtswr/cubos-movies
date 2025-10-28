'use client'

import * as React from 'react'

interface TagsInputProps {
  value: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  disabled?: boolean
}

export function TagsInput({ value, onChange, placeholder, disabled }: TagsInputProps) {
  const [input, setInput] = React.useState('')

  const addFromInput = () => {
    const cleaned = input.trim()
    if (!cleaned) return
    if (!value.includes(cleaned)) onChange([...value, cleaned])
    setInput('')
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 mb-2">
        {value.map((tag) => (
          <span key={tag} className="px-2 py-1 text-xs rounded bg-muted text-foreground flex items-center gap-1">
            {tag}
            <button type="button" className="text-xs opacity-70 hover:opacity-100" onClick={() => onChange(value.filter((t) => t !== tag))}>
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        className="w-full bg-background border rounded px-3 py-2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            addFromInput()
          } else if (e.key === 'Backspace' && input === '' && value.length > 0) {
            onChange(value.slice(0, -1))
          }
        }}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  )
}


