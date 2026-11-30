"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { useI18n } from "@/components/providers";

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  uniform float uTime;

  void main() {
    vec3 pos = position;
    float wave = sin(pos.x * 2.2 + uTime * 1.1) * cos(pos.y * 2.2 + uTime * 0.9) * 0.035;
    pos += normal * wave;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;
  uniform float uTime;
  uniform float uDark;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);
    float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 4.5);

    vec3 lightDir1 = normalize(vec3(1.2, 1.5, 1.8));
    vec3 lightDir2 = normalize(vec3(-1.4, -0.8, 1.0));
    float diff1 = max(dot(normal, lightDir1), 0.0);
    float diff2 = max(dot(normal, lightDir2), 0.0);

    vec3 halfVec = normalize(lightDir1 + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);

    float iridescence = 0.5 + 0.5 * sin(vWorldPos.x * 1.8 + vWorldPos.y * 1.4 + uTime * 0.6);

    // Dark theme obsidian-glass palette vs Light theme brushed-chrome-glass palette
    vec3 darkBase = vec3(0.05, 0.07, 0.12);
    vec3 lightBase = vec3(0.14, 0.19, 0.30);
    vec3 baseColor = mix(lightBase, darkBase, uDark);

    vec3 coolSilver = vec3(0.76, 0.85, 0.98);
    vec3 electricBlue = vec3(0.32, 0.58, 0.98);
    vec3 cyanTint = vec3(0.42, 0.84, 0.96);

    vec3 rimColor = mix(electricBlue, cyanTint, iridescence);

    vec3 color = baseColor;
    color += electricBlue * diff1 * 0.28;
    color += coolSilver * diff2 * 0.16;
    color += rimColor * fresnel * 0.92;
    color += vec3(0.92, 0.96, 1.0) * spec * 0.85;
    color += coolSilver * rim * 0.65;

    float alpha = mix(0.78, 0.96, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const { t } = useI18n();
  const [fps, setFps] = useState(60);
  const [webglReady, setWebglReady] = useState(true);
  const darkUniformRef = useRef(1.0);

  useEffect(() => {
    darkUniformRef.current = resolvedTheme === "light" ? 0.0 : 1.0;
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 5.4);

    const group = new THREE.Group();
    scene.add(group);

    // Sculptural TorusKnot with custom Fresnel GLSL Shader
    const geometry = new THREE.TorusKnotGeometry(1.12, 0.34, 200, 36, 2, 3);
    const shaderMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uDark: { value: darkUniformRef.current },
      },
    });
    const knotMesh = new THREE.Mesh(geometry, shaderMaterial);
    group.add(knotMesh);

    // Crisp geometric wireframe overlay
    const wireGeometry = new THREE.TorusKnotGeometry(1.135, 0.348, 84, 16, 2, 3);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0xa5c8ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    group.add(wireMesh);

    // Subtle orbital particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 1.25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Pointer interaction (hover parallax + drag to orbit)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let targetHoverX = 0;
    let targetHoverY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetHoverY = nx * 0.35;
      targetHoverX = ny * 0.25;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragRotY += dx * 0.008;
        dragRotX += dy * 0.008;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = "grab";
    };

    container.style.cursor = "grab";
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop + FPS counter
    let rafId = 0;
    const clock = new THREE.Clock();
    let frameCount = 0;
    let lastFpsTime = performance.now();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      shaderMaterial.uniforms.uTime.value = elapsed;
      shaderMaterial.uniforms.uDark.value +=
        (darkUniformRef.current - shaderMaterial.uniforms.uDark.value) * 0.08;

      const baseRotY = elapsed * 0.24 + dragRotY + targetHoverY;
      const baseRotX = Math.sin(elapsed * 0.3) * 0.16 + dragRotX + targetHoverX;

      group.rotation.y += (baseRotY - group.rotation.y) * 0.06;
      group.rotation.x += (baseRotX - group.rotation.x) * 0.06;

      particles.rotation.y = -elapsed * 0.07;
      particles.rotation.x = elapsed * 0.03;

      renderer.render(scene, camera);

      frameCount++;
      const now = performance.now();
      if (now - lastFpsTime >= 800) {
        const currentFps = Math.min(120, Math.round((frameCount * 1000) / (now - lastFpsTime)));
        setFps(currentFps);
        frameCount = 0;
        lastFpsTime = now;
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      geometry.dispose();
      wireGeometry.dispose();
      particleGeometry.dispose();
      shaderMaterial.dispose();
      wireMaterial.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[300px] w-full sm:h-[360px] lg:h-[420px] select-none">
      {/* Soft radial ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-60 blur-3xl dark:opacity-75"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.26) 0%, rgba(125, 211, 252, 0.10) 42%, transparent 72%)",
        }}
      />

      {webglReady ? (
        <div ref={containerRef} className="relative h-full w-full" />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs text-[var(--fg-muted)]">
          WebGL 3D Sculpture
        </div>
      )}

      {/* Minimalist GLSL HUD Telemetry */}
      <div className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-2 sm:bottom-3 sm:right-3">
        <span className="hidden rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/75 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[var(--fg-subtle)] backdrop-blur-md sm:inline-flex">
          {t.hero.canvasHint}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[var(--fg-muted)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          GLSL · {fps} FPS
        </span>
      </div>
    </div>
  );
}
