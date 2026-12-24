"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * A slowly undulating point plate behind the hero type: a dense circular
 * lattice seen at a shallow angle, so it reads as a drawn surface rather than
 * scattered particles. Brand colours on the hero's white, kept quiet enough
 * that the name stays the loudest thing on the page.
 *
 * Draws one frame and stops under prefers-reduced-motion, and does not run at
 * all without WebGL — the hero is complete without it.
 */
const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uDpr;
  uniform vec2 uPointer;
  attribute float aScale;
  attribute float aFade;
  varying float vWave;
  varying float vFade;

  void main() {
    vec3 p = position;
    float wave =
      sin(p.x * 0.52 + uTime * 0.30) *
      cos(p.y * 0.48 - uTime * 0.23);
    p.z += wave * 0.95;
    p.x += uPointer.x * 0.28;
    p.y += uPointer.y * 0.28;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Size in CSS pixels, scaled by DPR so the plate looks the same on retina.
    gl_PointSize = uSize * aScale * uDpr * (11.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
    vWave = wave * 0.5 + 0.5;
    vFade = aFade;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uNear;
  uniform vec3 uFar;
  varying float vWave;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float disc = smoothstep(0.5, 0.15, d);
    vec3 tint = mix(uFar, uNear, vWave);
    gl_FragColor = vec4(tint, disc * vFade * (0.14 + vWave * 0.5));
  }
`;

export default function HeroField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // THREE logs rather than throws when a context cannot be created, so probe
    // first: no WebGL means the hero stays plain type, with a quiet console.
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") ?? probe.getContext("webgl"))) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      if (!renderer.getContext()) return;
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const narrow = window.innerWidth < 640;
    const step = narrow ? 0.42 : 0.3;
    const radius = narrow ? 5.2 : 6.2;

    const positions: number[] = [];
    const scales: number[] = [];
    const fades: number[] = [];
    for (let x = -radius; x <= radius; x += step) {
      for (let y = -radius; y <= radius; y += step) {
        const r = Math.hypot(x, y) / radius;
        if (r > 1) continue;
        positions.push(x, y, 0);
        scales.push(1 - 0.35 * r);
        // Soft rim so the plate has an edge without a hard cut.
        fades.push(1 - smootherstep(0.45, 1, r));
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geometry.setAttribute("aScale", new THREE.Float32BufferAttribute(scales, 1));
    geometry.setAttribute("aFade", new THREE.Float32BufferAttribute(fades, 1));

    const uniforms = {
      uTime: { value: 0 },
      uSize: { value: narrow ? 3.0 : 3.4 },
      uDpr: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uNear: { value: new THREE.Color("#3f2a52") },
      uFar: { value: new THREE.Color("#b56075") },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const plate = new THREE.Points(geometry, material);
    plate.rotation.x = -1.02; // shallow angle: a surface, not a disc of dots
    plate.rotation.z = 0.18;
    scene.add(plate);

    renderer.setClearAlpha(0);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    function resize() {
      if (!host) return;
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio, 1.75);
      renderer.setPixelRatio(dpr);
      uniforms.uDpr.value = dpr;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();

    const target = { x: 0, y: 0 };
    function onPointer(e: PointerEvent) {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let frame = 0;
    const started = performance.now();
    const seconds = () => (performance.now() - started) / 1000;

    const draw = () => {
      uniforms.uTime.value = seconds();
      const p = uniforms.uPointer.value;
      p.x += (target.x - p.x) * 0.035;
      p.y += (target.y - p.y) * 0.035;
      plate.rotation.z = 0.18 + p.x * 0.05;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };

    if (reduced) {
      uniforms.uTime.value = 1.4;
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      frame = requestAnimationFrame(draw);
    }

    // Stop burning frames while the tab is in the background.
    function onVisibility() {
      if (reduced) return;
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />;
}

/** Ken Perlin's smootherstep, for a rim that fades without a visible seam. */
function smootherstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}
