import { useEffect, useRef, useState } from 'react'
import {
    AdditiveBlending,
    BufferAttribute,
    BufferGeometry,
    Clock,
    FogExp2,
    Group,
    PerspectiveCamera,
    Points,
    Scene,
    ShaderMaterial,
    WebGLRenderer,
} from 'three'

const VERTEX_SHADER = /* glsl */ `
attribute vec3 aTarget;
attribute vec3 aColor;
uniform float uMorph;
uniform float uViewportScale;
varying vec3 vColor;

void main() {
    vColor = aColor;
    vec3 morphed = mix(position, aTarget, uMorph);
    vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);
    gl_PointSize = clamp(0.38 * (uViewportScale / max(-mvPosition.z, 1.0)), 3.0, 26.0);
    gl_Position = projectionMatrix * mvPosition;
}
`

const FRAGMENT_SHADER = /* glsl */ `
varying vec3 vColor;

void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.12, d) * 0.92;
    gl_FragColor = vec4(vColor, alpha);
}
`

function buildChapterShapes(particleCount) {
    const generators = [
        // 0: Geodesic Sphere
        (i, count) => {
            const phi = Math.acos(-1 + (2 * i) / count)
            const theta = Math.sqrt(count * Math.PI) * phi
            const r = 7 + Math.sin(i * 0.1) * 0.75
            return [
                r * Math.cos(theta) * Math.sin(phi),
                r * Math.sin(theta) * Math.sin(phi),
                r * Math.cos(phi),
            ]
        },
        // 1: Server Cluster Cube
        (i, count) => {
            const side = Math.ceil(Math.cbrt(count))
            const step = 1.45
            const ix = i % side
            const iy = Math.floor(i / side) % side
            const iz = Math.floor(i / (side * side))
            return [
                (ix - (side - 1) / 2) * step,
                (iy - (side - 1) / 2) * step,
                (iz - (side - 1) / 2) * step,
            ]
        },
        // 2: Operations Torus Knot
        (i, count) => {
            const u = (i / count) * Math.PI * 4
            const p = 2
            const q = 3
            const r = 4.6 + Math.cos(q * u) * 1.5
            return [
                r * Math.cos(p * u),
                r * Math.sin(p * u),
                -Math.sin(q * u) * 2.6,
            ]
        },
        // 3: Vector Helix Vortex
        (i, count) => {
            const ratio = i / count
            const t = ratio * 16 * Math.PI
            const radius = 2 + ratio * 6
            const y = (ratio - 0.5) * 13.5
            return [radius * Math.cos(t), y, radius * Math.sin(t)]
        },
        // 4: Expanding Horizon Constellation
        (i, count) => {
            const goldenAngle = 2.399963229728653
            const y = 1 - (i / (count - 1)) * 2
            const rad = Math.sqrt(Math.max(0, 1 - y * y))
            const theta = goldenAngle * i
            const r = 4.5 + (i % 7) * 0.75
            return [Math.cos(theta) * rad * r, y * r, Math.sin(theta) * rad * r]
        },
    ]

    return generators.map((gen) => {
        const arr = new Float32Array(particleCount * 3)
        for (let i = 0; i < particleCount; i++) {
            const [x, y, z] = gen(i, particleCount)
            arr[i * 3] = x
            arr[i * 3 + 1] = y
            arr[i * 3 + 2] = z
        }
        return arr
    })
}

function StoryCanvas({ chapterIndex = 0, autoSpin = true }) {
    const mountRef = useRef(null)
    const [webglFailed, setWebglFailed] = useState(false)

    useEffect(() => {
        const container = mountRef.current
        if (!container) return undefined

        const width = container.clientWidth || window.innerWidth
        const height = container.clientHeight || window.innerHeight

        let renderer
        try {
            renderer = new WebGLRenderer({
                antialias: false,
                alpha: true,
                powerPreference: 'high-performance',
            })
        } catch {
            setWebglFailed(true)
            return undefined
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
        renderer.setPixelRatio(dpr)
        renderer.setSize(width, height)
        container.appendChild(renderer.domElement)

        const scene = new Scene()
        scene.fog = new FogExp2(0x172122, 0.03)

        const camera = new PerspectiveCamera(52, width / height, 0.1, 100)
        camera.position.z = 18

        const particleCount = 1400
        const shapes = buildChapterShapes(particleCount)
        const initialIdx = Math.min(chapterIndex, shapes.length - 1)

        const fromPositions = new Float32Array(shapes[initialIdx])
        const targetPositions = new Float32Array(shapes[initialIdx])
        const colors = new Float32Array(particleCount * 3)

        for (let i = 0; i < particleCount; i++) {
            const ratio = i / particleCount
            colors[i * 3] = 0.88 + ratio * 0.07
            colors[i * 3 + 1] = 0.67 + ratio * 0.24
            colors[i * 3 + 2] = 0.18 + ratio * 0.68
        }

        const geometry = new BufferGeometry()
        const posAttr = new BufferAttribute(fromPositions, 3)
        const targetAttr = new BufferAttribute(targetPositions, 3)
        geometry.setAttribute('position', posAttr)
        geometry.setAttribute('aTarget', targetAttr)
        geometry.setAttribute('aColor', new BufferAttribute(colors, 3))

        const calcViewportScale = (h, ratio) => (h * ratio) / (2 * Math.tan((52 * Math.PI) / 360))

        const material = new ShaderMaterial({
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            uniforms: {
                uMorph: { value: 1 },
                uViewportScale: { value: calcViewportScale(height, dpr) },
            },
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
        })

        const group = new Group()
        const pointCloud = new Points(geometry, material)
        group.add(pointCloud)
        scene.add(group)

        // State for GPU morph + drag inertia + hover parallax
        let spinEnabled = autoSpin
        let morphProgress = 1
        let isDragging = false
        let prevX = 0
        let prevY = 0
        let velX = 0
        let velY = 0
        let hoverTargetX = 0
        let hoverTargetY = 0

        let animId = null
        let running = false
        const clock = new Clock()

        const startLoop = () => {
            if (!running) {
                running = true
                clock.getDelta()
                animId = requestAnimationFrame(renderFrame)
            }
        }

        const renderFrame = () => {
            const dt = Math.min(clock.getDelta(), 0.05)

            // Smooth GPU morph progress (0 -> 1 over 0.5s)
            let morphActive = false
            if (morphProgress < 1) {
                morphProgress = Math.min(1, morphProgress + dt * 2.1)
                const eased = 1 - Math.pow(1 - morphProgress, 3)
                material.uniforms.uMorph.value = eased
                morphActive = morphProgress < 1
            }

            // Ambient rotation
            if (spinEnabled && !isDragging) {
                pointCloud.rotation.y += dt * 0.24
                pointCloud.rotation.x += dt * 0.07
            }

            // Inertia coast after drag
            let coasting = false
            if (!isDragging && (Math.abs(velX) > 0.0002 || Math.abs(velY) > 0.0002)) {
                pointCloud.rotation.y += velY * dt * 60
                pointCloud.rotation.x += velX * dt * 60
                const damping = Math.pow(0.92, dt * 60)
                velX *= damping
                velY *= damping
                coasting = true
            }

            // Subtle smooth group parallax toward hover
            const dxHover = hoverTargetX - group.rotation.x
            const dyHover = hoverTargetY - group.rotation.y
            const hoverMoving = Math.abs(dxHover) > 0.0008 || Math.abs(dyHover) > 0.0008
            if (hoverMoving) {
                const factor = 1 - Math.pow(0.08, dt)
                group.rotation.x += dxHover * factor
                group.rotation.y += dyHover * factor
            }

            renderer.render(scene, camera)

            if (spinEnabled || morphActive || coasting || isDragging || hoverMoving) {
                animId = requestAnimationFrame(renderFrame)
            } else {
                running = false
            }
        }

        const onPointerDown = (e) => {
            if (e.target instanceof Element && e.target.closest('button, a, input, select, textarea')) {
                return
            }
            isDragging = true
            prevX = e.clientX
            prevY = e.clientY
            velX = 0
            velY = 0
            startLoop()
        }

        const onPointerMove = (e) => {
            if (isDragging) {
                const dx = e.clientX - prevX
                const dy = e.clientY - prevY
                prevX = e.clientX
                prevY = e.clientY

                const rotY = dx * 0.0075
                const rotX = dy * 0.0075
                pointCloud.rotation.y += rotY
                pointCloud.rotation.x += rotX
                velY = rotY
                velX = rotX
                startLoop()
                return
            }

            const cw = container.clientWidth || window.innerWidth
            const ch = container.clientHeight || window.innerHeight
            hoverTargetY = ((e.clientX / cw) - 0.5) * 0.35
            hoverTargetX = ((e.clientY / ch) - 0.5) * 0.25
            startLoop()
        }

        const onPointerUp = () => {
            isDragging = false
        }

        const handleResize = () => {
            if (!container) return
            const w = container.clientWidth || window.innerWidth
            const h = container.clientHeight || window.innerHeight
            const newDpr = Math.min(window.devicePixelRatio || 1, 1.5)
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setPixelRatio(newDpr)
            renderer.setSize(w, h)
            material.uniforms.uViewportScale.value = calcViewportScale(h, newDpr)
            renderer.render(scene, camera)
        }

        window.addEventListener('pointerdown', onPointerDown)
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('pointerup', onPointerUp)
        window.addEventListener('resize', handleResize)

        container._updateChapter = (idx) => {
            const clamped = Math.min(Math.max(idx, 0), shapes.length - 1)
            const currentT = material.uniforms.uMorph.value
            const curFrom = posAttr.array
            const curTarget = targetAttr.array

            // Snapshot current interpolated positions as new morph origin
            for (let i = 0; i < curFrom.length; i++) {
                curFrom[i] = curFrom[i] + (curTarget[i] - curFrom[i]) * currentT
            }
            curTarget.set(shapes[clamped])
            posAttr.needsUpdate = true
            targetAttr.needsUpdate = true
            morphProgress = 0
            material.uniforms.uMorph.value = 0
            startLoop()
        }

        container._setAutoSpin = (nextSpin) => {
            spinEnabled = nextSpin
            if (spinEnabled) startLoop()
        }

        // Render initial frame (and start loop if spinning)
        renderer.render(scene, camera)
        if (spinEnabled) startLoop()

        return () => {
            cancelAnimationFrame(animId)
            running = false
            window.removeEventListener('pointerdown', onPointerDown)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('pointerup', onPointerUp)
            window.removeEventListener('resize', handleResize)
            if (renderer.domElement && container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement)
            }
            renderer.dispose()
            geometry.dispose()
            material.dispose()
        }
    }, [])

    useEffect(() => {
        mountRef.current?._updateChapter?.(chapterIndex)
    }, [chapterIndex])

    useEffect(() => {
        mountRef.current?._setAutoSpin?.(autoSpin)
    }, [autoSpin])

    return (
        <div
            ref={mountRef}
            className="absolute inset-0 pointer-events-auto cursor-grab active:cursor-grabbing z-0"
            style={
                webglFailed
                    ? {
                          background:
                              'radial-gradient(circle at 50% 45%, rgba(226, 171, 46, 0.22), rgba(23, 33, 34, 0.75) 50%, #172122 80%)',
                      }
                    : undefined
            }
            aria-hidden="true"
        />
    )
}

export default StoryCanvas
