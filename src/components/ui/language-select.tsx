'use client'

import * as React from 'react'

const COMMON_LANGS: { code: string; labels: string[] }[] = [
  { code: 'en', labels: ['English', 'Inglês', 'Eng', 'EN'] },
  { code: 'pt', labels: ['Português', 'Portuguese', 'PT', 'Br', 'Pt-br'] },
  { code: 'es', labels: ['Español', 'Spanish', 'Espanhol', 'ES'] },
  { code: 'fr', labels: ['Français', 'French', 'Francês', 'FR'] },
  { code: 'de', labels: ['Deutsch', 'German', 'Alemão', 'DE'] },
  { code: 'it', labels: ['Italiano', 'Italian', 'IT'] },
  { code: 'ja', labels: ['日本語', 'Japanese', 'JP'] },
  { code: 'ko', labels: ['한국어', 'Korean', 'KO'] },
  { code: 'zh', labels: ['中文', 'Chinese', 'ZH'] },
]

interface LanguageSelectProps {
  value?: string
  onChange?: (code: string) => void
  disabled?: boolean
  id?: string
}

export function LanguageSelect({ value, onChange, disabled, id }: LanguageSelectProps) {
  return (
    <select
      id={id}
      className="w-full bg-background border rounded px-3 py-2"
      value={value || ''}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
    >
      <option value="">Selecione um idioma</option>
      {COMMON_LANGS.map((l) => (
        <option key={l.code} value={l.code}>
          {l.labels[0]} ({l.code})
        </option>
      ))}
    </select>
  )
}


