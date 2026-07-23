'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Shield, Brain } from 'lucide-react'
import { useEffect } from 'react'

export default function HomePage() {
  const router = useRouter()
  const { isAuthenticated } = useUser()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  if (isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="THEMIS Logo" className="w-10 h-10 rounded-lg object-cover" />
            <div>
              <div className="font-bold text-foreground">THEMIS</div>
              <div className="text-xs text-muted-foreground">OS</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/planes">
              <Button variant="ghost">Planes</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline">Iniciar Sesión</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary/90">Empezar</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
            El Futuro de la{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Inteligencia Legal
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            THEMIS OS trae IA conversacional a la práctica legal. Conversa naturalmente sobre contratos, cumplimiento, estrategia fiscal y arbitraje. Respuestas instantáneas, impulsadas por experiencia legal profunda.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                Prueba Gratuita <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Conocimiento Experto</h3>
            <p className="text-muted-foreground">
              Capacitado en marcos legales exhaustivos para Derecho General, Mercantil, Tributario y Arbitraje.
            </p>
          </div>

          <div className="p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Respuestas Instantáneas</h3>
            <p className="text-muted-foreground">
              Obtén respuestas inmediatas a preguntas legales con orientación detallada e información práctica.
            </p>
          </div>

          <div className="p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Grado Empresarial</h3>
            <p className="text-muted-foreground">
              IA de grado profesional construida para profesionales legales, firmas y empresas.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="p-12 rounded-lg border border-border bg-card">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            ¿Listo para experimentar el futuro de la IA legal?
          </h2>
          <p className="text-muted-foreground mb-8">
            Regístrate ahora para obtener acceso instantáneo a THEMIS OS.
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Crear Cuenta <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2026 THEMIS OS. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
