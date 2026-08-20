export const profile = {
  name: 'Kise',
  role: 'Blue Team Cybersecurity Analyst',
  email: 'jefreegarcia123@gmail.com',
  availability: 'Open to junior roles & select projects',
  credential: 'Google Cybersecurity Professional Certificate',
  learningPlatform: 'Hack The Box',
} as const

export const learningQueue = [
  {
    id: 'IR-001',
    title: 'Phishing email triage',
    description:
      'Analyze headers, links, and indicators to determine intent and document a defensible verdict.',
    tags: ['Email analysis', 'IOC review', 'Reporting'],
    status: 'Planned',
    tone: 'cyan',
  },
  {
    id: 'NET-002',
    title: 'Suspicious traffic analysis',
    description:
      'Use packet evidence to reconstruct activity, identify anomalies, and recommend containment steps.',
    tags: ['Wireshark', 'PCAP', 'Network security'],
    status: 'In training',
    tone: 'violet',
  },
  {
    id: 'AUTH-003',
    title: 'Authentication anomaly',
    description:
      'Build a timeline from login events and distinguish routine failures from potentially hostile activity.',
    tags: ['Log analysis', 'Detection', 'Timeline'],
    status: 'Queued',
    tone: 'blue',
  },
] as const

export const capabilities = [
  {
    number: '01',
    title: 'Observe',
    copy: 'Developing fluency in network traffic, endpoint events, authentication logs, and alert context.',
    tools: ['Network fundamentals', 'Linux', 'SIEM concepts'],
  },
  {
    number: '02',
    title: 'Investigate',
    copy: 'Practicing evidence-led triage: establish scope, connect indicators, and build clear timelines.',
    tools: ['Wireshark', 'SQL', 'Threat analysis'],
  },
  {
    number: '03',
    title: 'Communicate',
    copy: 'Turning technical observations into concise findings, risk context, and practical next actions.',
    tools: ['Incident notes', 'Risk framing', 'Reporting'],
  },
] as const
