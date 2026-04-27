import type { ReportData, Vulnerability } from "@/lib/parse-openvas"
import { SectionHeader } from "./section-header"
import { Server, Globe, AlertTriangle, Wrench, ExternalLink } from "lucide-react"

interface VulnDetailProps {
  vulnerabilities: Vulnerability[]
  company: {
    name: string
    address: string
    contact: string
    reportNumber: string
  }
  report: ReportData
  pageIndex: number
  totalDetailPages: number
  globalStartIndex: number
}

export function ReportVulnDetail({
  vulnerabilities,
  company,
  report,
  pageIndex,
  globalStartIndex
}: VulnDetailProps) {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader title={company.name} company={company} report={report} />

      {/* {pageIndex === 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
            Detalle de <span className="text-[var(--punch-red)]">Hallazgos</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--punch-red)] rounded" />
        </div>
      )} */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
          Detalle de <span className="text-[var(--punch-red)]">Hallazgos</span>
        </h2>
        <div className="w-16 h-1 bg-[var(--punch-red)] rounded" />
      </div>

      <div className="space-y-4 flex-1">
        {vulnerabilities.map((vuln, index) => {
          const globalIndex = globalStartIndex + index + 1
          return (
            <div key={vuln.id} className="border border-[var(--lavender-grey)]/30 rounded-lg overflow-hidden">
              {/* Header */}
              <div
                className="px-4 py-3 flex items-center justify-between"
                style={{ backgroundColor: vuln.riskColor }}
              >
                <h3 className="text-white font-semibold text-sm">
                  {globalIndex}. {vuln.name}
                </h3>
                <span className="bg-white/20 backdrop-blur px-2 py-0.5 rounded-full text-white text-xs font-medium">
                  CVSS {vuln.cvss}
                </span>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-4 border-b border-[var(--lavender-grey)]/20 text-xs">
                <div className="px-3 py-2 border-r border-[var(--lavender-grey)]/20">
                  <div className="flex items-center gap-1 text-[10px] text-[var(--lavender-grey)] mb-0.5">
                    <Server className="w-3 h-3" />
                    <span>Host</span>
                  </div>
                  <p className="font-mono text-[var(--space-indigo)]">{vuln.host}</p>
                </div>
                <div className="px-3 py-2 border-r border-[var(--lavender-grey)]/20">
                  <div className="flex items-center gap-1 text-[10px] text-[var(--lavender-grey)] mb-0.5">
                    <Globe className="w-3 h-3" />
                    <span>Puerto</span>
                  </div>
                  <p className="font-mono text-[var(--space-indigo)]">{vuln.port}</p>
                </div>
                <div className="px-3 py-2 border-r border-[var(--lavender-grey)]/20">
                  <div className="flex items-center gap-1 text-[10px] text-[var(--lavender-grey)] mb-0.5">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Riesgo</span>
                  </div>
                  <span
                    className="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold text-white"
                    style={{ backgroundColor: vuln.riskColor }}
                  >
                    {vuln.riskLabel}
                  </span>
                </div>
                <div className="px-3 py-2">
                  <div className="flex items-center gap-1 text-[10px] text-[var(--lavender-grey)] mb-0.5">
                    <ExternalLink className="w-3 h-3" />
                    <span>CVE</span>
                  </div>
                  <p className="text-[var(--space-indigo)]">
                    {vuln.cve.length > 0 ? vuln.cve.slice(0, 2).join(", ") : "N/A"}
                    {vuln.cve.length > 2 && <span className="text-[var(--punch-red)]"> +{vuln.cve.length - 2}</span>}
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="grid grid-cols-2 divide-x divide-[var(--lavender-grey)]/20">
                <div className="p-3">
                  <h4 className="flex items-center gap-1 text-xs font-semibold text-[var(--space-indigo)] mb-2">
                    <div className="w-0.5 h-3 bg-[var(--punch-red)] rounded" />
                    Descripción
                  </h4>
                  <p className="text-[11px] text-[var(--space-indigo)] leading-relaxed line-clamp-10">
                    {vuln.description || (
                      <span className="italic text-[var(--lavender-grey)]">
                        Sin descripción disponible.
                      </span>
                    )}
                  </p>
                  {vuln.impact && (
                    <div className="mt-2">
                      <h4 className="flex items-center gap-1 text-xs font-semibold text-[var(--space-indigo)] mb-2">
                        <div className="w-0.5 h-3 bg-[var(--punch-red)] rounded" />
                        Impacto
                      </h4>
                      <p className="text-[11px] text-[var(--space-indigo)] leading-relaxed">
                        {vuln.impact}
                      </p>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h4 className="flex items-center gap-1 text-xs font-semibold text-[var(--space-indigo)] mb-2">
                    <Wrench className="w-3 h-3 text-[var(--punch-red)]" />
                    Solución
                  </h4>
                  <p className="text-[11px] text-[var(--space-indigo)] leading-relaxed ">
                    {vuln.solution || (
                      <span className="italic text-[var(--lavender-grey)]">
                        Consultar documentación del fabricante.
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
