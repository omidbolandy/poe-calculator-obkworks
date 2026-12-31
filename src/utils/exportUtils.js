import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

/**
 * Neutralize spreadsheet/CSV formula injection characters.
 */
export function sanitizeCell(value) {
  const str = String(value ?? '')
  if (/^[=+\-@\t\r]/.test(str)) {
    return `'${str}`
  }
  return str
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function exportAsCSV(result, switchName) {
  const lines = [
    ['Metric', 'Value'].map((c) => `"${sanitizeCell(c)}"`).join(','),
    ['Switch', switchName],
    ['Total PoE Budget (W)', result.budgetWatts],
    ['PoE Ports Available', result.poePorts],
    ['Devices Used (ports)', result.totalDevices],
    ['Total Power Used (W)', result.totalUsedWatts],
    ['Remaining Power (W)', result.remainingWatts],
    ['Utilization (%)', `${result.utilizationPercent}%`],
    ['Cable Derating Enabled', result.applyCableDerating ? 'Yes' : 'No'],
    ['Cable Length / Type', `${result.cableLengthMeters}m (${result.cableTypeId.toUpperCase()})`],
    ['Calculated At', result.calculatedAt]
  ].map((row) =>
    Array.isArray(row) ? row.map((c) => `"${sanitizeCell(c).replace(/"/g, '""')}"`).join(',') : row
  )

  lines.push('')
  lines.push(['Device Group', 'Standard', 'Class', 'Qty', 'Per Device (W)', 'Total (W)'].map((c) => `"${c}"`).join(','))
  for (const d of result.breakdown) {
    lines.push(
      [d.name, d.standard, d.classLabel, d.quantity, d.perDeviceWatts, d.totalWatts]
        .map((c) => `"${sanitizeCell(c).replace(/"/g, '""')}"`)
        .join(',')
    )
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  triggerDownload(blob, `poe-budget-${result.budgetWatts}w.csv`)
}

export function exportAsTXT(result, switchName) {
  const lines = [
    'PoE Budget Calculator Report',
    'https://poe.obkworks.tr',
    '============================',
    `Calculated At: ${sanitizeCell(result.calculatedAt)}`,
    `Switch: ${sanitizeCell(switchName)}`,
    `PoE Budget: ${result.budgetWatts} W`,
    `PoE Ports: ${result.totalDevices} / ${result.poePorts}`,
    `Total Power Used: ${result.totalUsedWatts} W (${result.utilizationPercent}%)`,
    `Remaining Headroom: ${result.remainingWatts} W`,
    `Cable Derating: ${result.applyCableDerating ? `${result.cableLengthMeters}m (${result.cableTypeId.toUpperCase()})` : 'Off'}`,
    '',
    'Device Breakdown:',
    'Device | Class | Qty | W/dev | Total (W)',
    '-------+-------+-----+-------+----------',
    ...result.breakdown.map(
      (d) =>
        `${sanitizeCell(d.name)} | ${d.standard} ${d.classLabel} | ${d.quantity} | ${d.perDeviceWatts} W | ${d.totalWatts} W`
    )
  ]

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' })
  triggerDownload(blob, `poe-budget-${result.budgetWatts}w.txt`)
}

export function exportAsExcel(result, switchName) {
  const summaryData = [
    ['Metric', 'Value'].map(sanitizeCell),
    ['Switch', sanitizeCell(switchName)],
    ['Total PoE Budget (W)', result.budgetWatts],
    ['PoE Ports Available', result.poePorts],
    ['Ports Used', result.totalDevices],
    ['Total Power Used (W)', result.totalUsedWatts],
    ['Remaining Power (W)', result.remainingWatts],
    ['Utilization (%)', result.utilizationPercent],
    ['Cable Derating', result.applyCableDerating ? `${result.cableLengthMeters}m (${result.cableTypeId.toUpperCase()})` : 'Off'],
    ['Over Budget?', result.isOverBudget ? 'YES' : 'NO'],
    ['Over Port Count?', result.isOverPorts ? 'YES' : 'NO'],
    ['Calculated At', sanitizeCell(result.calculatedAt)]
  ]

  const devicesData = [
    ['Device Group', 'Standard', 'Class', 'Quantity', 'Per Device (W)', 'Total (W)'].map(sanitizeCell),
    ...result.breakdown.map((d) => [
      sanitizeCell(d.name),
      sanitizeCell(d.standard),
      sanitizeCell(d.classLabel),
      d.quantity,
      d.perDeviceWatts,
      d.totalWatts
    ])
  ]

  const wb = XLSX.utils.book_new()
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData)
  const wsDevices = XLSX.utils.aoa_to_sheet(devicesData)

  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary')
  XLSX.utils.book_append_sheet(wb, wsDevices, 'Devices')

  XLSX.writeFile(wb, `poe-budget-${result.budgetWatts}w.xlsx`)
}

export function exportAsPDF(result, switchName) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })

  doc.setFontSize(18)
  doc.setTextColor(15, 23, 42)
  doc.text('PoE Budget Calculator Report', 40, 50)

  doc.setFontSize(10)
  doc.setTextColor(100, 116, 139)
  doc.text(`poe.obkworks.tr  |  Generated: ${sanitizeCell(result.calculatedAt)}`, 40, 68)

  doc.setFillColor(241, 245, 249)
  doc.roundedRect(40, 88, 515, 62, 6, 6, 'F')

  doc.setFontSize(11)
  doc.setTextColor(71, 85, 105)
  doc.text(`Switch: ${sanitizeCell(switchName)}`, 56, 110)

  doc.setFontSize(19)
  if (result.isOverBudget) {
    doc.setTextColor(220, 38, 38)
  } else {
    doc.setTextColor(37, 99, 235)
  }
  doc.text(
    `${result.totalUsedWatts} W / ${result.budgetWatts} W (${result.utilizationPercent}%)`,
    56,
    136
  )

  autoTable(doc, {
    startY: 168,
    head: [['Metric', 'Value']],
    body: [
      ['Total PoE Budget', `${result.budgetWatts} W`],
      ['Total Power Used', `${result.totalUsedWatts} W`],
      ['Remaining Headroom', `${result.remainingWatts} W`],
      ['Ports Used', `${result.totalDevices} / ${result.poePorts}`],
      ['Cable Length Derating', result.applyCableDerating ? `${result.cableLengthMeters}m (${result.cableTypeId.toUpperCase()})` : 'Off'],
      ['Budget Status', result.isOverBudget ? 'OVER BUDGET' : 'Within Budget']
    ],
    theme: 'striped',
    headStyles: { fillColor: [59, 130, 246] },
    styles: { fontSize: 10 }
  })

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 20,
    head: [['Device Group', 'Standard', 'Class', 'Qty', 'W / Device', 'Total (W)']],
    body: result.breakdown.map((d) => [
      sanitizeCell(d.name),
      d.standard,
      d.classLabel,
      String(d.quantity),
      `${d.perDeviceWatts} W`,
      `${d.totalWatts} W`
    ]),
    theme: 'grid',
    headStyles: { fillColor: [15, 23, 42] },
    styles: { fontSize: 9.5 }
  })

  doc.setFontSize(8.5)
  doc.setTextColor(148, 163, 184)
  doc.text(
    'All calculations performed locally in the browser. Verify final switch budgets against vendor datasheets.',
    40,
    795
  )

  doc.save(`poe-budget-${result.budgetWatts}w.pdf`)
}
