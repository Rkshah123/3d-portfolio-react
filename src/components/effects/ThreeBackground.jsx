import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function ThreeBackground() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) {
      return undefined
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 42

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    const starCount = 900
    const positionArray = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount * 3; i += 1) {
      positionArray[i] = (Math.random() - 0.5) * 140
    }

    const particlesGeometry = new THREE.BufferGeometry()
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positionArray, 3))

    const particlesMaterial = new THREE.PointsMaterial({
      color: '#b7d9ff',
      size: 0.17,
      transparent: true,
      opacity: 0.6,
    })

    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    const orbGeometry = new THREE.SphereGeometry(2.2, 32, 32)
    const orbMaterial = new THREE.MeshBasicMaterial({ color: '#7fffd4', wireframe: true, transparent: true, opacity: 0.18 })
    const orb = new THREE.Mesh(orbGeometry, orbMaterial)
    orb.position.set(0, 0, -22)
    scene.add(orb)

    const lightA = new THREE.PointLight('#60a5fa', 2.2, 150)
    lightA.position.set(-12, 7, 16)
    scene.add(lightA)

    const lightB = new THREE.PointLight('#7fffd4', 2.4, 140)
    lightB.position.set(14, -8, 14)
    scene.add(lightB)

    const ambient = new THREE.AmbientLight('#5f6b7a', 0.3)
    scene.add(ambient)

    let frame
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()
      particles.rotation.y = elapsed * 0.025
      particles.rotation.x = Math.sin(elapsed * 0.1) * 0.06
      orb.rotation.y = elapsed * 0.16
      orb.rotation.x = elapsed * 0.08
      lightA.position.x = Math.sin(elapsed * 0.8) * 15
      lightB.position.y = Math.cos(elapsed * 0.6) * 11

      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (frame) {
        window.cancelAnimationFrame(frame)
      }
      particlesGeometry.dispose()
      particlesMaterial.dispose()
      orbGeometry.dispose()
      orbMaterial.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 -z-40" aria-hidden="true" />
}

export default ThreeBackground
