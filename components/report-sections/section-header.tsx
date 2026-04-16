import type { ReportData } from "@/lib/parse-openvas"
import { Shield } from "lucide-react"
import Image from "next/image";
import logo_nallam from "@/public/logo_nallam.png"

interface SectionHeaderProps {
  title: string
  company: { name: string }
  report: ReportData
}

export function SectionHeader({ title, company, report }: SectionHeaderProps) {
  const formattedDate = report.scanDate
    ? new Date(report.scanDate).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : ""

  return (
    <div className="flex items-center justify-between border-b-2 border-[var(--space-indigo)] pb-3 mb-6">
      <div className="flex items-center gap-3">
        
        <span className="text-xl font-bold text-[var(--space-indigo)]">{title}</span>
        
      </div>
      <Image src={logo_nallam} alt="Logo" style={{maxWidth: '15%'}}/>
      {/* <div className="text-right text-sm text-[var(--lavender-grey)]">
        <span className="font-medium">{company.name}</span>
        <span className="mx-2">·</span>
        <span>{formattedDate}</span>
      </div> */}
    </div>
  )
}
