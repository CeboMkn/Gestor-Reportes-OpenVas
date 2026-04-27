import { ReactNode } from "react"
import type { ReportData } from "@/lib/parse-openvas"

interface A4PageProps {
  children: ReactNode
  pageNumber?: number
  totalPages?: number
  report: ReportData
  showPageNumber?: boolean
  company: { name: string }
}



export function A4Page({ children, pageNumber, totalPages, showPageNumber = true, company, report }: A4PageProps) {
  const formattedDate = report?.scanDate
    ? new Date(report.scanDate).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    : ""
  return (
    <div
      className="relative bg-white shadow-lg mx-auto"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '10mm',
        boxSizing: 'border-box',
        pageBreakAfter: 'always',
        pageBreakInside: 'avoid',
      }}
    >
      <div className="h-full">
        {children}
      </div>

      {showPageNumber && pageNumber && totalPages && company && (
        <div
          className="absolute bottom-5 left-4 right-4 px-6 text-sm text-[var(--lavender-grey)]"
          style={{ marginBottom: '5mm' }}
        >
          <div className="flex justify-between items-center w-full">

            {/* Izquierda */}
            <div>
              <span className="text-xs text-[var(--space-indigo)]">{formattedDate}</span>
            </div>

            {/* Derecha */}
            <div>
              <span className="text-xs text-[var(--space-indigo)]">Página {pageNumber} de {totalPages}</span>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}
