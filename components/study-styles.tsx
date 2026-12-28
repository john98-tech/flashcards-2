'use client'

/**
 * StudyHub assets taken from the «موقع الطلاب» Space (mwq-ltlb.html):
 * the same Google Fonts stylesheet, the same Three.js r128 CDN build,
 * the same custom-cursor script and the same DNA hero script.
 * JSX/React adaptation only: refs instead of getElementById, cleanup on
 * unmount, and the `has-cursor` class goes on the .studyhub wrapper
 * instead of <body> so other pages keep their own cursor.
 */
import { useEffect, useRef } from 'react'
import Script from 'next/script'

export function StudyHubHead() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap"
        rel="stylesheet"
      />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" strategy="afterInteractive" />
    </>
  )
}

/* ============================ CUSTOM CURSOR ============================ */
/* Verbatim from the Space, with refs + cleanup. */
export function StudyCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return
    const wrap = dot.closest('.studyhub')
    wrap?.classList.add('has-cursor')
    let mx = innerWidth / 2
    let my = innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0
    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top = my + 'px'
    }
    const loop = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      ring.style.left = rx + 'px'
      ring.style.top = ry + 'px'
      raf = requestAnimationFrame(loop)
    }
    const onMouseOver = (e: MouseEvent) => {
      ring.classList.toggle(
        'grow',
        !!(e.target as Element | null)?.closest?.('a,button,input,textarea,select,label,.flip-inner'),
      )
    }
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    raf = requestAnimationFrame(loop)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      cancelAnimationFrame(raf)
      wrap?.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div id="cursor-dot" aria-hidden="true" ref={dotRef} />
      <div id="cursor-ring" aria-hidden="true" ref={ringRef} />
    </>
  )
}

/* ============================ 3D HERO (DNA) ============================ */
/* initHero3D() from the Space, verbatim numbers/materials/motion;
 * adapted only for the canvas ref, waiting for the CDN script, and cleanup. */
export function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined
    let tries = 0

    const start = () => {
      if (cancelled) return
      const canvas = canvasRef.current
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const THREE = (window as any).THREE
      if (!canvas) return
      if (typeof THREE === 'undefined') {
        if (tries++ < 100) setTimeout(start, 100)
        return
      }
      const stage = canvas.parentElement
      if (!stage) return
      let renderer
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      } catch {
        return
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      camera.position.set(0, 0, 11.5)
      scene.add(new THREE.AmbientLight(0xffffff, 0.55))
      const key = new THREE.DirectionalLight(0xffffff, 0.95)
      key.position.set(4, 6, 6)
      scene.add(key)
      const fill = new THREE.PointLight(0xe3b34e, 0.9, 30)
      fill.position.set(-6, -3, 5)
      scene.add(fill)
      const rim = new THREE.PointLight(0x2fa3a0, 1.1, 30)
      rim.position.set(6, -4, -4)
      scene.add(rim)

      const group = new THREE.Group()
      scene.add(group)
      const matA = new THREE.MeshStandardMaterial({ color: 0x2fa3a0, roughness: 0.32, metalness: 0.15 })
      const matB = new THREE.MeshStandardMaterial({ color: 0xe3b34e, roughness: 0.35, metalness: 0.15 })
      const matRung = new THREE.MeshStandardMaterial({
        color: 0xdcebe7,
        roughness: 0.5,
        metalness: 0.05,
        transparent: true,
        opacity: 0.75,
      })
      const sphereGeo = new THREE.SphereGeometry(0.3, 26, 26)
      const pairs = 26
      const height = 8.6
      for (let i = 0; i < pairs; i++) {
        const t = i / (pairs - 1)
        const angle = t * Math.PI * 4.4
        const y = (t - 0.5) * height
        const x1 = Math.cos(angle) * 1.55
        const z1 = Math.sin(angle) * 1.55
        const x2 = Math.cos(angle + Math.PI) * 1.55
        const z2 = Math.sin(angle + Math.PI) * 1.55
        const s1 = new THREE.Mesh(sphereGeo, matA)
        s1.position.set(x1, y, z1)
        group.add(s1)
        const s2 = new THREE.Mesh(sphereGeo, matB)
        s2.position.set(x2, y, z2)
        group.add(s2)
        if (i % 1 === 0) {
          const len = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(z2 - z1, 2))
          const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 10), matRung)
          rung.position.set((x1 + x2) / 2, y, (z1 + z2) / 2)
          rung.rotation.z = Math.PI / 2
          rung.rotation.y = -angle
          group.add(rung)
        }
      }
      /* orbiting accent molecules */
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const orbiters: any[] = []
      const orbColors = [0x8ad8c8, 0xe3b34e, 0xb9c8e8, 0xf0c8a0]
      for (let j = 0; j < 14; j++) {
        const r = 0.09 + Math.random() * 0.13
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(r, 18, 18),
          new THREE.MeshStandardMaterial({ color: orbColors[j % orbColors.length], roughness: 0.3, metalness: 0.2 }),
        )
        orbiters.push({
          mesh: orb,
          radius: 2.7 + Math.random() * 1.3,
          speed: 0.25 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          yBase: (Math.random() - 0.5) * 7,
          bob: 0.4 + Math.random() * 0.8,
        })
        group.add(orb)
      }
      group.rotation.z = 0.32

      let targetX = 0.12
      let targetY = 0
      let curX = 0.12
      let curY = 0
      let auto = 0
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const onMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2
        const ny = (e.clientY / window.innerHeight - 0.5) * 2
        targetY = nx * 0.85
        targetX = 0.12 + ny * 0.45
      }
      window.addEventListener('mousemove', onMove)
      const resize = () => {
        const w = stage.clientWidth || 400
        const h = stage.clientHeight || 340
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      resize()
      window.addEventListener('resize', resize)
      const startTime = performance.now()
      let raf = 0
      const tick = (now: number) => {
        if (!document.body.contains(canvas)) {
          window.removeEventListener('mousemove', onMove)
          window.removeEventListener('resize', resize)
          renderer.dispose()
          return
        }
        const t = (now - startTime) / 1000
        if (!reduced) auto += 0.0035
        curX += (targetX - curX) * 0.055
        curY += (targetY - curY) * 0.055
        group.rotation.y = auto + curY
        group.rotation.x = curX
        group.position.y = reduced ? 0 : Math.sin(t * 0.8) * 0.16
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        orbiters.forEach((o: any) => {
          const a = o.phase + t * o.speed
          o.mesh.position.set(
            Math.cos(a) * o.radius,
            o.yBase + (reduced ? 0 : Math.sin(t * o.bob + o.phase) * 0.35),
            Math.sin(a) * o.radius,
          )
        })
        renderer.render(scene, camera)
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      cleanup = () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('resize', resize)
        renderer.dispose()
      }
    }

    start()
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <canvas
      id="hero3d"
      ref={canvasRef}
      aria-label="Interactive 3D DNA model. Move your mouse to rotate it."
    />
  )
}

/** Award XP / progress from practice components; the shell listens. */
export function awardStudy(detail: { xp?: number; done?: number; due?: number }) {
  try {
    window.dispatchEvent(new CustomEvent('kart-study-award', { detail }))
  } catch {
    /* no-op */
  }
}
