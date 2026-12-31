export default {
  common: {
    backToTop: 'Back to top'
  },
  nav: {
    brand: 'PoE',
    home: 'Home',
    calculator: 'Calculator',
    privacy: 'Privacy',
    contact: 'Contact',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    langSwitch: 'Switch language'
  },
  home: {
    badge: 'Standalone · Client-side · Zero backend',
    title: 'Plan your switch PoE budget with precision',
    subtitle:
      'Compare IEEE reserved vs. real-world draw across 6 popular switches, model Cat5e–Cat8 cable losses and cold-boot spikes, preview ports visually, send AC draw to your UPS calculator, and export PDF, Excel, or CSV.',
    ctaPrimary: 'Open PoE Calculator',
    ctaSecondary: 'Privacy Policy',
    featuresTitle: 'Built for network engineers & IT teams',
    features: {
      switchesTitle: '6 popular switch presets',
      switchesDesc:
        'Start quickly with Cisco, Ubiquiti UniFi, MikroTik, and HPE Aruba PoE switches—or switch to manual wattage, port limits, and N+1 redundant PSU mode.',
      typicalTitle: 'IEEE reserved vs. typical draw',
      typicalDesc:
        'View guaranteed IEEE 802.3af/at/bt ceilings side-by-side with realistic day-to-day power consumption and optional 0–30% boot / Night IR spike margins.',
      deratingTitle: 'Cat5e–Cat8 cable derating',
      deratingDesc:
        'Factor in 0–100m copper run losses for Cat5e, Cat6, Cat6A, Cat7, and Cat8 so your headroom estimate reflects real-world installs.',
      panelTitle: 'Visual switch front panel',
      panelDesc:
        'See every PoE port mapped port-by-port with color-coded device groups, free ports, and quick hover details.',
      upgradeTitle: 'UPS handoff & smart upgrade',
      upgradeDesc:
        'Estimate AC wall draw (~85% PSU eff.), jump straight to UPS Runtime Calculator, and get automatic switch upgrade suggestions when overloaded.',
      exportTitle: 'Share & export anywhere',
      exportDesc:
        'Share validated scenarios via URL query parameters and download sanitized PDF, Excel (xlsx), CSV, or TXT reports directly in the browser.'
    }
  },
  calc: {
    title: 'PoE Budget Calculator',
    subtitle: 'Choose a switch model or enter manual limits, add your PoE device groups, and review real-time budget & port alerts.',
    switchSectionTitle: 'Switch Power Budget',
    switchSelectLabel: 'Switch Model',
    customSwitchOption: 'Custom / Manual Budget (W)',
    budgetLabel: 'Total PoE Budget (W)',
    portsLabel: 'Available PoE Ports',
    cableToggle: 'Apply cable length derating (optional)',
    cableTypeLabel: 'Cable Type',
    cableLengthLabel: 'Average Run Length (m)',
    cableHint: 'Adds realistic copper resistance overhead on long runs (0–100m).',
    devicesTitle: 'Connected PoE Devices',
    addDeviceBtn: 'Add Device Group',
    clearAllBtn: 'Reset Sample',
    deviceNameLabel: 'Device Name',
    deviceNamePlaceholder: 'e.g. Wi-Fi 6 AP',
    deviceClassLabel: 'PoE Class / Standard',
    deviceQtyLabel: 'Qty',
    deviceCustomWattsLabel: 'Watts / Device',
    removeDeviceLabel: 'Remove row',
    copyLinkBtn: 'Copy Share Link',
    copiedLink: 'Link copied!',
    resultTitle: 'Budget Summary',
    usedLabel: 'Power Used',
    remainingLabel: 'Remaining Headroom',
    portsUsedLabel: 'Ports Used',
    cableOverheadLabel: 'Cable Overhead',
    overBudgetWarning:
      'Over budget! Total device draw exceeds the switch PoE capacity by {excess} W. Remove devices or choose a larger switch.',
    overPortsWarning:
      'Port limit exceeded! You added {used} devices for a switch with only {ports} PoE ports.',
    statusHealthy: 'Healthy headroom',
    statusCaution: 'Moderate — monitor headroom',
    statusCritical: 'Near limit — minimal headroom',
    statusOverload: 'Over budget!',
    chartTitle: 'Power Allocation Chart',
    chartSubtitle: 'Wattage per device group compared against remaining switch budget.',
    chartRemaining: 'Remaining',
    exportTitle: 'Export Report',
    tableTitle: 'Device Power Breakdown',
    colDevice: 'Device Group',
    colClass: 'Standard / Class',
    colQty: 'Qty',
    colPerDev: 'W / Device',
    colTotal: 'Total (W)',
    reservedVsTypicalLabel: 'IEEE Reserved vs. Typical Draw',
    typicalLabel: 'Typical real-world',
    reservedLabel: 'IEEE worst-case',
    acDrawLabel: 'Est. AC Wall Draw (~85% PSU eff.)',
    sendToUpsBtn: 'Send {watts} W to UPS Calculator',
    redundantPsuToggle: 'Redundant PSU setup (N+1)',
    redundantPsuWarning:
      'In N+1 redundant mode, do NOT sum both power supplies. Enter the capacity of a single PSU so failover stays safe.',
    spikeToggle: 'Include Cold-Boot / Night IR spike margin',
    spikeLabel: 'Spike Margin (%)',
    spikeHint: 'Models simultaneous device reboot or IR LED night-vision spikes (0–30%).',
    spikeOverheadLabel: 'Boot / IR Spike Margin',
    recommendedTitle: 'Recommended upgrade switch',
    recommendedDesc: '{name} provides {budget} W across {ports} PoE ports.',
    applyRecommendedBtn: 'Use this switch',
    panelTitle: 'Visual Switch Front Panel',
    panelSubtitle: '{used} of {total} PoE ports assigned — hover any port for details.',
    portFree: 'Free port',
    colTypical: 'Typical (W)',
    emptyDevices: 'Add at least one PoE device group to calculate budget utilization.'
  },
  contact: {
    title: 'Contact',
    subtitle: 'Questions, bug reports, or collaboration? Reach out through any of the channels below.',
    items: {
      email: { label: 'Email', value: "omidbolandy{'@'}gmail.com", desc: 'Direct email for support, feedback, and security reports.' },
      telegram: { label: 'Telegram', value: "{'@'}obkWorksBot", desc: 'Quick messages and tool updates via Telegram bot.' },
      linkedin: { label: 'LinkedIn', value: 'in/omid-bolandy', desc: 'Professional profile and networking.' },
      github: { label: 'GitHub', value: 'github.com/omidbolandy', desc: 'Open-source repositories, tools, and code.' },
      website: { label: 'Personal Website', value: 'www.obkworks.tr', desc: 'Portfolio, network labs, and other obkWorks projects.' }
    }
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: 2026-12-28',
    p1Title: '100% Client-Side Computation',
    p1Body:
      'All PoE budget calculations, charts, and PDF/Excel/CSV exports happen strictly inside your browser. No calculation inputs or device lists are sent to any server.',
    p2Title: 'Local Storage Usage',
    p2Body:
      'This site stores only your theme preference (dark/light), selected language (EN/FA), initial sample-data flag, and last calculator state in localStorage. You can clear browser storage at any time.',
    p4Title: 'Security & Contact',
    p4Body:
      "Security reports can be sent to omidbolandy{'@'}gmail.com (also published at /.well-known/security.txt)."
  },
  notFound: {
    title: 'Page not found',
    subtitle: 'The page you are looking for does not exist or may have been moved.',
    backHome: 'Back to Home',
    openCalc: 'Open Calculator'
  },
  ecosystem: {
    title: 'More from the obkWorks Ecosystem',
    subtitle: 'Free, open network & ops tools built by obk — all in one place.',
    items: {
      portfolio: { name: 'obk Portfolio', desc: 'Portfolio, articles, and network engineering labs.' },
      netops: { name: 'NetOps', desc: 'Centralized Network Infrastructure Management.' },
      topology: { name: 'obk Topology', desc: 'Interactive network topology diagram tool.' },
      sla: { name: 'SLA Tracker', desc: 'SLA contract-to-claim uptime tracking tool.' },
      invoice: { name: 'Invoice', desc: 'Fast client-side invoicing workflow.' },
      ups: { name: 'UPS Runtime Calculator', desc: 'Size backup power and battery runtime.' },
      vault: { name: 'Password Vault', desc: 'Store switch credentials locally.' }
    }
  },
  footer: {
    rights: 'All rights reserved.',
    builtWith: 'Built by'
  }
}
