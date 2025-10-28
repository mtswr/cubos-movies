'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/password/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (res.ok) {
        toast.success('Se existir uma conta, enviaremos o link de reset.', result.previewUrl ? { description: `Preview: ${result.previewUrl}` } : undefined)
      } else {
        toast.error('Erro ao solicitar redefinição')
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
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    E-mail
                  </label>
                  <Input id="email" type="email" placeholder="Digite seu e-mail" {...register('email')} disabled={isLoading} />
                  {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div className="flex justify-end items-center">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Enviando...' : 'Enviar link de redefinição'}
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


