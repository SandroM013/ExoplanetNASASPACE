import { Card, CardContent } from "@/components/ui/card"
import { Upload, Settings, Sparkles } from "lucide-react"

export default function HowToPage() {
  return (
    <div className="bg-[#0A0A0A] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-balance text-4xl font-bold text-white sm:text-5xl">Cómo usar la plataforma</h1>
          <p className="mt-4 text-pretty text-lg text-[#A9A9A9]">
            Tres simples pasos para entrenar y predecir con Machine Learning
          </p>
        </div>

        <div className="mt-16 space-y-12">
          {/* Step 1 */}
          <Card className="border-[#2EC4F1] bg-gradient-to-br from-[#0B3D91]/50 to-[#6A0DAD]/30">
            <CardContent className="p-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#2EC4F1]/20">
                    <Upload className="h-8 w-8 text-[#2EC4F1]" />
                  </div>
                  <div className="mb-2 inline-block rounded-full bg-[#2EC4F1]/20 px-3 py-1 text-sm font-semibold text-[#2EC4F1]">
                    Paso 1
                  </div>
                  <h2 className="text-2xl font-bold text-white">Sube tus datos</h2>
                  <p className="mt-4 leading-relaxed text-[#A9A9A9]">
                    Carga un archivo CSV con datos de exoplanetas o usa nuestra URL predeterminada con datos de NASA. La
                    plataforma validará automáticamente las columnas necesarias como pl_name, pl_rade, pl_orbper,
                    st_mass, st_teff, st_rad y sy_dist.
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="h-48 w-full rounded-lg border-2 border-dashed border-[#2EC4F1]/30 bg-[#0A0A0A]/50 p-8">
                    <div className="flex h-full flex-col items-center justify-center gap-4">
                      <Upload className="h-12 w-12 text-[#2EC4F1]/50" />
                      <p className="text-sm text-[#A9A9A9]">Arrastra tu CSV aquí</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 2 */}
          <Card className="border-[#6A0DAD] bg-gradient-to-br from-[#6A0DAD]/30 to-[#0B3D91]/50">
            <CardContent className="p-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="order-2 flex items-center justify-center lg:order-1">
                  <div className="w-full space-y-4 rounded-lg border border-[#6A0DAD]/30 bg-[#0A0A0A]/50 p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">Modelo</span>
                      <span className="text-sm text-[#2EC4F1]">XGBoost</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#0A0A0A]">
                      <div className="h-2 w-3/4 rounded-full bg-[#F9C80E]" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">n_estimators</span>
                      <span className="text-sm text-[#2EC4F1]">100</span>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#6A0DAD]/20">
                    <Settings className="h-8 w-8 text-[#6A0DAD]" />
                  </div>
                  <div className="mb-2 inline-block rounded-full bg-[#6A0DAD]/20 px-3 py-1 text-sm font-semibold text-[#6A0DAD]">
                    Paso 2
                  </div>
                  <h2 className="text-2xl font-bold text-white">Ajusta hiperparámetros</h2>
                  <p className="mt-4 leading-relaxed text-[#A9A9A9]">
                    Selecciona tu modelo (Logistic Regression, XGBoost o Random Forest) y ajusta los hiperparámetros
                    como n_estimators, max_depth y learning_rate. Configura el número de trials para optimización
                    automática.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Step 3 */}
          <Card className="border-[#F9C80E] bg-gradient-to-br from-[#0B3D91]/50 to-[#6A0DAD]/30">
            <CardContent className="p-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F9C80E]/20">
                    <Sparkles className="h-8 w-8 text-[#F9C80E]" />
                  </div>
                  <div className="mb-2 inline-block rounded-full bg-[#F9C80E]/20 px-3 py-1 text-sm font-semibold text-[#F9C80E]">
                    Paso 3
                  </div>
                  <h2 className="text-2xl font-bold text-white">Entrena y predice</h2>
                  <p className="mt-4 leading-relaxed text-[#A9A9A9]">
                    Entrena tu modelo y observa las métricas en tiempo real. Una vez entrenado, usa el formulario de
                    predicción para clasificar nuevos exoplanetas. Proporciona feedback para mejorar continuamente el
                    modelo.
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="w-full space-y-4 rounded-lg border border-[#F9C80E]/30 bg-[#0A0A0A]/50 p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">Accuracy</span>
                      <span className="text-lg font-bold text-[#2EC4F1]">94.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">F1-Score</span>
                      <span className="text-lg font-bold text-[#2EC4F1]">0.91</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">ROC-AUC</span>
                      <span className="text-lg font-bold text-[#2EC4F1]">0.96</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
