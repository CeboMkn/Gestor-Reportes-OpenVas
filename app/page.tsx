"use client"

import { useState, useRef } from "react"
import { UploadForm } from "@/components/upload-form"
import { ReportPreview } from "@/components/report-preview"
import { parseOpenVasXml, type ReportData } from "@/lib/parse-openvas"
import { Button } from "@/components/ui/button"
import { Shield, FileDown, ArrowLeft, Eye } from "lucide-react"

export default function Home() {
  const [reportData, setReportData] = useState<ReportData | null>(null)
  const [companyData, setCompanyData] = useState({
    name: "",
    address: "",
    contact: "",
    reportNumber: "",
  })
  const [observations, setObservations] = useState("")
  const [view, setView] = useState<"form" | "preview">("form")
  const [isExporting, setIsExporting] = useState(false)
  const reportRef = useRef<HTMLDivElement>(null)

  const handleDataReady = (data: {
    xmlContent: string
    company: typeof companyData
    observations: string
  }) => {
    const parsed = parseOpenVasXml(data.xmlContent)
    setReportData(parsed)
    setCompanyData(data.company)
    setObservations(data.observations)
    setView("preview")
  }

  const handleExportPdf = async () => {
    const element = document.getElementById("report-content")
    if (!element) return

    setIsExporting(true)

    try {
      const clone = element.cloneNode(true) as HTMLElement

      // =========================
      // 1. IMÁGENES A BASE64
      // =========================
      const images = Array.from(clone.querySelectorAll("img"))

      await Promise.all(
        images.map(async (img) => {
          try {
            const response = await fetch(img.src)
            const blob = await response.blob()

            const base64 = await new Promise<string>((resolve) => {
              const reader = new FileReader()
              reader.onloadend = () => resolve(reader.result as string)
              reader.readAsDataURL(blob)
            })

            img.src = base64
          } catch { }
        })
      )

      // =========================
      // 2. BACKGROUND IMAGES
      // =========================
      const allElements = Array.from(clone.querySelectorAll("*")) as HTMLElement[]

      await Promise.all(
        allElements.map(async (el) => {
          const bg = el.style.backgroundImage

          if (bg && bg.includes("url(")) {
            const match = bg.match(/url\(["']?([^"')]+)["']?\)/)

            if (match?.[1] && !match[1].startsWith("data:")) {
              try {
                const url = match[1].startsWith("http")
                  ? match[1]
                  : window.location.origin + match[1]

                const response = await fetch(url)
                const blob = await response.blob()

                const base64 = await new Promise<string>((resolve) => {
                  const reader = new FileReader()
                  reader.onloadend = () => resolve(reader.result as string)
                  reader.readAsDataURL(blob)
                })

                el.style.backgroundImage = `url(${base64})`
              } catch { }
            }
          }

          // =========================
          // 3. FORZAR FUENTE (CLAVE PARA GEIST)
          // =========================
          el.style.fontFamily = "Geist, system-ui, sans-serif"
        })
      )

      // =========================
      // 4. SOLO CSS REAL (NO HEAD ENTERO)
      // =========================
      const styles = Array.from(document.styleSheets)
        .map((sheet) => {
          try {
            return Array.from(sheet.cssRules)
              .map((rule) => rule.cssText)
              .join("\n")
          } catch {
            return ""
          }
        })
        .join("\n")

      // =========================
      // 5. HTML FINAL LIMPIO
      // =========================
      const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>Informe de Vulnerabilidades${companyData.name ? ` - ${companyData.name}` : ""}</title>

  <style>
    ${styles}

    /* 🔥 FIX CRÍTICO: fuentes PDF */
    @font-face {
      font-family: "Geist";
      src: local("Geist"), local("system-ui");
    }

    body {
      font-family: Geist, system-ui, sans-serif !important;
      background: white !important;
      color: black;
    }
  </style>
</head>

<body>
  ${clone.innerHTML}
</body>
</html>`

      // =========================
      // 6. DESCARGA
      // =========================
      const blob = new Blob([html], { type: "text/html;charset=utf-8" })
      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = `informe_vulnerabilidades_${companyData.name || "report"}.html`
      a.click()

      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error exporting HTML:", error)
    } finally {
      setIsExporting(false)
    }
  }

  /* const handleExportPdf = async () => {
    const element = document.getElementById("report-content")
    if (!element) return

    setIsExporting(true)

    try {
      const html2pdf = (await import("html2pdf.js")).default

      const opt = {
        margin: 0,
        filename: `informe_vulnerabilidades_${companyData.name || "report"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          scrollY: 0,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: { mode: ["css"], avoid: ".avoid-break" },
      }

      await html2pdf().set(opt).from(element).save()
    } catch (error) {
      console.error("Error exporting PDF:", error)
    } finally {
      setIsExporting(false)
    }
  } */

  const handleBack = () => {
    setView("form")
  }

  return (
    <div className="min-h-screen bg-[var(--platinum)]">
      {/* Header */}
      <header className="bg-[var(--space-indigo)] text-white py-4 px-6 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--punch-red)] flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">OpenVAS Report Generator</h1>
              <p className="text-xs text-[var(--lavender-grey)]">
                Convierte reportes XML a PDF profesional
              </p>
            </div>
          </div>

          {view === "preview" && (
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleBack}
                className="border-[var(--lavender-grey)] text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver
              </Button>
              <Button
                onClick={handleExportPdf}
                disabled={isExporting}
                className="bg-[var(--punch-red)] hover:bg-[var(--flag-red)] text-white"
              >
                <FileDown className="w-4 h-4 mr-2" />
                {isExporting ? "Exportando..." : "Exportar HTML"}
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {view === "form" ? (
          <div className="max-w-2xl mx-auto py-12 px-6">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--space-indigo)]/10 text-[var(--space-indigo)] text-sm mb-4">
                <Eye className="w-4 h-4" />
                <span>Vista previa en formato A4</span>
              </div>
              <h2 className="text-3xl font-bold text-[var(--space-indigo)] mb-2">
                Genera tu informe de vulnerabilidades
              </h2>
              <p className="text-[var(--lavender-grey)]">
                Sube el archivo XML de OpenVAS y personaliza los datos del informe
              </p>
            </div>
            <UploadForm onDataReady={handleDataReady} />
          </div>
        ) : (
          <div
            ref={reportRef}
            className="overflow-x-auto"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingBottom: '2rem'
            }}
          >
            {reportData && (
              <ReportPreview
                report={reportData}
                company={companyData}
                observations={observations}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}
