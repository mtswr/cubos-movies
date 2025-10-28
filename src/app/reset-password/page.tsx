'use client'

import { Suspense, useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { resetPasswordSchema, type ResetPasswordInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

function ResetPasswordForm() {
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token') || ''

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { token },
  })

  useEffect(() => { if (token) setValue('token', token) }, [token, setValue])

  const onSubmit = async (data: ResetPasswordInput) => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        toast.success('Senha redefinida com sucesso!')
        router.push('/login')
      } else {
        const err = await res.json()
        toast.error(err.error || 'Erro ao redefinir senha')
      }
    } catch (_e) {
      toast.error('Erro de rede')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen login-background flex flex-col">
      <div className="relative z-10">
        <Header />
      </div>

      <div className="flex-1 flex items-center justify-center login-content relative z-10">
        <Card className="w-full max-w-md">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <input type="hidden" {...register('token')} />
              <div className="space-y-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                    Nova senha
                  </label>
                  <Input id="password" type="password" placeholder="Digite sua nova senha" {...register('password')} disabled={isLoading} />
                  {errors.password && <p className="text-sm text-red-400 mt-1">{errors.password.message}</p>}
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                    Confirme a nova senha
                  </label>
                  <Input id="confirmPassword" type="password" placeholder="Repita sua nova senha" {...register('confirmPassword')} disabled={isLoading} />
                  {errors.confirmPassword && <p className="text-sm text-red-400 mt-1">{errors.confirmPassword.message}</p>}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <a href="/login" className="text-purple-400 hover:text-purple-300 text-sm">Voltar ao login</a>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Redefinindo...' : 'Redefinir senha'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen login-background flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  )
}
