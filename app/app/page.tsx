"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DatasetTab } from "@/components/app/dataset-tab"
import { TrainTab } from "@/components/app/train-tab"
import { PredictTab } from "@/components/app/predict-tab"

export default function AppPage() {
  const [activeTab, setActiveTab] = useState("datasets")

  return (
    <div className="min-h-screen bg-[#0A0A0A] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-balance text-3xl font-bold text-white sm:text-4xl">Dashboard ML</h1>
          <p className="mt-2 text-pretty text-[#A9A9A9]">Entrena modelos y predice características de exoplanetas</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-[#0B3D91]/20">
            <TabsTrigger
              value="datasets"
              className="data-[state=active]:bg-[#6A0DAD] data-[state=active]:text-white data-[state=inactive]:text-[#A9A9A9]"
            >
              Datasets
            </TabsTrigger>
            <TabsTrigger
              value="train"
              className="data-[state=active]:bg-[#6A0DAD] data-[state=active]:text-white data-[state=inactive]:text-[#A9A9A9]"
            >
              Entrenar
            </TabsTrigger>
            <TabsTrigger
              value="predict"
              className="data-[state=active]:bg-[#6A0DAD] data-[state=active]:text-white data-[state=inactive]:text-[#A9A9A9]"
            >
              Predecir
            </TabsTrigger>
          </TabsList>

          <TabsContent value="datasets" className="mt-6">
            <DatasetTab />
          </TabsContent>

          <TabsContent value="train" className="mt-6">
            <TrainTab />
          </TabsContent>

          <TabsContent value="predict" className="mt-6">
            <PredictTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
