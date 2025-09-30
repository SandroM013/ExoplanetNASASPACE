"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Upload, LinkIcon } from "lucide-react"

const sampleData = [
  {
    pl_name: "Kepler-186 f",
    pl_rade: 1.17,
    pl_orbper: 129.9,
    st_mass: 0.54,
    st_teff: 3755,
    st_rad: 0.52,
    sy_dist: 151.2,
  },
  {
    pl_name: "TRAPPIST-1 e",
    pl_rade: 0.92,
    pl_orbper: 6.1,
    st_mass: 0.09,
    st_teff: 2559,
    st_rad: 0.12,
    sy_dist: 12.4,
  },
  {
    pl_name: "Proxima Cen b",
    pl_rade: 1.07,
    pl_orbper: 11.2,
    st_mass: 0.12,
    st_teff: 3042,
    st_rad: 0.15,
    sy_dist: 1.3,
  },
]

export function DatasetTab() {
  const [dataUrl, setDataUrl] = useState("https://exoplanetarchive.ipac.caltech.edu/data/PS_2024.csv")
  const [isLoading, setIsLoading] = useState(false)
  const [dataLoaded, setDataLoaded] = useState(false)

  const handleLoadData = async () => {
    setIsLoading(true)
    // Simulate data loading
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setDataLoaded(true)
    setIsLoading(false)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      console.log("[v0] File uploaded:", file.name)
      setDataLoaded(true)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-[#2EC4F1]/20 bg-card">
        <CardHeader>
          <CardTitle className="text-white">Cargar Dataset</CardTitle>
          <CardDescription>Sube un archivo CSV o usa una URL con datos de exoplanetas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* URL Input */}
          <div className="space-y-2">
            <Label htmlFor="data-url" className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              URL del Dataset
            </Label>
            <div className="flex gap-2">
              <Input
                id="data-url"
                value={dataUrl}
                onChange={(e) => setDataUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1"
              />
              <Button
                onClick={handleLoadData}
                disabled={isLoading}
                className="bg-[#2EC4F1] text-black hover:bg-[#2EC4F1]/90"
              >
                {isLoading ? "Cargando..." : "Cargar"}
              </Button>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor="file-upload" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Subir archivo CSV
            </Label>
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-[#2EC4F1]/30 bg-[#0A0A0A]/50 p-8 transition-colors hover:border-[#2EC4F1]/50">
              <label htmlFor="file-upload" className="cursor-pointer text-center">
                <Upload className="mx-auto h-12 w-12 text-[#2EC4F1]/50" />
                <p className="mt-2 text-sm text-[#A9A9A9]">Haz clic para seleccionar o arrastra tu archivo CSV aquí</p>
                <input id="file-upload" type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Preview */}
      {dataLoaded && (
        <Card className="border-[#2EC4F1]/20 bg-card">
          <CardHeader>
            <CardTitle className="text-white">Vista Previa de Datos</CardTitle>
            <CardDescription>Primeras 10 filas del dataset cargado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#2EC4F1]/20 hover:bg-[#0B3D91]/20">
                    <TableHead className="text-white">Nombre</TableHead>
                    <TableHead className="text-white">Radio (R⊕)</TableHead>
                    <TableHead className="text-white">Período (días)</TableHead>
                    <TableHead className="text-white">Masa estelar (M☉)</TableHead>
                    <TableHead className="text-white">Temp. estelar (K)</TableHead>
                    <TableHead className="text-white">Radio estelar (R☉)</TableHead>
                    <TableHead className="text-white">Distancia (pc)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleData.map((row, idx) => (
                    <TableRow key={idx} className="border-[#2EC4F1]/10 hover:bg-[#0B3D91]/10">
                      <TableCell className="font-medium text-[#2EC4F1]">{row.pl_name}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.pl_rade}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.pl_orbper}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.st_mass}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.st_teff}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.st_rad}</TableCell>
                      <TableCell className="text-[#A9A9A9]">{row.sy_dist}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-4 rounded-lg bg-[#0B3D91]/20 p-4">
              <p className="text-sm text-[#A9A9A9]">
                <span className="font-semibold text-white">Metadatos:</span> 3 filas cargadas • 7 columnas detectadas •
                Columnas requeridas: ✓ pl_name, ✓ pl_rade, ✓ pl_orbper, ✓ st_mass, ✓ st_teff, ✓ st_rad, ✓ sy_dist
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
