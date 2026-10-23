import { Component, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createThreatNetwork, type ThreatNetworkData } from './threatNetworkData'
import './NeuralThreatNetwork.css'

export interface NeuralThreatNetworkProps {
  nodeCount?: number
  rotationSpeed?: number
  opacity?: number
  className?: string
}
function useMedia(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update(); media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}
class RendererBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
function Scene({ data, selected, select, reduced, lowPower, speed }: {
  data: ThreatNetworkData; selected: number | null; select: (value: number | null) => void
  reduced: boolean; lowPower: boolean; speed: number
}) {
  const group = useRef<THREE.Group>(null!)
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const halo = useRef<THREE.InstancedMesh>(null!)
  const pulses = useRef<THREE.Points>(null!)
  const { camera, gl, invalidate, viewport } = useThree()
  const pointer = useRef(new THREE.Vector2(10, 10))
  const parallax = useRef(new THREE.Vector2())
  const pinned = useRef(false)
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const elapsed = useRef(0)
  const active = useRef(selected)
  active.current = selected
  const buffers = useMemo(() => {
    const positions: number[] = [], colors: number[] = [], highlighted: number[] = []
    for (const [a, b] of data.edges) {
      positions.push(...data.nodes[a].position, ...data.nodes[b].position)
      colors.push(...new THREE.Color(data.nodes[a].color).toArray(), ...new THREE.Color(data.nodes[b].color).toArray())
      if (a === selected || b === selected) highlighted.push(...data.nodes[a].position, ...data.nodes[b].position)
    }
    return { positions: new Float32Array(positions), colors: new Float32Array(colors), highlighted: new Float32Array(highlighted) }
  }, [data, selected])
  const particlePositions = useMemo(() => new Float32Array(Math.min(data.edges.length, lowPower ? 8 : 28) * 3), [data, lowPower])
  useEffect(() => {
    data.nodes.forEach((node, i) => {
      dummy.position.set(...node.position)
      dummy.scale.setScalar(node.radius * (selected === i ? 1.8 : 1))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
      mesh.current.setColorAt(i, new THREE.Color(selected === i ? '#ffffff' : node.color))
      dummy.scale.multiplyScalar(3.5); dummy.updateMatrix()
      halo.current.setMatrixAt(i, dummy.matrix)
      halo.current.setColorAt(i, new THREE.Color(node.color))
    })
    for (const item of [mesh.current, halo.current]) {
      item.instanceMatrix.needsUpdate = true
      if (item.instanceColor) item.instanceColor.needsUpdate = true
      item.computeBoundingSphere()
    }
    invalidate()
  }, [data, selected, dummy, invalidate])
  useEffect(() => {
    const interactive = (target: EventTarget | null) => target instanceof Element && !!target.closest('a,button,input,select,textarea,[role="button"],.neural-network-controls')
    const locate = (event: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.current.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1)
      parallax.current.copy(pointer.current).clampScalar(-1, 1)
      if (interactive(event.target)) pointer.current.set(10, 10)
    }
    const pick = () => {
      group.current.updateWorldMatrix(true, true)
      raycaster.setFromCamera(pointer.current, camera)
      return raycaster.intersectObject(mesh.current)[0]?.instanceId ?? null
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || document.activeElement?.closest('.neural-network-controls')) return
      locate(event)
      if (!pinned.current) select(pick())
      invalidate()
    }
    const tap = (event: PointerEvent) => {
      if (interactive(event.target)) return
      locate(event)
      const hit = pick(); pinned.current = hit !== null; select(hit); invalidate()
    }
    const leave = () => { pointer.current.set(10, 10); if (!pinned.current) select(null) }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { pinned.current = false; select(null); invalidate() } }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', tap, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', tap)
      document.documentElement.removeEventListener('pointerleave', leave); window.removeEventListener('keydown', escape)
    }
  }, [camera, gl, invalidate, raycaster, select])
  useFrame((_, delta) => {
    if (!reduced && !document.hidden) {
      elapsed.current += Math.min(delta, .05)
      if (active.current === null) {
        group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, elapsed.current * speed + parallax.current.x * .13, 3, delta)
        group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, Math.sin(elapsed.current * .16) * .07 - parallax.current.y * .07, 3, delta)
      }
      for (let i = 0; i < particlePositions.length / 3; i++) {
        const [a, b] = data.edges[(i * 11) % data.edges.length]
        const t = (elapsed.current * .16 + i * .137) % 1
        for (let axis = 0; axis < 3; axis++) particlePositions[i * 3 + axis] = THREE.MathUtils.lerp(data.nodes[a].position[axis], data.nodes[b].position[axis], t)
      }
      if (pulses.current) pulses.current.geometry.attributes.position.needsUpdate = true
    }
  })
  const scale = Math.min(viewport.width / 15, viewport.height / 10)
  return <group ref={group} scale={scale}>
    <instancedMesh ref={mesh} args={[undefined, undefined, data.nodes.length]} frustumCulled={false}>
      <sphereGeometry args={[1, lowPower ? 6 : 10, lowPower ? 4 : 8]} />
      <meshBasicMaterial transparent opacity={.9} toneMapped={false} />
    </instancedMesh>
    <instancedMesh ref={halo} args={[undefined, undefined, data.nodes.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 8]} />
      <shaderMaterial transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false}
        vertexShader={`
          varying vec3 glowColor;
          varying vec3 viewNormal;
          varying vec3 viewDirection;
          void main() {
            vec4 viewPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            #ifdef USE_INSTANCING_COLOR
              glowColor = instanceColor;
            #else
              glowColor = vec3(1.0);
            #endif
            viewNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
            viewDirection = -viewPosition.xyz;
            gl_Position = projectionMatrix * viewPosition;
          }
        `}
        fragmentShader={`
          varying vec3 glowColor;
          varying vec3 viewNormal;
          varying vec3 viewDirection;
          void main() {
            float facing = max(dot(normalize(viewNormal), normalize(viewDirection)), 0.0);
            float glow = pow(facing, 3.0);
            gl_FragColor = vec4(glowColor, glow * 0.48);
          }
        `}
      />
    </instancedMesh>
    <lineSegments><bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[buffers.positions, 3]} />
      <bufferAttribute attach="attributes-color" args={[buffers.colors, 3]} />
    </bufferGeometry><lineBasicMaterial vertexColors transparent opacity={.23} depthWrite={false} blending={THREE.AdditiveBlending} /></lineSegments>
    <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[buffers.highlighted, 3]} /></bufferGeometry><lineBasicMaterial color="#b9f4ff" transparent opacity={.9} depthWrite={false} /></lineSegments>
    {!reduced && <points ref={pulses} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[particlePositions, 3]} /></bufferGeometry><pointsMaterial color="#bdefff" size={.045} transparent opacity={.7} depthWrite={false} /></points>}
  </group>
}
function Fallback({ data, selected, select }: { data: ThreatNetworkData; selected: number | null; select: (n: number | null) => void }) {
  return <svg className="neural-network-fallback" viewBox="-9 -6 18 12" aria-hidden="true">
    {data.edges.map(([a, b]) => <line key={`${a}-${b}`} x1={data.nodes[a].position[0]} y1={data.nodes[a].position[1]} x2={data.nodes[b].position[0]} y2={data.nodes[b].position[1]} stroke={a === selected || b === selected ? '#ffffff' : data.nodes[a].color} strokeWidth=".014" opacity={a === selected || b === selected ? .9 : .25} />)}
    {data.nodes.map((node, i) => <circle key={node.id} cx={node.position[0]} cy={node.position[1]} r={node.radius * (selected === i ? 1.8 : 1)} fill={selected === i ? '#ffffff' : node.color} onPointerEnter={() => select(i)} onPointerLeave={() => select(null)} onClick={() => select(i)} style={{ pointerEvents: 'auto', color: node.color }} />)}
  </svg>
}
export default function NeuralThreatNetwork({ nodeCount = 180, rotationSpeed = .035, opacity = .5, className = '' }: NeuralThreatNetworkProps) {
  const data = useMemo(() => createThreatNetwork(nodeCount), [nodeCount])
  const [selected, select] = useState<number | null>(null)
  const [lost, setLost] = useState(false)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const lowPower = useMedia('(max-width: 780px), (pointer: coarse)')
  const id = useId()
  const node = selected === null ? null : data.nodes[selected]
  const fallback = <Fallback data={data} selected={selected} select={select} />
  useEffect(() => { select(null) }, [nodeCount])
  return <div className={`neural-network ${className}`}>
    <div className="neural-network-visual" style={{ opacity: Math.max(0, Math.min(1, opacity)) }} aria-hidden="true">
      {lost ? fallback : <RendererBoundary fallback={fallback}>
        <Canvas camera={{ position: [0, 0, 18], fov: 48 }} dpr={[1, lowPower ? 1 : 1.5]} frameloop={reduced ? 'demand' : 'always'} gl={{ alpha: true, antialias: !lowPower, powerPreference: 'low-power' }} fallback={fallback}
          onCreated={({ gl, scene }) => { gl.setClearColor(0x000000, 0); scene.background = null }}>
          <ContextLoss onLost={setLost} />
          <Scene data={data} selected={selected} select={select} reduced={reduced} lowPower={lowPower} speed={rotationSpeed} />
        </Canvas>
      </RendererBoundary>}
    </div>
    {createPortal(<div className="neural-network-controls" onKeyDown={event => { if (event.key === 'Escape') { select(null); event.currentTarget.querySelector('select')?.blur() } }}>
      <label htmlFor={id}>Explore threat network</label>
      <select id={id} value={selected ?? ''} aria-describedby={`${id}-tooltip`} onFocus={() => { if (selected === null && data.nodes.length) select(0) }} onChange={event => select(event.target.value === '' ? null : Number(event.target.value))}>
        <option value="">Select a node</option>
        {data.nodes.map((item, i) => <option key={item.id} value={i}>{item.label} · {item.category}</option>)}
      </select>
      <span id={`${id}-tooltip`} role="tooltip" aria-live="polite">{node ? `${node.label} · ${node.category} · ${node.kind}` : 'Hover or tap a node; Escape clears selection.'}</span>
    </div>, document.body)}
  </div>
}
function ContextLoss({ onLost }: { onLost: (lost: boolean) => void }) {
  const { gl } = useThree()
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onLost(true) }
    gl.domElement.addEventListener('webglcontextlost', lost)
    return () => gl.domElement.removeEventListener('webglcontextlost', lost)
  }, [gl, onLost])
  return null
}
