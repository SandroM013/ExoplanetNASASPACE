"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { Sparkles, Zap } from "lucide-react"

export function TrainTab() {
  const { t } = useLanguage()
  const [trainingMode, setTrainingMode] = useState<"provided" | "custom">("provided")
  const [selectedProvidedModel, setSelectedProvidedModel] = useState<string | null>(null)
  const [model, setModel] = useState("xgboost")
  const [target, setTarget] = useState("pl_rade")
  const [nEstimators, setNEstimators] = useState([100])
  const [maxDepth, setMaxDepth] = useState([6])
  const [learningRate, setLearningRate] = useState([0.1])
  const [trials, setTrials] = useState([10])
  const [isTraining, setIsTraining] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<any>(null)

  const providedModels = [
    {
      id: "exoplanet-classifier",
      name: t("train.provided.exoplanet"),
      description: t("train.provided.exoplanet.desc"),
      type: "XGBoost",
      accuracy: 0.947,
      f1: 0.93,
      rocAuc: 0.98,
      samples: 5247,
    },
    {
      id: "habitability-predictor",
      name: t("train.provided.habitability"),
      description: t("train.provided.habitability.desc"),
      type: "Random Forest",
      accuracy: 0.891,
      f1: 0.87,
      rocAuc: 0.94,
      samples: 3821,
    },
    {
      id: "stellar-classifier",
      name: t("train.provided.stellar"),
      description: t("train.provided.stellar.desc"),
      type: "Logistic Regression",
      accuracy: 0.876,
      f1: 0.84,
      rocAuc: 0.91,
      samples: 4156,
    },
  ]

  const handleUseProvidedModel = (modelId: string) => {
    setSelectedProvidedModel(modelId)
    const model = providedModels.find((m) => m.id === modelId)
    if (model) {
      setResults({
        accuracy: model.accuracy,
        f1: model.f1,
        rocAuc: model.rocAuc,
        bestParams: {
          model_type: model.type,
          samples: model.samples,
        },
        isProvided: true,
      })
    }
  }

  const handleTrain = async () => {
    setIsTraining(true)
    setProgress(0)
    setResults(null)

    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setProgress(i)
    }

    setResults({
      accuracy: 0.942,
      f1: 0.91,
      rocAuc: 0.96,
      bestParams: {
        n_estimators: nEstimators[0],
        max_depth: maxDepth[0],
        learning_rate: learningRate[0],
      },
      isProvided: false,
    })

    setIsTraining(false)
  }

  return (
    <div className="space-y-6">
      <Card className="border-[#6A0DAD]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">{t("train.mode.title")}</CardTitle>
          <CardDescription>{t("train.mode.desc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Button
              variant={trainingMode === "provided" ? "default" : "outline"}
              onClick={() => setTrainingMode("provided")}
              className={
                trainingMode === "provided"
                  ? "bg-[#6A0DAD] text-white hover:bg-[#6A0DAD]/90"
                  : "border-[#6A0DAD]/20 text-white hover:bg-[#6A0DAD]/10"
              }
            >
              <Zap className="mr-2 h-4 w-4" />
              {t("train.mode.provided")}
            </Button>
            <Button
              variant={trainingMode === "custom" ? "default" : "outline"}
              onClick={() => setTrainingMode("custom")}
              className={
                trainingMode === "custom"
                  ? "bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90"
                  : "border-[#2EC4F1]/20 text-white hover:bg-[#2EC4F1]/10"
              }
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {t("train.mode.custom")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {trainingMode === "provided" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-[#6A0DAD]/20 bg-card">
            <CardHeader>
              <CardTitle className="text-white">{t("train.provided.title")}</CardTitle>
              <CardDescription>{t("train.provided.desc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {providedModels.map((model) => (
                <div
                  key={model.id}
                  className={`rounded-lg border p-4 transition-all ${
                    selectedProvidedModel === model.id
                      ? "border-[#6A0DAD] bg-[#6A0DAD]/10"
                      : "border-[#6A0DAD]/20 bg-[#0A0A0A]/50"
                  }`}
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{model.name}</h3>
                      <p className="mt-1 text-sm text-[#A9A9A9]">{model.description}</p>
                    </div>
                    <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                      {model.type}
                    </Badge>
                  </div>
                  <div className="mb-3 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-xs text-[#A9A9A9]">Accuracy</p>
                      <p className="text-sm font-semibold text-[#2EC4F1]">{(model.accuracy * 100).toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A9A9A9]">F1</p>
                      <p className="text-sm font-semibold text-[#2EC4F1]">{model.f1.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#A9A9A9]">ROC-AUC</p>
                      <p className="text-sm font-semibold text-[#2EC4F1]">{model.rocAuc.toFixed(2)}</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleUseProvidedModel(model.id)}
                    size="sm"
                    className="w-full bg-[#6A0DAD] text-white hover:bg-[#6A0DAD]/90"
                  >
                    {t("train.provided.use")}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-[#2EC4F1]/20 bg-card">
            <CardHeader>
              <CardTitle className="text-white">{t("train.provided.metrics")}</CardTitle>
              <CardDescription>{t("train.results.desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {results?.isProvided ? (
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
                    <h3 className="mb-3 font-semibold text-white">{t("train.results.params")}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#A9A9A9]">{t("train.model")}</span>
                        <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                          {results.bestParams.model_type}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#A9A9A9]">{t("train.provided.trained")}</span>
                        <Badge variant="secondary" className="bg-[#6A0DAD]/20 text-[#6A0DAD]">
                          {results.bestParams.samples} {t("train.provided.samples")}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#2EC4F1]/20 bg-[#0A0A0A]/50 p-4">
                    <p className="text-sm text-[#A9A9A9]">
                      <span className="font-semibold text-white">{t("train.results.success")}</span>{" "}
                      {t("train.provided.ready")}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-64 items-center justify-center text-center">
                  <div>
                    <div className="mx-auto h-16 w-16 rounded-full bg-[#6A0DAD]/20 p-4">
                      <Zap className="h-8 w-8 text-[#6A0DAD]" />
                    </div>
                    <p className="mt-4 text-sm text-[#A9A9A9]">{t("train.provided.select")}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {trainingMode === "custom" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-[#2EC4F1]/20 bg-card">
            <CardHeader>
              <CardTitle className="text-white">{t("train.custom.title")}</CardTitle>
              <CardDescription>{t("train.custom.desc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="target">{t("train.target")}</Label>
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
                <Label htmlFor="model">{t("train.model")}</Label>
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
                  <Label>{t("train.trials")}</Label>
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
                {isTraining ? t("train.training") : t("train.button")}
              </Button>

              {isTraining && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A9A9A9]">{t("train.progress")}</span>
                    <span className="font-medium text-[#F9C80E]">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-[#0A0A0A] [&>div]:bg-[#F9C80E]" />
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-[#2EC4F1]/20 bg-card">
            <CardHeader>
              <CardTitle className="text-white">{t("train.results.title")}</CardTitle>
              <CardDescription>{t("train.results.desc")}</CardDescription>
            </CardHeader>
            <CardContent>
              {results && !results.isProvided ? (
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
                    <h3 className="mb-3 font-semibold text-white">{t("train.results.params")}</h3>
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
                      <span className="font-semibold text-white">{t("train.results.success")}</span>{" "}
                      {t("train.results.use")}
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
                    <p className="mt-4 text-sm text-[#A9A9A9]">{t("train.results.empty")}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
