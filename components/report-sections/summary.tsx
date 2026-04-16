import type { ReportData } from "@/lib/parse-openvas"
import { SectionHeader } from "./section-header"
import { AlertTriangle, AlertCircle, Info, FileText } from "lucide-react"

interface SummaryProps {
  report: ReportData
  company: {
    name: string
    address: string
    contact: string
    reportNumber: string
  }
}

export function ReportSummary({ report, company }: SummaryProps) {
  const formattedDate = report.scanDate
    ? new Date(report.scanDate).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    : ""

  const totalActive =
    report.summary.critical + report.summary.high + report.summary.medium + report.summary.low

  return (
    <div className="h-full flex flex-col">
      <SectionHeader title={company.name} company={company} report={report} />

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
          Resumen <span className="text-[var(--punch-red)]">Ejecutivo</span>
        </h2>
        <div className="w-16 h-1 bg-[var(--punch-red)] rounded" />
      </div>

      <div className="prose prose-slate max-w-none mb-6">
        <p className="text-sm text-[var(--space-indigo)] leading-relaxed">
          El presente informe recoge los resultados del análisis de vulnerabilidades de tipo{" "}
          <strong>Infraestructura de Red</strong> realizado sobre los sistemas de{" "}
          <strong>{company.name || "la empresa auditada"}</strong> con fecha{" "}
          <strong>{formattedDate}</strong>. Se identificaron un total de{" "}
          <strong>{totalActive} vulnerabilidades</strong> activas.
        </p>
        <p className="text-sm text-[var(--space-indigo)] leading-relaxed mt-3">
          El nivel de riesgo global de la infraestructura auditada se ha determinado como{" "}
          <strong style={{ color: report.globalRiskColor }}>{report.globalRisk}</strong>, en función
          de la criticidad y el número de hallazgos obtenidos. Se recomienda atender con carácter
          urgente todas las vulnerabilidades clasificadas como <em>Críticas</em> y <em>Altas</em>.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        <div className="bg-[#8B1A1A] rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-2xl font-bold">{report.summary.critical}</span>
          </div>
          <p className="text-xs font-medium opacity-90">Críticas</p>
        </div>
        <div className="bg-[#E67E22] rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-2xl font-bold">{report.summary.high}</span>
          </div>
          <p className="text-xs font-medium opacity-90">Altas</p>
        </div>
        <div className="bg-[#F1C40F] rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-4 h-4" />
            <span className="text-2xl font-bold">{report.summary.medium}</span>
          </div>
          <p className="text-xs font-medium opacity-90">Medias</p>
        </div>
        <div className="bg-[#1992ca] rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <Info className="w-4 h-4" />
            <span className="text-2xl font-bold">{report.summary.low}</span>
          </div>
          <p className="text-xs font-medium opacity-90">Bajas</p>
        </div>
        <div className="bg-[#7F8C8D] rounded-lg p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-4 h-4" />
            <span className="text-2xl font-bold">{report.summary.log}</span>
          </div>
          <p className="text-xs font-medium opacity-90">Logs</p>
        </div>
      </div>

      {/* Global Risk Box */}
      <div className="bg-[var(--platinum)] rounded-lg p-5 flex items-center gap-5 mb-6">
        <div className="text-center">
          <p className="text-xs text-[var(--lavender-grey)] mb-1">Riesgo Global</p>
          <p className="text-3xl font-bold" style={{ color: report.globalRiskColor }}>
            {report.globalRisk}
          </p>
        </div>
        <div className="flex-1 text-xs text-[var(--space-indigo)] leading-relaxed border-l-2 border-[var(--lavender-grey)]/30 pl-5">
          Determinado según la presencia de vulnerabilidades críticas y altas en la infraestructura
          evaluada. Este valor orienta la prioridad de respuesta del equipo de seguridad del
          cliente.
        </div>
      </div>

      {/* Scan Info */}
      <div className="border border-[var(--lavender-grey)]/30 rounded-lg p-3 mb-6">
        <p className="text-[10px] text-[var(--lavender-grey)] uppercase tracking-wider mb-1">
          Objetivo/s
        </p>
        <p className="text-lg font-bold text-[var(--space-indigo)]">
          {report.uniqueHosts?.length
            ? report.uniqueHosts.join(" - ")
            : "—"}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-6 mt-auto">
        <div className="border border-[var(--lavender-grey)]/30 rounded-lg p-3">
          <p className="text-[10px] text-[var(--lavender-grey)] uppercase tracking-wider mb-1">
            Hosts Analizados
          </p>
          <p className="text-lg font-bold text-[var(--space-indigo)]">{report.hostsCount}</p>
        </div>

        <div className="border border-[var(--lavender-grey)]/30 rounded-lg p-3">
          <p className="text-[10px] text-[var(--lavender-grey)] uppercase tracking-wider mb-1">
            Total Hallazgos
          </p>
          <p className="text-lg font-bold text-[var(--space-indigo)]">{report.vulnsCount}</p>
        </div>
      </div>
    </div>
  )
}
