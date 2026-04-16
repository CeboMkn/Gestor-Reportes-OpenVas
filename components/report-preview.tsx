"use client"

import { useMemo } from "react"
import type { ReportData, Vulnerability } from "@/lib/parse-openvas"
import { ReportCover } from "./report-sections/cover"
import { ReportSummary } from "./report-sections/summary"
import { ReportVulnList } from "./report-sections/vuln-list"
import { ReportVulnDetail } from "./report-sections/vuln-detail"
import { ReportObservations } from "./report-sections/observations"
import { A4Page } from "./report-sections/a4-page"
import { MarcaAgua } from "./ui/marca_agua"

interface CompanyData {
  name: string
  address: string
  contact: string
  reportNumber: string
}

interface ReportPreviewProps {
  report: ReportData
  company: CompanyData
  observations: string
}

export function ReportPreview({ report, company, observations }: ReportPreviewProps) {
  const activeVulns = report.vulnerabilities.filter((v) => v.threat.toLowerCase() !== 'log')

  // Calculate total pages
  const pageCount = useMemo(() => {
    let count = 1 // Cover
    count += 1 // Summary

    // Vuln list pages (15 per page)
    const vulnListPages = Math.ceil(activeVulns.length / 15) || 1
    count += vulnListPages

    // Vuln detail pages (2 per page)
    const vulnDetailPages = Math.ceil(activeVulns.length / 2) || 1
    count += vulnDetailPages

    // Observations (1 page if exists)
    if (observations) count += 1

    return count
  }, [activeVulns.length, observations])

  // Build pages with page numbers
  const paginatedVulnList = useMemo(() => {
    const pageSize = 17
    const pages: Vulnerability[][] = []
    for (let i = 0; i < activeVulns.length; i += pageSize) {
      pages.push(activeVulns.slice(i, i + pageSize))
    }
    return pages.length > 0 ? pages : [[]]
  }, [activeVulns])

  const paginatedVulnDetail = useMemo(() => {
    const pageSize = 2
    const pages: Vulnerability[][] = []
    for (let i = 0; i < activeVulns.length; i += pageSize) {
      pages.push(activeVulns.slice(i, i + pageSize))
    }
    return pages.length > 0 ? pages : [[]]
  }, [activeVulns])

  // Calculate page numbers for each section
  let currentPage = 1
  const coverPageNum = currentPage++
  const summaryPageNum = currentPage++
  const vulnListStartPage = currentPage
  currentPage += paginatedVulnList.length
  const vulnDetailStartPage = currentPage
  currentPage += paginatedVulnDetail.length
  const observationsPageNum = observations ? currentPage : null

  return (
    <div
      className="report-container bg-[var(--lavender-grey)]/20 py-8 space-y-8"
      id="report-content"
      style={{ minWidth: '230mm' }}
    >

      {/* Cover Page */}
      <A4Page pageNumber={coverPageNum} totalPages={pageCount} showPageNumber={false} company={company} report={report}>
        <ReportCover report={report} company={company} />
      </A4Page>

      {/* Summary Section */}
      <A4Page pageNumber={summaryPageNum} totalPages={pageCount} company={company} report={report}>
        <MarcaAgua />
        <ReportSummary report={report} company={company} />
      </A4Page>

      {/* Vulnerability List Pages */}
      {paginatedVulnList.map((pageVulns, idx) => (
        <A4Page
          key={`list-${idx}`}
          pageNumber={vulnListStartPage + idx}
          totalPages={pageCount}
          company={company}
          report={report}
        >
          <MarcaAgua />
          <ReportVulnList
            vulnerabilities={pageVulns}
            company={company}
            report={report}
            pageIndex={idx}
            totalListPages={paginatedVulnList.length}
            globalStartIndex={idx * 15}
          />
        </A4Page>
      ))}

      {/* Vulnerability Detail Pages */}
      {paginatedVulnDetail.map((pageVulns, idx) => (

        <A4Page
          key={`detail-${idx}`}
          pageNumber={vulnDetailStartPage + idx}
          totalPages={pageCount}
          company={company}
          report={report}
        >
          <MarcaAgua />
          <ReportVulnDetail
            vulnerabilities={pageVulns}
            company={company}
            report={report}
            pageIndex={idx}
            totalDetailPages={paginatedVulnDetail.length}
            globalStartIndex={idx * 2}
          />
        </A4Page>
      ))}

      {/* Observations */}
      {observations && observationsPageNum && (
        <A4Page pageNumber={observationsPageNum} totalPages={pageCount} company={company} report={report}>
          <ReportObservations observations={observations} company={company} report={report} />
        </A4Page>
      )}
    </div>
  )
}
