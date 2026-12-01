"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeHeroCanvasProps {
  variant?: "hero" | "ambient" | "dark";
  className?: string;
}

/**
 * Refined ambient 3D champagne mist & delicate botanical particle field for inner pages.
 * Deliberately excludes chunky geometric torus knots for clean Cartier Into-The-Wild elegance.
 */
export function ThreeHeroCanvas({
  variant = "ambient",
  className = "absolute inset-0 w-full h-full z-0",
}: ThreeHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 9);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf6e6c2, 1.6);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const group = new THREE.Group();
    scene.add(group);

    // Flowing Atmospheric Particle Veil (Champagne Gold & Mist Ivory)
    const count = variant === "hero" ? 110 : 75;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMat = new THREE.PointsMaterial({
      color: 0xc8a464,
      size: 0.068,
      transparent: true,
      opacity: 0.58,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // Subtle Secondary Crimson Accent Dust
    const accentCount = 24;
    const accentPos = new Float32Array(accentCount * 3);
    for (let i = 0; i < accentCount; i++) {
      accentPos[i * 3] = (Math.random() - 0.5) * 14;
      accentPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      accentPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const accentGeo = new THREE.BufferGeometry();
    accentGeo.setAttribute("position", new THREE.BufferAttribute(accentPos, 3));
    const accentMat = new THREE.PointsMaterial({
      color: 0xc10016,
      size: 0.055,
      transparent: true,
      opacity: 0.45,
    });
    const accentPoints = new THREE.Points(accentGeo, accentMat);
    group.add(accentPoints);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      if (!reduceMotion) {
        particles.rotation.y = elapsed * 0.025;
        particles.rotation.x = Math.sin(elapsed * 0.14) * 0.04;
        accentPoints.rotation.y = -elapsed * 0.02;
        group.rotation.y += (pointer.x * 0.18 - group.rotation.y) * 0.035;
        group.rotation.x += (-pointer.y * 0.12 - group.rotation.x) * 0.035;
      }
      renderer?.render(scene, camera);
      if (!reduceMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full z-0 pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
