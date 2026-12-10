import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { APPS, HERO_TEXTURES } from './data'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uAccent;
  uniform float uAspect;
  uniform float uHover;
  uniform float uReveal;
  varying vec2 vUv;
  varying float vDepth;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float d = roundedBox(p, vec2(0.5 * uAspect, 0.5) - 0.035, 0.06);
    float inside = 1.0 - smoothstep(-0.002, 0.002, d);
    float glow = exp(-max(d, 0.0) * 38.0) * (1.0 - inside);
    float rim = smoothstep(-0.018, 0.0, d) * inside;

    // flip on the back face so the screen never reads mirrored
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec3 tex = texture2D(uMap, uv).rgb;

    float depthFade = clamp(1.0 - (vDepth - 7.0) / 9.0, 0.18, 1.0);
    if (!gl_FrontFacing) depthFade *= 0.45;

    vec3 col = mix(tex * (0.55 + 0.45 * depthFade), uAccent, rim * (0.7 + uHover * 0.3));
    col += uAccent * uHover * 0.08 * inside;

    float alpha = inside * depthFade + glow * (0.35 + uHover * 0.65);
    vec3 outCol = mix(uAccent, col, inside);
    gl_FragColor = vec4(outCol, alpha * uReveal);
    #include <colorspace_fragment>
  }
`

const auroraFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uC4;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.05;
    float a = 0.5 + 0.5 * sin(uv.x * 3.0 + t * 3.0 + sin(uv.y * 4.0 + t * 2.0));
    float b = 0.5 + 0.5 * sin(uv.y * 3.5 - t * 2.5 + cos(uv.x * 2.0 - t));
    vec3 col = mix(mix(uC1, uC2, a), mix(uC3, uC4, b), uv.y);
    float mask = smoothstep(0.0, 0.6, uv.y) * smoothstep(1.0, 0.45, uv.y);
    mask *= smoothstep(0.0, 0.35, uv.x) * smoothstep(1.0, 0.65, uv.x);
    gl_FragColor = vec4(col, 0.16 * mask);
    #include <colorspace_fragment>
  }
`

interface Props {
  onSelect?: (appId: string) => void
}

export default function HeroScene({ onSelect }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x0b0d12, 10, 24)
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0.4, 13)

    const root = new THREE.Group()
    scene.add(root)
    const ring = new THREE.Group()
    root.add(ring)

    // ---------- screens on a helix ----------
    const loader = new THREE.TextureLoader()
    const accentOf = (id: string) => new THREE.Color(APPS.find((a) => a.id === id)?.hex ?? 0xffffff)
    const W = 3.1
    const H = W / 1.6
    const geo = new THREE.PlaneGeometry(W, H, 1, 1)
    const R = 5.6
    const panels: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
    const count = HERO_TEXTURES.length
    HERO_TEXTURES.forEach((t, i) => {
      const tex = loader.load(t.src)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
      const mat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uMap: { value: tex },
          uAccent: { value: accentOf(t.app) },
          uAspect: { value: W / H },
          uHover: { value: 0 },
          uReveal: { value: 0 },
        },
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      const mesh = new THREE.Mesh(geo, mat)
      const angle = (i / count) * Math.PI * 4
      const y = (i / (count - 1) - 0.5) * 6.4
      mesh.position.set(Math.sin(angle) * R, y, Math.cos(angle) * R)
      mesh.lookAt(mesh.position.x * 2, y, mesh.position.z * 2)
      mesh.userData = { app: t.app, baseY: y, phase: i * 0.7, delay: i * 0.06 }
      panels.push(mesh)
      ring.add(mesh)
    })

    // ---------- particles ----------
    const pCount = 1400
    const pPos = new Float32Array(pCount * 3)
    const pCol = new Float32Array(pCount * 3)
    const palette = APPS.map((a) => new THREE.Color(a.hex))
    for (let i = 0; i < pCount; i++) {
      const r = 3 + Math.random() * 11
      const th = Math.random() * Math.PI * 2
      pPos[i * 3] = Math.sin(th) * r
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 14
      pPos[i * 3 + 2] = Math.cos(th) * r
      const c = palette[i % palette.length].clone().lerp(new THREE.Color(0xffffff), Math.random() * 0.5)
      pCol.set([c.r, c.g, c.b], i * 3)
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))
    const dot = document.createElement('canvas')
    dot.width = dot.height = 64
    const ctx = dot.getContext('2d')!
    const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    grd.addColorStop(0, 'rgba(255,255,255,1)')
    grd.addColorStop(0.3, 'rgba(255,255,255,0.5)')
    grd.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grd
    ctx.fillRect(0, 0, 64, 64)
    const dotTex = new THREE.CanvasTexture(dot)
    const pMat = new THREE.PointsMaterial({
      size: 0.09,
      map: dotTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(pGeo, pMat)
    root.add(points)

    // ---------- soft aurora backdrop ----------
    const aurora = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 22),
      new THREE.ShaderMaterial({
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
        fragmentShader: auroraFrag,
        uniforms: {
          uTime: { value: 0 },
          uC1: { value: palette[0] },
          uC2: { value: palette[1] },
          uC3: { value: palette[2] },
          uC4: { value: palette[3] },
        },
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    )
    aurora.position.z = -9
    scene.add(aurora)

    // ---------- interaction ----------
    const pointer = new THREE.Vector2(0, 0)
    const target = new THREE.Vector2(0, 0)
    const raycaster = new THREE.Raycaster()
    let hovered: THREE.Mesh | null = null
    let pointerInside = false
    let scrollP = 0
    let dragVel = 0

    const resize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const wide = w / h > 1.15
      root.position.x = wide ? 3.1 : 0
      root.position.y = wide ? 0 : 2.6
      root.scale.setScalar(wide ? 1 : 0.62)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    const onMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect()
      pointerInside = e.clientY >= rect.top && e.clientY <= rect.bottom
      target.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
    }
    const onWheel = (e: WheelEvent) => {
      if (window.scrollY < window.innerHeight) dragVel += e.deltaY * 0.00004
    }
    const onScroll = () => {
      scrollP = Math.min(1.5, window.scrollY / window.innerHeight)
    }
    const onClick = () => {
      if (hovered) onSelectRef.current?.(hovered.userData.app as string)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    mount.addEventListener('click', onClick)

    // pause when off screen
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(mount)

    const clock = new THREE.Clock()
    let raf = 0
    let spin = 0
    const tmp = new THREE.Vector3()

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      pointer.lerp(target, 0.06)
      dragVel *= 0.94
      spin += (reduceMotion ? 0 : dt * 0.08) + dragVel
      ring.rotation.y = spin + scrollP * 1.4
      root.rotation.x = pointer.y * 0.12 + 0.08
      root.rotation.z = -pointer.x * 0.04
      camera.position.x = pointer.x * 0.8
      camera.position.y = 0.4 + pointer.y * 0.5 - scrollP * 2
      camera.position.z = 13 + scrollP * 5
      camera.lookAt(root.position.x * 0.35, -scrollP * 1.5, 0)

      points.rotation.y = t * 0.02 + scrollP * 0.6
      ;(aurora.material as THREE.ShaderMaterial).uniforms.uTime.value = t

      // hover
      raycaster.setFromCamera(pointer, camera)
      const hits = pointerInside ? raycaster.intersectObjects(panels, false) : []
      const first = hits.find((h) => {
        h.object.getWorldPosition(tmp)
        return tmp.z > -1
      })
      hovered = (first?.object as THREE.Mesh) ?? null
      mount.style.cursor = hovered ? 'pointer' : ''

      for (const m of panels) {
        const u = m.material.uniforms
        const want = m === hovered ? 1 : 0
        u.uHover.value += (want - u.uHover.value) * 0.12
        u.uReveal.value = Math.min(1, Math.max(0, (t - 0.9 - m.userData.delay) * 1.6))
        if (!reduceMotion) m.position.y = m.userData.baseY + Math.sin(t * 0.8 + m.userData.phase) * 0.12
        const s = 1 + u.uHover.value * 0.08
        m.scale.setScalar(s)
      }

      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      mount.removeEventListener('click', onClick)
      panels.forEach((m) => {
        m.material.uniforms.uMap.value.dispose()
        m.material.dispose()
      })
      geo.dispose()
      pGeo.dispose()
      pMat.dispose()
      dotTex.dispose()
      aurora.geometry.dispose()
      ;(aurora.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mountRef} className="hero-scene" aria-hidden="true" />
}
