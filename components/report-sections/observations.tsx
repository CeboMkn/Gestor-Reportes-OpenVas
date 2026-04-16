import type { ReportData } from "@/lib/parse-openvas"
import { SectionHeader } from "./section-header"
import { MessageSquare } from "lucide-react"

interface ObservationsProps {
  observations: string
  company: {
    name: string
    address: string
    contact: string
    reportNumber: string
  }
  report: ReportData
}

export function ReportObservations({ observations, company, report }: ObservationsProps) {
  return (
    <div className="h-full flex flex-col">
      <SectionHeader title="Observaciones" company={company} report={report} />

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[var(--space-indigo)] mb-1">
          <span className="text-[var(--punch-red)]">Observaciones</span> del Auditor
        </h2>
        <div className="w-16 h-1 bg-[var(--punch-red)] rounded" />
      </div>

      <div className="bg-[var(--platinum)] rounded-lg p-6 flex-1">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[var(--space-indigo)] flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-[var(--space-indigo)] leading-relaxed whitespace-pre-wrap">
              {observations}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
