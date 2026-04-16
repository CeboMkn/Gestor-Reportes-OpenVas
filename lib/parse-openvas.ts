import { get } from "http"

export interface Vulnerability {
  id: string
  name: string
  host: string
  port: string
  severity: number
  threat: string
  cvss: string
  cve: string[]
  description: string
  solution: string
  impact: string
  insight: string
  affected: string
  family: string
  riskColor: string
  riskLabel: string
}

export interface ReportData {
  reportId: string
  taskName: string
  /* targetName: string */
  scanDate: string
  uniqueHosts: string[]
  scanStart: string
  scanEnd: string
  hostsCount: number
  vulnsCount: number
  vulnerabilities: Vulnerability[]
  summary: {
    critical: number
    high: number
    medium: number
    low: number
    log: number
  }
  globalRisk: string
  globalRiskColor: string
  extractedCompany: string
  extractedAddress: string
}

const priority: Record<string, number> = {
  "Crítica": 4,
  "Alta": 3,
  "Media": 2,
  "Baja": 1,
  "Log": 0
};

function getRiskInfoFromThreat(threat: string): { label: string; color: string } {
  const threatLower = threat.toLowerCase()
  if (threatLower === 'critical') return { label: 'Crítica', color: '#8B1A1A' }
  if (threatLower === 'high') return { label: 'Alta', color: '#E67E22' }
  if (threatLower === 'medium') return { label: 'Media', color: '#F1C40F' }
  if (threatLower === 'low') return { label: 'Baja', color: '#1992ca' }
  return { label: 'Log', color: '#7F8C8D' }
}

function extractTagValue(tags: string, key: string): string {
  const regex = new RegExp(`${key}=([^|]+)`)
  const match = tags.match(regex)
  return match ? match[1].trim() : ''
}

function getTextContent(element: Element | null): string {
  return element?.textContent?.trim() || ''
}

function extractIPFromHost(hostText: string): string {
  // Extract just the IP address from the host text
  // Host might contain additional info like asset_id
  const ipMatch = hostText.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/)
  return ipMatch ? ipMatch[1] : hostText
}

function parseTaskNameForCompanyInfo(taskName: string): { company: string; address: string } {
  // Format: "Discovery_J.Sevilla S.L-Calle Me La Invento, n100"
  // or: "Discovery_CompanyName-Address"
  const match = taskName.match(/Discovery_(.+?)-(.+)/)
  if (match) {
    // Clean company name: replace dots with spaces if they look like abbreviations
    let company = match[1].trim()
    // Handle "J.Sevilla S.L" -> "J. Sevilla S.L."
    company = company.replace(/\.(?=[A-Za-z])/g, '. ')

    const address = match[2].trim()
    return { company, address }
  }
  return { company: '', address: '' }
}

const getUniqueIps = (hosts: NodeListOf<Element>): string[] => {
  const ips = Array.from(hosts)
    .map(host => host.querySelector('ip')?.textContent?.trim())
    .filter((ip): ip is string => Boolean(ip));

  return [...new Set(ips)];
};

export function parseOpenVasXml(xmlString: string): ReportData {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xmlString, 'text/xml')

  const report = doc.querySelector('report')
  const task = doc.querySelector('task')
  const targets = doc.querySelectorAll('host')
  const uniqueHosts = getUniqueIps(targets)

  const reportId = report?.getAttribute('id') || ''
  const taskName = getTextContent(task?.querySelector('name') || null)
  /* const targetName = getTextContent(target?.querySelector('name') || null) */

  // Extract company info from task name
  const { company: extractedCompany, address: extractedAddress } = parseTaskNameForCompanyInfo(taskName)

  const timestamp = getTextContent(doc.querySelector('timestamp'))
  const scanStart = getTextContent(doc.querySelector('scan_start'))
  const scanEnd = getTextContent(doc.querySelector('scan_end'))
  const hostsCount = parseInt(getTextContent(doc.querySelector('hosts > count'))) || 0
  /* const vulnsCount = parseInt(getTextContent(doc.querySelector('vulns > count'))) || 0 */

  // Parse results
  const results = doc.querySelectorAll('result')
  const vulnerabilities: Vulnerability[] = []
  const seenIds = new Set<string>()

  results.forEach((result) => {
    const id = result.getAttribute('id') || ''
    if (seenIds.has(id)) return
    seenIds.add(id)

    const nvt = result.querySelector('nvt')
    const name = getTextContent(result.querySelector('name'))

    // Extract only IP from host
    const hostElement = result.querySelector('host')
    const hostRaw = hostElement?.textContent || ''
    const host = extractIPFromHost(hostRaw)

    const port = getTextContent(result.querySelector('port'))
    const severity = parseFloat(getTextContent(result.querySelector('severity'))) || 0

    // Use the threat field from XML for categorization
    const threat = getTextContent(result.querySelector('threat')) ||
      getTextContent(result.querySelector('original_threat')) ||
      'Log'

    const description = getTextContent(result.querySelector('description'))
    const solution = getTextContent(nvt?.querySelector('solution') || null)
    const family = getTextContent(nvt?.querySelector('family') || null)
    const tags = getTextContent(nvt?.querySelector('tags') || null)

    // Extract CVEs
    const refs = nvt?.querySelectorAll('refs > ref[type="cve"]')
    const cves: string[] = []
    refs?.forEach((ref) => {
      const cveId = ref.getAttribute('id')
      if (cveId) cves.push(cveId)
    })

    // Extract info from tags
    const impact = extractTagValue(tags, 'impact')
    const insight = extractTagValue(tags, 'insight')
    const affected = extractTagValue(tags, 'affected')

    // Use threat level for risk info
    const riskInfo = getRiskInfoFromThreat(threat)

    vulnerabilities.push({
      id,
      name,
      host,
      port,
      severity,
      threat,
      cvss: severity.toFixed(1),
      cve: cves,
      description,
      solution,
      impact,
      insight,
      affected,
      family,
      riskColor: riskInfo.color,
      riskLabel: riskInfo.label,
    })
  })

  // Sort by severity descending
  vulnerabilities.sort((a, b) => {
    const diff = priority[b.riskLabel] - priority[a.riskLabel];
    if (diff !== 0) return diff;

    // desempate dentro del mismo nivel → por severity
    return b.severity - a.severity;
  });

  // Calculate summary using threat field
  const summary = {
    critical: vulnerabilities.filter((v) => v.threat.toLowerCase() === 'critical').length,
    high: vulnerabilities.filter((v) => v.threat.toLowerCase() === 'high').length,
    medium: vulnerabilities.filter((v) => v.threat.toLowerCase() === 'medium').length,
    low: vulnerabilities.filter((v) => v.threat.toLowerCase() === 'low').length,
    log: vulnerabilities.filter((v) => v.threat.toLowerCase() === 'log').length,
  }
  const vulnsCount = vulnerabilities.filter((v) => v.riskLabel.toLowerCase() !== 'log').length

  // Calculate global risk
  let globalRisk = 'Bajo'
  let globalRiskColor = '#1992ca'

  if (summary.critical > 0) {
    globalRisk = 'Crítico'
    globalRiskColor = '#8B1A1A'
  } else if (summary.high > 0) {
    globalRisk = 'Alto'
    globalRiskColor = '#E67E22'
  } else if (summary.medium > 0) {
    globalRisk = 'Medio'
    globalRiskColor = '#F1C40F'
  }

  return {
    reportId,
    taskName,
    uniqueHosts,
    scanDate: timestamp,
    scanStart,
    scanEnd,
    hostsCount,
    vulnsCount,
    vulnerabilities,
    summary,
    globalRisk,
    globalRiskColor,
    extractedCompany,
    extractedAddress,
  }
}
