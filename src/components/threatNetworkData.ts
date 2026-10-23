export const THREAT_COLORS = ['#ff596f', '#ff9a52', '#b58aff', '#49d9ff', '#628eff']

// These are category hubs and related security concepts, not 180 malware classes.
// Categories overlap in practice; edges mean association, not exclusive taxonomy.
const catalog = [
  ['Malware', 'Malicious code|Payload|Persistence|Defense evasion|Command and control|Execution|Initial access|Indicator of compromise'],
  ['Trojan', 'Deceptive installer|Banking trojan|Remote access trojan|Trojanized application|Social engineering|Disguised attachment|Fake update|Software impersonation'],
  ['Ransomware', 'File encryption|Ransom note|Double extortion|Data theft|Recovery inhibition|Offline backups|Encryption key|Ransomware containment'],
  ['Spyware', 'Surveillance|Screen capture|Browser monitoring|Clipboard monitoring|Location tracking|Microphone access|Camera access|Privacy intrusion'],
  ['Worm', 'Self replication|Network propagation|Removable media spread|Email propagation|Vulnerability exploitation|Lateral spread|Host discovery|Propagation containment'],
  ['Rootkit', 'Kernel rootkit|User mode rootkit|Bootkit|Firmware rootkit|System call hooking|Process hiding|File hiding|Integrity checking'],
  ['Botnet', 'Compromised host|Bot controller|Peer to peer control|Centralized control|DDoS activity|Spam distribution|Bot recruitment|Botnet takedown'],
  ['Keylogger', 'Keystroke capture|Input hooking|Keyboard buffer|Credential capture|Form capture|Hardware keylogger|Software keylogger|Captured input exfiltration'],
  ['Backdoor', 'Hidden access|Remote shell|Web shell|Unauthorized account|Covert channel|Authentication bypass|Remote command|Access persistence'],
  ['Adware', 'Unwanted advertising|Advertisement injection|Pop up delivery|Bundled software|Tracking identifier|Advertising redirect|Unwanted extension|Consent review'],
  ['Cryptojacker', 'Unauthorized mining|CPU mining|GPU mining|Mining pool|Mining wallet|Resource abuse|Cloud compute abuse|Mining process'],
  ['Wiper', 'Destructive overwrite|Disk destruction|File destruction|Boot record damage|Recovery disruption|Data loss|Destructive payload|Recovery planning'],
  ['Downloader', 'Payload retrieval|Remote payload URL|Staged delivery|Download command|Transfer indicator|Payload verification|Network retrieval|Secondary infection'],
  ['Dropper', 'Embedded payload|Payload extraction|Payload installation|Packed executable|Resource extraction|Temporary payload file|Installer abuse|Multi stage infection'],
  ['Fileless Malware', 'Memory resident code|PowerShell abuse|WMI abuse|Registry stored payload|Script interpreter abuse|Process injection|Living off the land|Memory forensics'],
  ['Browser Hijacker', 'Homepage modification|Search provider change|Browser policy abuse|Extension persistence|Navigation redirect|Shortcut modification|Proxy setting change|Browser configuration review'],
  ['Exploit Kit', 'Exploit delivery|Landing page|Browser fingerprinting|Vulnerability targeting|Exploit chain|Drive by compromise|Malvertising|Patch management'],
  ['Logic Bomb', 'Conditional trigger|Time based trigger|Event based trigger|Dormant code|Triggered deletion|Insider sabotage|Trigger condition|Code review'],
  ['Stealer', 'Password theft|Cookie theft|Session token theft|Wallet theft|Browser credential store|Sensitive file theft|Exfiltration archive|Stolen credential response'],
  ['Scareware', 'Fake security alert|Rogue antivirus|Fabricated infection|Payment pressure|Deceptive warning|Fake system scan|Support scam lure|Unwanted purchase prompt'],
]
export interface ThreatNode {
  id: string
  label: string
  category: string
  kind: 'category hub' | 'related concept'
  color: string
  position: [number, number, number]
  radius: number
}
export interface ThreatNetworkData { nodes: ThreatNode[]; edges: [number, number][] }
export function createThreatNetwork(nodeCount = 180): ThreatNetworkData {
  const count = Math.max(0, Math.min(1000, Number.isFinite(nodeCount) ? Math.floor(nodeCount) : 180))
  let seed = 48193
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
  const nodes: ThreatNode[] = []
  const edges: [number, number][] = []
  const centers = catalog.map(() => [(random() - .5) * 11, (random() - .5) * 6, (random() - .5) * 5] as [number, number, number])
  for (let i = 0; i < count; i++) {
    const hub = i < 20
    const categoryIndex = hub ? i : (i - 20) % 20
    const ordinal = Math.floor((i - 20) / 20)
    const [category, concepts] = catalog[categoryIndex]
    const center = centers[categoryIndex]
    // Branch from earlier members, yielding irregular dendrites rather than rings.
    const parent = hub ? 0 : ordinal === 0 ? categoryIndex : i - 20
    const origin = hub ? center : nodes[parent].position
    const position: [number, number, number] = hub ? center : origin.map((value, axis) => value + (random() - .5) * (axis === 1 ? 1.35 : 1.8) + (center[axis] - value) * .2) as [number, number, number]
    const concept = concepts.split('|')[ordinal % 8]
    nodes.push({ id: `threat-${i.toString().padStart(3, '0')}`, label: hub ? category : ordinal < 8 ? concept : `${concept} — example ${Math.floor(ordinal / 8) + 1}`, category, kind: hub ? 'category hub' : 'related concept', color: THREAT_COLORS[categoryIndex % 5], position, radius: hub ? .105 + random() * .055 : .033 + random() * .035 })
    if (i > 0) {
      if (hub) {
        let nearest = 0
        let distance = Infinity
        for (let j = 0; j < i; j++) {
          const d = nodes[j].position.reduce((sum, v, axis) => sum + (v - position[axis]) ** 2, 0)
          if (d < distance) { distance = d; nearest = j }
        }
        edges.push([nearest, i])
      } else {
        edges.push([parent, i])
        if (parent !== categoryIndex) edges.push([categoryIndex, i])
      }
    }
  }
  return { nodes, edges }
}
