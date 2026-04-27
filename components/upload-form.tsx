"use client"

import { useState, useCallback } from "react"
import { Upload, FileText, X, Car } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { parseOpenVasXml } from "@/lib/parse-openvas"

interface UploadFormProps {
  onDataReady: (data: {
    xmlContent: string
    company: {
      name: string
      address: string
      contact: string
      reportNumber: string
    }
    observations: string
  }) => void
}

export function UploadForm({ onDataReady }: UploadFormProps) {
  const [xmlContent, setXmlContent] = useState<string>("")
  const [fileName, setFileName] = useState<string>("")
  const [isDragging, setIsDragging] = useState(false)
  const [company, setCompany] = useState({
    name: "",
    address: "",
    contact: "",
    reportNumber: "",
  })
  const [observations, setObservations] = useState("")

  const handleFile = useCallback((file: File) => {
    if (file.type === "text/xml" || file.name.endsWith(".xml")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        setXmlContent(content)
        setFileName(file.name)

        // Parse XML to extract company info
        try {
          const parsed = parseOpenVasXml(content)
          if (parsed.extractedCompany || parsed.extractedAddress) {
            setCompany((prev) => ({
              ...prev,
              name: parsed.extractedCompany || prev.name,
              address: parsed.extractedAddress || prev.address,
            }))
          }
        } catch (err) {
          console.error("Error parsing XML for company info:", err)
        }
      }
      reader.readAsText(file)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleSubmit = () => {
    if (xmlContent) {
      onDataReady({
        xmlContent,
        company,
        observations,
      })
    }
  }

  const clearFile = () => {
    setXmlContent("")
    setFileName("")
  }

  return (
    <div className="space-y-6">

      <Card className="border-[var(--lavender-grey)]/30">
        <CardHeader>
          <CardTitle className="text-[var(--space-indigo)]">Tipo de informe</CardTitle>
          <CardDescription>
            Selecciona el tipo de test realizado.
          </CardDescription>
          <div>
            <Select>
              <SelectTrigger >
                <SelectValue placeholder="Selecciona tipo de informe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="penetration-test">
                  Infraestructura de Red
                </SelectItem>
                <SelectItem value="vulnerability-assessment">
                  Infraestructura Web
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
      </Card>

      {/* Company Info */}
      <Card className="border-[var(--lavender-grey)]/30">
        <CardHeader>
          <CardTitle className="text-[var(--space-indigo)]">Datos de la Empresa</CardTitle>
          <CardDescription>Información que aparecerá en el informe</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Nombre de la empresa</Label>
              <Input
                id="company-name"
                placeholder="Ej: Acme Corporation, S.L."
                value={company.name}
                onChange={(e) => setCompany({ ...company, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-number">Número de informe</Label>
              <Input
                id="report-number"
                placeholder="Ej: INF-2024-001"
                value={company.reportNumber}
                onChange={(e) => setCompany({ ...company, reportNumber: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-address">Dirección</Label>
            <Input
              id="company-address"
              placeholder="Ej: Calle Principal, 123, 28001 Madrid"
              value={company.address}
              onChange={(e) => setCompany({ ...company, address: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-contact">Contacto (opcional)</Label>
            <Input
              id="company-contact"
              placeholder="Ej: Juan García - IT Manager"
              value={company.contact}
              onChange={(e) => setCompany({ ...company, contact: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>
      <Card className="border-[var(--lavender-grey)]/30">
        <CardHeader>
          <CardTitle className="text-[var(--space-indigo)]">Observaciones</CardTitle>
          <CardDescription>Notas adicionales del auditor</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Añade aquí cualquier observación o comentario que quieras incluir en el informe..."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            rows={5}
            className="resize-none"
          />
        </CardContent>
      </Card>

      {/* File Upload */}
      <Card className="border-[var(--lavender-grey)]/30">
        <CardHeader>
          <CardTitle className="text-[var(--space-indigo)]">Archivo XML de Reporte</CardTitle>
          <CardDescription>Arrastra o selecciona el archivo XML del reporte</CardDescription>
        </CardHeader>
        <CardContent>
          {!xmlContent ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`
                border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer
                ${isDragging
                  ? "border-[var(--punch-red)] bg-[var(--punch-red)]/5"
                  : "border-[var(--lavender-grey)]/50 hover:border-[var(--space-indigo)]"
                }
              `}
            >
              <input
                type="file"
                accept=".xml"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-4 text-[var(--lavender-grey)]" />
                <p className="text-[var(--space-indigo)] font-medium mb-1">
                  Arrastra tu archivo XML aquí
                </p>
                <p className="text-sm text-[var(--lavender-grey)]">o haz clic para seleccionar</p>
              </label>
            </div>
          ) : (
            <div className="flex items-center gap-4 p-4 bg-[var(--platinum)] rounded-lg">
              <div className="w-12 h-12 rounded-lg bg-[var(--space-indigo)] flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[var(--space-indigo)]">{fileName}</p>
                <p className="text-sm text-[var(--lavender-grey)]">Archivo cargado correctamente</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={clearFile}
                className="text-[var(--lavender-grey)] hover:text-[var(--punch-red)]"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={!xmlContent}
        className="w-full bg-[var(--space-indigo)] hover:bg-[var(--space-indigo)]/90 text-white py-6 text-lg"
      >
        Generar Vista Previa
      </Button>
    </div>
  )
}
