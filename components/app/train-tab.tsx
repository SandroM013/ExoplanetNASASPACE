"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export function TrainTab() {
  const [model, setModel] = useState("xgboost")
  const [target, setTarget] = useState("pl_rade")
  const [nEstimators, setNEstimators] = useState([100])
  const [maxDepth, setMaxDepth] = useState([6])
  const [learningRate, setLearningRate] = useState([0.1])
  const [trials, setTrials] = useState([10])
  const [isTraining, setIsTraining] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<any>(null)

  const handleTrain = async () => {
    setIsTraining(true)
    setProgress(0)
    setResults(null)

    // Simulate training progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setProgress(i)
    }

    // Simulate results
    setResults({
      accuracy: 0.942,
      f1: 0.91,
      rocAuc: 0.96,
      bestParams: {
        n_estimators: nEstimators[0],
        max_depth: maxDepth[0],
        learning_rate: learningRate[0],
      },
    })

    setIsTraining(false)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Configuration */}
      <Card className="border-[#2EC4F1]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">Configuración del Modelo</CardTitle>
          <CardDescription>Selecciona el modelo y ajusta los hiperparámetros</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="target">Variable objetivo</Label>
            <Select value={target} onValueChange={setTarget}>
              <SelectTrigger id="target">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pl_rade">Radio del planeta (pl_rade)</SelectItem>
                <SelectItem value="pl_orbper">Período orbital (pl_orbper)</SelectItem>
                <SelectItem value="st_mass">Masa estelar (st_mass)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Modelo</Label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger id="model">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="logistic">Logistic Regression</SelectItem>
                <SelectItem value="xgboost">XGBoost</SelectItem>
                <SelectItem value="random-forest">Random Forest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {model !== "logistic" && (
            <>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>n_estimators</Label>
                  <span className="text-sm font-medium text-[#2EC4F1]">{nEstimators[0]}</span>
                </div>
                <Slider
                  value={nEstimators}
                  onValueChange={setNEstimators}
                  min={10}
                  max={500}
                  step={10}
                  className="[&_[role=slider]]:bg-[#2EC4F1]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>max_depth</Label>
                  <span className="text-sm font-medium text-[#2EC4F1]">{maxDepth[0]}</span>
                </div>
                <Slider
                  value={maxDepth}
                  onValueChange={setMaxDepth}
                  min={1}
                  max={20}
                  step={1}
                  className="[&_[role=slider]]:bg-[#2EC4F1]"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>learning_rate</Label>
                  <span className="text-sm font-medium text-[#2EC4F1]">{learningRate[0].toFixed(2)}</span>
                </div>
                <Slider
                  value={learningRate}
                  onValueChange={setLearningRate}
                  min={0.01}
                  max={1}
                  step={0.01}
                  className="[&_[role=slider]]:bg-[#2EC4F1]"
                />
              </div>
            </>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Trials (optimización)</Label>
              <span className="text-sm font-medium text-[#2EC4F1]">{trials[0]}</span>
            </div>
            <Slider
              value={trials}
              onValueChange={setTrials}
              min={5}
              max={100}
              step={5}
              className="[&_[role=slider]]:bg-[#F9C80E]"
            />
          </div>

          <Button
            onClick={handleTrain}
            disabled={isTraining}
            className="w-full bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90"
          >
            {isTraining ? "Entrenando..." : "Entrenar Modelo"}
          </Button>

          {isTraining && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#A9A9A9]">Progreso del entrenamiento</span>
                <span className="font-medium text-[#F9C80E]">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-[#0A0A0A] [&>div]:bg-[#F9C80E]" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <Card className="border-[#2EC4F1]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">Resultados del Entrenamiento</CardTitle>
          <CardDescription>Métricas de rendimiento del modelo</CardDescription>
        </CardHeader>
        <CardContent>
          {results ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-4 text-center">
                  <p className="text-sm text-[#A9A9A9]">Accuracy</p>
                  <p className="mt-2 text-3xl font-bold text-[#2EC4F1]">{(results.accuracy * 100).toFixed(1)}%</p>
                </div>
                <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-4 text-center">
                  <p className="text-sm text-[#A9A9A9]">F1-Score</p>
                  <p className="mt-2 text-3xl font-bold text-[#2EC4F1]">{results.f1.toFixed(2)}</p>
                </div>
                <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0B3D91]/20 p-4 text-center">
                  <p className="text-sm text-[#A9A9A9]">ROC-AUC</p>
                  <p className="mt-2 text-3xl font-bold text-[#2EC4F1]">{results.rocAuc.toFixed(2)}</p>
                </div>
              </div>

              <div className="rounded-lg border border-[#6A0DAD]/20 bg-[#6A0DAD]/10 p-4">
                <h3 className="mb-3 font-semibold text-white">Mejores Hiperparámetros</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#A9A9A9]">n_estimators</span>
                    <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                      {results.bestParams.n_estimators}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#A9A9A9]">max_depth</span>
                    <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                      {results.bestParams.max_depth}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#A9A9A9]">learning_rate</span>
                    <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                      {results.bestParams.learning_rate}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0A0A0A]/50 p-4">
                <p className="text-sm text-[#A9A9A9]">
                  <span className="font-semibold text-white">Modelo entrenado exitosamente.</span> Puedes usar este
                  modelo en la pestaña "Predecir" para clasificar nuevos exoplanetas.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center text-center">
              <div>
                <div className="mx-auto h-16 w-16 rounded-full bg-[#0B3D91]/20 p-4">
                  <svg className="h-8 w-8 text-[#2EC4F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <p className="mt-4 text-sm text-[#A9A9A9]">
                  Configura los parámetros y entrena un modelo para ver los resultados aquí
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
