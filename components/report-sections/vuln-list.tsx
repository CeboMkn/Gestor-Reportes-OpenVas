import type { ReportData, Vulnerability } from "@/lib/parse-openvas"
import { SectionHeader } from "./section-header"

interface VulnListProps {
  vulnerabilities: Vulnerability[]
  company: {
    name: string
    address: string
    contact: string
    reportNumber: string
  }
  report: ReportData
  pageIndex: number
  totalListPages: number
  globalStartIndex: number
}

export function ReportVulnList({
  vulnerabilities,
  company,
  report,
  pageIndex,
  globalStartIndex
}: VulnListProps) {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader title={company.name} company={company} report={report} />

      {/* {pageIndex === 0 && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
            Listado de <span className="text-[var(--punch-red)]">Vulnerabilidades</span>
          </h2>
          <div className="w-16 h-1 bg-[var(--punch-red)] rounded mb-4" />
          <p className="text-sm text-[var(--space-indigo)]">
            A continuación se presenta la relación ordenada de vulnerabilidades detectadas.
          </p>
        </div>
      )} */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
          Listado de <span className="text-[var(--punch-red)]">Vulnerabilidades</span>
        </h2>
        <div className="w-16 h-1 bg-[var(--punch-red)] rounded mb-4" />
        <p className="text-sm text-[var(--space-indigo)]">
          A continuación se presenta la relación ordenada de vulnerabilidades detectadas.
        </p>
      </div>

      <table className="w-full text-sm flex-1">
        <thead>
          <tr className="border-b-2 border-[var(--space-indigo)]">
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-8">
              #
            </th>
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider">
              Nombre
            </th>
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-24">
              Host
            </th>
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-20">
              Puerto
            </th>
            <th className="py-2 px-2 text-center text-sm font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-16">
              Riesgo
            </th>
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-14">
              CVSS
            </th>
            <th className="py-2 px-2 text-center text-xs font-semibold text-[var(--space-indigo)] uppercase tracking-wider w-28">
              CVE
            </th>
          </tr>
        </thead>
        <tbody>
          {vulnerabilities.map((vuln, index) => {
            const globalIndex = globalStartIndex + index + 1
            return (
              <tr
                key={vuln.id}
                className="border-b border-[var(--lavender-grey)]/20 text-center"
              >
                <td className="py-2 px-2 font-mono text-xs text-[var(--lavender-grey)]">
                  {globalIndex}
                </td>
                <td className="py-2 px-2 text-xs font-medium text-[var(--space-indigo)]">
                  <span className="line-clamp-2">{vuln.name}</span>
                </td>
                <td className="py-2 px-2 font-mono text-xs text-[var(--space-indigo)]">
                  {vuln.host}
                </td>
                <td className="py-2 px-2 font-mono text-xs text-[var(--space-indigo)]">
                  {vuln.port}
                </td>
                <td className="py-2 px-2">
                  <span
                    className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold text-white whitespace-nowrap w-full"
                    style={{ backgroundColor: vuln.riskColor }}
                  >
                    {vuln.riskLabel}
                  </span>
                </td>
                <td className="py-2 px-2">
                  <span className="font-mono text-xs font-semibold text-[var(--space-indigo)]">
                    {vuln.cvss}
                  </span>
                </td>
                <td className="py-2 px-2 text-[10px] text-[var(--lavender-grey)]">
                  {vuln.cve.length > 0 ? (
                    <>
                      {vuln.cve.slice(0, 1).join(", ")}
                      {vuln.cve.length > 1 && <span className="text-[var(--punch-red)]"> +{vuln.cve.length - 1}</span>}
                    </>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
