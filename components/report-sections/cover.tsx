import type { ReportData } from "@/lib/parse-openvas"
import { Shield, Activity, Server } from "lucide-react"
import logo_nallam from "@/public/logo_nallam.png"
import Image from "next/image";

interface CoverProps {
  report: ReportData
  company: {
    name: string
    address: string
    contact: string
    reportNumber: string
  }
}

export function ReportCover({ report, company }: CoverProps) {
  const formattedDate = report.scanDate
    ? new Date(report.scanDate).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    : ""

  return (
    <div
      className="relative overflow-hidden flex flex-col"
      style={{
        /* width: '180mm',  */
        height: '277mm',
        /* margin: '-15mm', */
      }}
    >
      {/* Dark Header Section */}
      <div
        className="relative px-8 pt-6 pb-16"
        style={{
          backgroundColor: '#f6f6fa',
          height: '50%',
        }}
      >

        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <Image src={logo_nallam} alt="Logo" style={{ maxWidth: '25%' }} />
        </div>

        {/* Title */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5" style={{ backgroundColor: '#ef233c' }} />
            <span className="text-xs uppercase tracking-widest" style={{ color: '#000000' }}>
              Informe de Seguridad
            </span>
          </div>
          <h1 className="text-4xl font-light mb-2" style={{ color: '#000000' }}>
            Analisis de
          </h1>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#ef233c' }}>
            Vulnerabilidades
          </h1>
          <h1 className="text-4xl font-light mb-2" style={{ color: '#000000' }}>
            en infraestructura de red
          </h1>

          <p className="mt-6 text-sm leading-relaxed max-w-md" style={{ color: '#363636' }}>
            Evaluacion integral de la seguridad de la infraestructura
            de red mediante pruebas automatizadas de penetracion.
          </p>
        </div>
      </div>

      {/* White Content Section */}
      <div
        className="flex-1 px-8 py-8 flex flex-col"
        style={{ backgroundColor: '#ffffff' }}
      >
        {/* Client Info */}
        <div className="mb-8" style={{
          borderLeft: "4px solid #ef233c",
          paddingLeft: "1rem",
        }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-2"
            style={{ color: '#ef233c' }}
          >
            Cliente
          </p>
          <h2
            className="text-2xl font-bold mb-2"
            style={{ color: '#2b2d42' }}
          >
            {company.name || "Empresa Cliente"}
          </h2>
          <p
            className="text-sm"
            style={{ color: '#8d99ae' }}
          >
            {company.address || "Direccion del cliente"}
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid gap-6 mb-8">
          <div
            className="rounded-lg p-4"
            style={{ backgroundColor: '#edf2f4' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4" style={{ color: '#ef233c' }} />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: '#8d99ae' }}
              >
                Tipo de Analisis
              </span>
            </div>
            <p
              className="font-semibold"
              style={{ color: '#2b2d42' }}
            >
              Test de vulnerabilidades
            </p>
          </div>

          <div
            className="rounded-lg p-4"
            style={{ backgroundColor: '#edf2f4' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4" style={{ color: '#ef233c' }} />
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: '#8d99ae' }}
              >
                Infraestructura
              </span>
            </div>
            <p
              className="font-semibold"
              style={{ color: '#2b2d42' }}
            >
              Analisis de red
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex justify-between items-end pt-6 mt-6 mt-auto"
          style={{ borderTop: '1px solid #edf2f4' }}
        >
          <div>
            <p
              className="text-xs uppercase tracking-wider mb-1"
              style={{ color: '#8d99ae' }}
            >
              Fecha del informe
            </p>
            <p
              className="font-semibold"
              style={{ color: '#2b2d42' }}
            >
              {formattedDate}
            </p>
          </div>
          <div className="text-right">
            <p
              className="text-xs uppercase tracking-wider mb-1"
              style={{ color: '#8d99ae' }}
            >
              Numero de informe
            </p>
            <p
              className="font-semibold"
              style={{ color: '#2b2d42' }}
            >
              {company.reportNumber || "INF-000000"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
