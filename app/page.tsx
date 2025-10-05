"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="relative min-h-screen bg-[#0A0A0A]">
      <div className="fixed inset-0 z-0">
        <img src="/background.png" alt="Space background" className="h-full w-full object-cover" />
        {/* Twinkling stars overlay */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-white animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left content */}
            <div className="flex flex-col justify-center">
              <h1 className="text-balance text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
                {t("home.hero.title")}
              </h1>
              <p className="mt-6 text-pretty text-xl leading-relaxed text-white/80">{t("home.hero.description")}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#2EC4F1] text-[#0B3D91] hover:bg-[#2EC4F1]/90 font-semibold text-lg px-8"
                >
                  <Link href="/app">{t("home.hero.tryNow")}</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 bg-transparent font-semibold text-lg px-8"
                >
                  <Link href="/how-to">{t("home.hero.howItWorks")}</Link>
                </Button>
              </div>
            </div>

            {/* Right content - Planet with orbit */}
            <div className="relative flex items-center justify-center">
              <div className="relative h-[500px] w-[500px]">
                {/* Orbital rings */}
                <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-[#2EC4F1]/30" />
                <div className="absolute inset-12 animate-spin-slower rounded-full border-2 border-dashed border-[#6A0DAD]/30" />

                {/* Central planet image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="/exoplanet-space-illustration.jpg"
                    alt="Exoplanet"
                    className="h-80 w-80 rounded-full object-cover shadow-2xl shadow-[#6A0DAD]/50"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 flex justify-center">
            <img src="/astronauta.png" alt="Astronaut" className="h-48 w-48 animate-float" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {/* Logros card */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-[#0B3D91]/80 to-[#6A0DAD]/80 backdrop-blur-sm p-8 text-center transition-transform hover:scale-105">
              <div className="mb-4 flex justify-center">
                <img src="/copa.png" alt="Logros" className="h-24 w-24" />
              </div>
              <h3 className="text-2xl font-bold text-white">{t("home.features.achievements")}</h3>
              <p className="mt-2 text-sm text-white/70">{t("home.features.achievements.desc")}</p>
            </div>

            {/* Ranking card */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-[#0B3D91]/80 to-[#6A0DAD]/80 backdrop-blur-sm p-8 text-center transition-transform hover:scale-105">
              <div className="mb-4 flex justify-center">
                <img src="/robot.png" alt="Ranking" className="h-24 w-24" />
              </div>
              <h3 className="text-2xl font-bold text-white">{t("home.features.ranking")}</h3>
              <p className="mt-2 text-sm text-white/70">{t("home.features.ranking.desc")}</p>
            </div>

            {/* Simulador card */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-white/20 bg-gradient-to-br from-[#0B3D91]/80 to-[#6A0DAD]/80 backdrop-blur-sm p-8 text-center transition-transform hover:scale-105">
              <div className="mb-4 flex justify-center">
                <img src="/planetita.png" alt="Simulador" className="h-24 w-24" />
              </div>
              <h3 className="text-2xl font-bold text-white">{t("home.features.simulator")}</h3>
              <p className="mt-2 text-sm text-white/70">{t("home.features.simulator.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-balance text-center text-4xl font-bold text-white sm:text-5xl mb-4">
            {t("home.benefits.title")}
          </h2>
          <p className="text-center text-xl text-white/70 mb-12">{t("home.benefits.subtitle")}</p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border-2 border-[#2EC4F1]/30 bg-gradient-to-br from-[#0B3D91]/60 to-[#0A0A0A]/60 backdrop-blur-sm p-6 transition-all hover:border-[#2EC4F1] hover:shadow-lg hover:shadow-[#2EC4F1]/20">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#2EC4F1]/20">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold text-white">{t("home.benefits.onDemand")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t("home.benefits.onDemand.desc")}</p>
            </div>

            <div className="rounded-2xl border-2 border-[#F9C80E]/30 bg-gradient-to-br from-[#0B3D91]/60 to-[#0A0A0A]/60 backdrop-blur-sm p-6 transition-all hover:border-[#F9C80E] hover:shadow-lg hover:shadow-[#F9C80E]/20">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F9C80E]/20">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-bold text-white">{t("home.benefits.metrics")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t("home.benefits.metrics.desc")}</p>
            </div>

            <div className="rounded-2xl border-2 border-[#6A0DAD]/30 bg-gradient-to-br from-[#0B3D91]/60 to-[#0A0A0A]/60 backdrop-blur-sm p-6 transition-all hover:border-[#6A0DAD] hover:shadow-lg hover:shadow-[#6A0DAD]/20">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#6A0DAD]/20">
                <span className="text-3xl">👍</span>
              </div>
              <h3 className="text-xl font-bold text-white">{t("home.benefits.feedback")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t("home.benefits.feedback.desc")}</p>
            </div>

            <div className="rounded-2xl border-2 border-[#2EC4F1]/30 bg-gradient-to-br from-[#0B3D91]/60 to-[#0A0A0A]/60 backdrop-blur-sm p-6 transition-all hover:border-[#2EC4F1] hover:shadow-lg hover:shadow-[#2EC4F1]/20">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#2EC4F1]/20">
                <span className="text-3xl">⚙️</span>
              </div>
              <h3 className="text-xl font-bold text-white">{t("home.benefits.tuning")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{t("home.benefits.tuning.desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border-2 border-[#2EC4F1]/30 bg-gradient-to-br from-[#0B3D91]/80 to-[#6A0DAD]/80 backdrop-blur-sm p-12 text-center shadow-2xl shadow-[#2EC4F1]/20">
          <h2 className="text-balance text-4xl font-bold text-white sm:text-5xl">{t("home.cta.title")}</h2>
          <p className="mt-6 text-pretty text-xl text-white/80">{t("home.cta.description")}</p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-[#2EC4F1] text-[#0B3D91] hover:bg-[#2EC4F1]/90 font-bold text-lg px-10 py-6"
          >
            <Link href="/app">{t("home.cta.button")}</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
