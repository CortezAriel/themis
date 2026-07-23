'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useUser } from '@/lib/contexts/user-context'
import { Button } from '@/components/ui/button'
import { MessageSquare, Check } from 'lucide-react'

const PRICING_PLANS = [
  {
    id: 'freemium',
    name: 'Freemium',
    price: 'Gratis',
    priceSymbols: '',
    popular: false,
    description: 'Perfecto para comenzar',
    features: [
      'Acceso limitado',
      'Uso básico',
      'Historial limitado',
      'Módulo General únicamente',
      'Sin funciones avanzadas',
    ],
    cta: 'Comenzar Gratis',
  },
  {
    id: 'basic',
    name: 'Básico',
    price: '$',
    priceSymbols: '$',
    popular: false,
    description: 'Para profesionales ocasionales',
    features: [
      'Acceso al módulo General',
      'Acceso a un módulo especializado',
      'Base de datos jurídica del país seleccionado',
      'Historial completo',
      'Copiar prompts',
    ],
    cta: 'Seleccionar',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$$$',
    priceSymbols: '$$$',
    popular: true,
    badge: 'Más Popular',
    description: 'Acceso completo a todas las funciones',
    features: [
      'Acceso a todos los módulos',
      '• General',
      '• Mercantil',
      '• Tributario',
      '• Arbitraje',
      'Acceso a todas las jurisdicciones disponibles',
      'Comparación entre países',
      'Mejor experiencia',
      'Funciones avanzadas',
    ],
    cta: 'Actualizar a Premium',
  },
  {
    id: 'paygo',
    name: 'Pago por Uso',
    price: '$',
    priceSymbols: '$',
    popular: false,
    description: 'Paga solo por lo que usas',
    features: [
      'Sin suscripción mensual',
      'Pago únicamente por cada generación',
      'Acceso temporal',
      'Ideal para usuarios ocasionales',
    ],
    cta: 'Empezar',
  },
]

export default function PricingPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useUser()

  const handleSelectPlan = (planId: string) => {
    if (!isAuthenticated) {
      router.push('/register')
      return
    }
    // Plan selection logic would go here
    console.log('Selected plan:', planId)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <div className="font-bold text-foreground">THEMIS</div>
              <div className="text-xs text-muted-foreground">OS</div>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline" size="sm">
                    Panel
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Iniciar Sesión
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    Empezar
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Planes Transparentes para Todos
          </h1>
          <p className="text-xl text-muted-foreground">
            Elige el plan perfecto para tus necesidades legales. Sin sorpresas, sin compromisos ocultos.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-xl border transition-all duration-300 overflow-hidden ${
                plan.popular
                  ? 'border-transparent bg-gradient-to-b from-primary/5 to-accent/5 md:scale-105 md:z-10 shadow-lg'
                  : 'border-border bg-card hover:border-primary/50'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}

              {plan.badge && (
                <div className="flex justify-center pt-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-xs font-semibold">
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="p-8 flex flex-col h-full">
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  {plan.priceSymbols ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
                        {plan.priceSymbols}
                      </span>
                      {plan.price === 'Gratis' && (
                        <span className="text-muted-foreground">/mes</span>
                      )}
                    </div>
                  ) : (
                    <div className="text-3xl font-bold text-foreground">{plan.price}</div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {!feature.startsWith('•') && (
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${feature.startsWith('•') ? 'text-muted-foreground ml-2' : 'text-foreground'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary to-accent hover:shadow-lg text-white'
                      : 'bg-primary hover:bg-primary/90 text-white'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <div className="mt-20 text-center">
          <p className="text-muted-foreground mb-8">
            ¿Preguntas sobre nuestros planes? Contáctanos para más información.
          </p>
          <Button variant="outline" asChild>
            <Link href="/contact">Contactar Soporte</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
