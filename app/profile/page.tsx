"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, LogOut, History } from "lucide-react"

const modelHistory = [
  {
    id: 1,
    model: "XGBoost",
    target: "pl_rade",
    accuracy: 0.942,
    date: "2025-01-15",
  },
  {
    id: 2,
    model: "Random Forest",
    target: "pl_orbper",
    accuracy: 0.889,
    date: "2025-01-14",
  },
  {
    id: 3,
    model: "Logistic Regression",
    target: "st_mass",
    accuracy: 0.856,
    date: "2025-01-13",
  },
]

export default function ProfilePage() {
  const [user] = useState({
    name: "Usuario Demo",
    email: "usuario@exoplanet.ml",
    joinDate: "Enero 2025",
  })

  return (
    <div className="min-h-screen bg-[#0A0A0A] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl">Mi Perfil</h1>
          <p className="mt-2 text-pretty text-[#A9A9A9]">Gestiona tu cuenta y revisa tu historial</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* User Info */}
          <Card className="border-[#2EC4F1]/20 bg-card lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-white">Información de Usuario</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#2EC4F1] to-[#6A0DAD]">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-white">{user.name}</h2>
                <p className="text-sm text-[#A9A9A9]">{user.email}</p>
                <Badge className="mt-2 bg-[#6A0DAD]/20 text-[#6A0DAD]">Miembro desde {user.joinDate}</Badge>
              </div>

              <div className="space-y-2 rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A9A9A9]">Modelos entrenados</span>
                  <span className="font-bold text-white">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A9A9A9]">Predicciones realizadas</span>
                  <span className="font-bold text-white">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A9A9A9]">Feedback enviado</span>
                  <span className="font-bold text-white">12</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B]/10 bg-transparent"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar sesión
              </Button>
            </CardContent>
          </Card>

          {/* Model History */}
          <Card className="border-[#2EC4F1]/20 bg-card lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <History className="h-5 w-5" />
                Historial de Modelos
              </CardTitle>
              <CardDescription>Modelos que has entrenado recientemente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {modelHistory.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/10 p-4 transition-colors hover:bg-[#0B3D91]/20"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white">{item.model}</h3>
                        <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                          {item.target}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-[#A9A9A9]">Entrenado el {item.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#A9A9A9]">Accuracy</p>
                      <p className="text-xl font-bold text-[#2EC4F1]">{(item.accuracy * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-lg border border-[#2EC4F1]/20 bg-[#0A0A0A]/50 p-4 text-center">
                <p className="text-sm text-[#A9A9A9]">
                  ¿Quieres entrenar un nuevo modelo?{" "}
                  <a href="/app" className="font-semibold text-[#2EC4F1] hover:underline">
                    Ir al Dashboard
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
