'use client'

import { ThemeToggle } from './theme-toggle'
import { Button } from '@/components/ui/button'
import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export function Header() {
  const { status } = useSession()
  const pathname = usePathname()
  const isPublicAuthRoute = pathname === '/login' || pathname === '/register'
  const showLogout = status === 'authenticated' && !isPublicAuthRoute
  const [isDark, setIsDark] = useState<boolean>(true)

  useEffect(() => {
    const update = () => setIsDark(document.documentElement.classList.contains('dark'))
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const themeSuffix = isDark ? 'White' : 'Black'
  const vectorSrc = `/CubosLogoVector${themeSuffix}.svg`
  const logoSrc = `/CubosLogo${themeSuffix}.svg`

  return (
    <header className="flex items-center justify-between w-full px-6 py-4 bg-background border-b">
      <div className="flex items-center gap-3">
        <Image
          src={vectorSrc}
          alt="Cubos Vector"
          width={36}
          height={36}
          className="h-8 w-auto"
        />
        <Image
          src={logoSrc}
          alt="Cubos"
          width={80}
          height={18}
          className="h-6 w-auto hidden md:block"
        />
      </div>
      
      <div className="flex items-center gap-4">
        <ThemeToggle />
        {status === 'loading' ? (
          <div className="h-9 w-20 bg-muted animate-pulse rounded-[2px]" />
        ) : showLogout ? (
          <Button onClick={() => signOut()}>
            Logout
          </Button>
        ) : null}
      </div>
    </header>
  )
}
