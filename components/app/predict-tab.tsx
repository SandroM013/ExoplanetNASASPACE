"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ThumbsUp, ThumbsDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function PredictTab() {
  const { toast } = useToast()
  const [isPredicting, setIsPredicting] = useState(false)
  const [prediction, setPrediction] = useState<any>(null)
  const [feedback, setFeedback] = useState<"positive" | "negative" | null>(null)

  const handlePredict = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPredicting(true)
    setPrediction(null)
    setFeedback(null)

    // Simulate prediction
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setPrediction({
      class: "Habitable Zone",
      confidence: 0.87,
      details: "Este exoplaneta tiene características similares a planetas en la zona habitable",
    })

    setIsPredicting(false)
  }

  const handleFeedback = (type: "positive" | "negative") => {
    setFeedback(type)
    toast({
      title: "Feedback recibido",
      description: "Gracias por ayudarnos a mejorar el modelo",
      className: "bg-[#2EC4F1] text-black",
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Prediction Form */}
      <Card className="border-[#2EC4F1]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">Formulario de Predicción</CardTitle>
          <CardDescription>Ingresa las características del exoplaneta</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePredict} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pl_name">Nombre del planeta</Label>
              <Input id="pl_name" name="pl_name" placeholder="Ej: Kepler-442 b" required />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="pl_rade">Radio (R⊕)</Label>
                <Input id="pl_rade" name="pl_rade" type="number" step="0.01" placeholder="1.34" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pl_orbper">Período orbital (días)</Label>
                <Input id="pl_orbper" name="pl_orbper" type="number" step="0.01" placeholder="112.3" required />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="st_mass">Masa estelar (M☉)</Label>
                <Input id="st_mass" name="st_mass" type="number" step="0.01" placeholder="0.61" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="st_teff">Temp. estelar (K)</Label>
                <Input id="st_teff" name="st_teff" type="number" placeholder="4402" required />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="st_rad">Radio estelar (R☉)</Label>
                <Input id="st_rad" name="st_rad" type="number" step="0.01" placeholder="0.60" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sy_dist">Distancia (pc)</Label>
                <Input id="sy_dist" name="sy_dist" type="number" step="0.01" placeholder="370.4" required />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isPredicting}
              className="w-full bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90"
            >
              {isPredicting ? "Prediciendo..." : "Predecir"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Prediction Results */}
      <Card className="border-[#2EC4F1]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">Resultado de la Predicción</CardTitle>
          <CardDescription>Clasificación y confianza del modelo</CardDescription>
        </CardHeader>
        <CardContent>
          {prediction ? (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#2EC4F1]/20 bg-gradient-to-br from-[#0B3D91]/50 to-[#6A0DAD]/30 p-6 text-center">
                <p className="text-sm text-[#A9A9A9]">Clasificación</p>
                <p className="mt-2 text-2xl font-bold text-white">{prediction.class}</p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A9A9A9]">Confianza</span>
                    <span className="font-medium text-[#2EC4F1]">{(prediction.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-[#0A0A0A]">
                    <div
                      className="h-2 rounded-full bg-[#2EC4F1]"
                      style={{ width: `${prediction.confidence * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#6A0DAD]/20 bg-[#6A0DAD]/10 p-4">
                <h3 className="mb-2 font-semibold text-white">Detalles</h3>
                <p className="text-sm leading-relaxed text-[#A9A9A9]">{prediction.details}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-white">¿Es correcta esta predicción?</h3>
                <div className="flex gap-4">
                  <Button
                    onClick={() => handleFeedback("positive")}
                    variant={feedback === "positive" ? "default" : "outline"}
                    className={
                      feedback === "positive"
                        ? "flex-1 bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90"
                        : "flex-1 border-[#2EC4F1] text-[#2EC4F1] hover:bg-[#2EC4F1]/10"
                    }
                  >
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    Correcta
                  </Button>
                  <Button
                    onClick={() => handleFeedback("negative")}
                    variant={feedback === "negative" ? "default" : "outline"}
                    className={
                      feedback === "negative"
                        ? "flex-1 bg-[#FF6B6B] text-white hover:bg-[#FF6B6B]/90"
                        : "flex-1 border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B]/10"
                    }
                  >
                    <ThumbsDown className="mr-2 h-4 w-4" />
                    Incorrecta
                  </Button>
                </div>

                {feedback && (
                  <div className="space-y-2">
                    <Label htmlFor="comment">Comentario adicional (opcional)</Label>
                    <Textarea
                      id="comment"
                      placeholder="Comparte más detalles sobre tu feedback..."
                      rows={3}
                      className="resize-none"
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-96 items-center justify-center text-center">
              <div>
                <div className="mx-auto h-16 w-16 rounded-full bg-[#0B3D91]/20 p-4">
                  <svg className="h-8 w-8 text-[#2EC4F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="mt-4 text-sm text-[#A9A9A9]">
                  Completa el formulario y haz clic en "Predecir" para ver los resultados
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
