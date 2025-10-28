'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true)
    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('Erro ao fazer login', {
          description: 'Email ou senha incorretos',
        })
        setIsLoading(false)
        return
      }

      router.push('/movies')
    } catch (_error) {
      toast.error('Erro ao conectar', {
        description: 'Erro ao conectar com o servidor',
      })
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
                    Nome/E-mail
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Digite seu nome/E-mail"
                    {...register('email')}
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                    Senha
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    {...register('password')}
                    disabled={isLoading}
                  />
                  {errors.password && (
                    <p className="text-sm text-red-400 mt-1">{errors.password.message}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <Link 
                    href="/register"
                    className="text-purple-400 hover:text-purple-300 text-sm mb-2"
                  >
                    Não tem uma conta? Cadastre-se
                  </Link>
                  <Link 
                    href="/forgot-password" 
                    className="text-purple-400 hover:text-purple-300 text-sm"
                  >
                    Esqueci minha senha
                  </Link>
                </div>
                
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Entrar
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
