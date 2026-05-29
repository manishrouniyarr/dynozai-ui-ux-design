// ============================================================
//  threejs-hero.js — Animated 3D orb for the hero section
//  Self-contained: loads Three.js from CDN, then runs.
//  No canvas needed in HTML — this creates its own.
// ============================================================

(function () {

  // Load Three.js from CDN
  const script = document.createElement('script')
  script.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
  script.onload = initThree
  script.onerror = function () {
    console.warn('Three.js failed to load — hero runs without 3D orb.')
  }
  document.head.appendChild(script)

  function initThree() {
    const container = document.getElementById('hero')
    if (!container) return

    const w = container.clientWidth
    const h = container.clientHeight

    // ── Scene ──
    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // Position the canvas behind hero text
    const canvas = renderer.domElement
    canvas.style.position   = 'absolute'
    canvas.style.top        = '0'
    canvas.style.left       = '0'
    canvas.style.width      = '100%'
    canvas.style.height     = '100%'
    canvas.style.zIndex     = '1'
    canvas.style.pointerEvents = 'none'
    container.appendChild(canvas)

    // ── Outer wireframe sphere ──
    const outerGeo = new THREE.IcosahedronGeometry(2, 4)
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x6d5cff, wireframe: true, transparent: true, opacity: 0.18
    })
    const outerMesh = new THREE.Mesh(outerGeo, outerMat)
    scene.add(outerMesh)

    // ── Inner wireframe sphere (counter-rotates) ──
    const innerGeo = new THREE.IcosahedronGeometry(1.3, 2)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x00bfff, wireframe: true, transparent: true, opacity: 0.12
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    scene.add(innerMesh)

    // ── Floating particles ──
    const count     = 350
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 9
    }
    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particlesMat = new THREE.PointsMaterial({
      color: 0x7c6fff, size: 0.025, transparent: true, opacity: 0.55
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    // ── Mouse parallax ──
    let targetX = 0, targetY = 0
    document.addEventListener('mousemove', e => {
      targetX =  (e.clientX / window.innerWidth  - 0.5) * 1.2
      targetY = -(e.clientY / window.innerHeight - 0.5) * 0.8
    })

    // ── Animation loop ──
    function animate() {
      requestAnimationFrame(animate)

      // Base rotation
      outerMesh.rotation.x += 0.0025
      outerMesh.rotation.y += 0.004
      innerMesh.rotation.x -= 0.003
      innerMesh.rotation.y -= 0.0035
      particles.rotation.y  += 0.0008

      // Smooth mouse follow
      outerMesh.rotation.y += (targetX - outerMesh.rotation.y) * 0.015
      outerMesh.rotation.x += (targetY - outerMesh.rotation.x) * 0.015

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize handler ──
    window.addEventListener('resize', () => {
      const w2 = container.clientWidth
      const h2 = container.clientHeight
      camera.aspect = w2 / h2
      camera.updateProjectionMatrix()
      renderer.setSize(w2, h2)
    })
  }

})()