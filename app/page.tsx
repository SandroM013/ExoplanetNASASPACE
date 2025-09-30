import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Rocket, BarChart3, ThumbsUp, Sliders } from "lucide-react"

export default function HomePage() {
  return (
    <div className="bg-[#0A0A0A]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B3D91] to-[#0A0A0A] px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#6A0DAD] blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-[#2EC4F1] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col justify-center">
              <h1 className="text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Explora exoplanetas con Machine Learning
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-[#A9A9A9]">
                Descubre y predice características de exoplanetas usando modelos de Machine Learning avanzados. Una
                plataforma educativa para explorar el universo con datos reales de NASA.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90">
                  <Link href="/app">Probar ahora</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  <Link href="/how-to">Cómo funciona</Link>
                </Button>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="relative h-[400px] w-[400px]">
                <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-[#2EC4F1]/30" />
                <div className="absolute inset-8 animate-spin-slower rounded-full border-2 border-dashed border-[#6A0DAD]/30" />
                <img
                  src="/exoplanet-space-illustration.jpg"
                  alt="Exoplanet illustration"
                  className="absolute inset-0 m-auto h-64 w-64 rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-balance text-center text-3xl font-bold text-white sm:text-4xl">
            ¿Por qué usar ExoPlanet ML?
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91]/50 to-[#0A0A0A]">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#2EC4F1]/20">
                  <Rocket className="h-6 w-6 text-[#2EC4F1]" />
                </div>
                <h3 className="text-lg font-semibold text-white">Aprendizaje On-Demand</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9A9A9]">
                  Entrena modelos cuando quieras con datos actualizados de NASA
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91]/50 to-[#0A0A0A]">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F9C80E]/20">
                  <BarChart3 className="h-6 w-6 text-[#F9C80E]" />
                </div>
                <h3 className="text-lg font-semibold text-white">Métricas Detalladas</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9A9A9]">
                  Visualiza accuracy, F1-score, ROC-AUC y más para evaluar tus modelos
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91]/50 to-[#0A0A0A]">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#6A0DAD]/20">
                  <ThumbsUp className="h-6 w-6 text-[#6A0DAD]" />
                </div>
                <h3 className="text-lg font-semibold text-white">Feedback Continuo</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9A9A9]">
                  Mejora los modelos con tu retroalimentación sobre las predicciones
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91]/50 to-[#0A0A0A]">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#2EC4F1]/20">
                  <Sliders className="h-6 w-6 text-[#2EC4F1]" />
                </div>
                <h3 className="text-lg font-semibold text-white">Ajuste Fino</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9A9A9]">
                  Personaliza hiperparámetros para optimizar el rendimiento
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91] to-[#6A0DAD] p-12 text-center">
          <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
            Comienza a explorar el universo hoy
          </h2>
          <p className="mt-4 text-pretty text-lg text-[#A9A9A9]">
            Únete a la comunidad de exploradores espaciales y descubre exoplanetas con IA
          </p>
          <Button asChild size="lg" className="mt-8 bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90">
            <Link href="/app">Empezar ahora</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
