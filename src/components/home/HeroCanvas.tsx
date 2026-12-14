import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function detectSoftwareWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl');
    if (!gl || !('getExtension' in gl)) return false;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return false;
    const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|Software|Microsoft Basic Render Driver/i.test(renderer);
  } catch {
    return false;
  }
}

function createGlowSpriteTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(250, 249, 246, 1)');
  grad.addColorStop(0.28, 'rgba(181, 154, 104, 0.72)');
  grad.addColorStop(0.65, 'rgba(181, 154, 104, 0.16)');
  grad.addColorStop(1, 'rgba(181, 154, 104, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function afterDraw(cb: () => void): number {
  return requestAnimationFrame(() => setTimeout(cb, 0));
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.display = 'block';
    canvasEl.setAttribute('aria-hidden', 'true');
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    const architecturalGroup = new THREE.Group();
    scene.add(architecturalGroup);

    // Primary champagne-gold architectural orbital arc
    const outerRingGeo = new THREE.TorusGeometry(2.65, 0.008, 12, 140);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xb59a68,
      transparent: true,
      opacity: 0.24,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.set(1.65, 0.2, -1.2);
    outerRing.rotation.set(1.18, 0.32, 0.4);
    architecturalGroup.add(outerRing);

    // Secondary delicate inner ellipse ring
    const innerRingGeo = new THREE.TorusGeometry(1.9, 0.006, 10, 110);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xe8e2d9,
      transparent: true,
      opacity: 0.14,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.set(1.65, 0.2, -1.2);
    innerRing.rotation.set(-0.95, 0.55, 0.1);
    architecturalGroup.add(innerRing);

    // Subtle champagne light motes
    const particleCount = isSoftwareGl ? 90 : 210;
    const positions = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    const baseY = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.35) * 11.5;
      const y = (Math.random() - 0.5) * 6.2;
      const z = (Math.random() - 0.5) * 4.5 - 0.8;
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;
      baseY[i] = y;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const spriteTexture = createGlowSpriteTexture();
    const particlesMat = new THREE.PointsMaterial({
      color: 0xb59a68,
      size: 0.11,
      map: spriteTexture,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer parallax state (pre-allocated scalars, zero per-frame allocations)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const onResize = () => {
      if (!container || !renderer) return;
      const nextW = Math.max(container.clientWidth, 1);
      const nextH = Math.max(container.clientHeight, 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    };

    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let disposed = false;

    const renderFrame = (elapsed: number) => {
      if (!renderer || disposed) return;
      currentMouseX += (targetMouseX - currentMouseX) * 0.04;
      currentMouseY += (targetMouseY - currentMouseY) * 0.04;

      architecturalGroup.rotation.y = elapsed * 0.055 + currentMouseX * 0.16;
      architecturalGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.05 - currentMouseY * 0.09;

      outerRing.rotation.z = 0.4 + elapsed * 0.04;
      innerRing.rotation.z = 0.1 - elapsed * 0.032;

      const posAttr = particlesGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        arr[i3 + 1] = baseY[i] + Math.sin(elapsed * 0.45 + phases[i]) * 0.16;
      }
      posAttr.needsUpdate = true;

      particles.rotation.y = elapsed * 0.018 + currentMouseX * 0.06;
      particles.rotation.x = -currentMouseY * 0.04;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(0.6);
    } else {
      const tick = () => {
        if (disposed) return;
        const elapsed = clock.getElapsedTime();
        renderFrame(elapsed);
        rafId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
      };
      rafId = isSoftwareGl ? afterDraw(tick) : requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);

      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      spriteTexture?.dispose();
      renderer?.dispose();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] opacity-85"
    />
  );
}
