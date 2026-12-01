"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";

export interface CorridorMilestone {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  palette: { bg: string; accent: string; gem: string };
}

const DEFAULT_MILESTONES: CorridorMilestone[] = [
  {
    id: "hosting",
    kicker: "I · Into The Cloud",
    title: "Instant Website Hosting",
    subtitle:
      "Glide along the Samad Expo cloud engine — deploy static builds with isolated preview sandboxing.",
    ctaLabel: "Explore Hosting",
    ctaHref: "/dashboard",
    palette: { bg: "#1B1618", accent: "#C8A464", gem: "#C10016" },
  },
  {
    id: "utilities",
    kicker: "II · Digital Atelier",
    title: "Precision Web Utilities",
    subtitle:
      "Browser-native chronographs, converters, and instant tools sculpted for effortless execution.",
    ctaLabel: "Discover Utilities",
    ctaHref: "/websites",
    palette: { bg: "#0D241E", accent: "#E5C78E", gem: "#15936F" },
  },
  {
    id: "fables-deploy",
    kicker: "III · Edge Deployment",
    title: "Zero-Friction Releases",
    subtitle:
      "Submit clean HTML pages or ZIP archives and publish high-speed public links instantaneously.",
    ctaLabel: "Launch Console",
    ctaHref: "/dashboard?action=upload",
    palette: { bg: "#131F33", accent: "#C8A464", gem: "#3B82F6" },
  },
  {
    id: "architecture",
    kicker: "IV · Hardened Protocol",
    title: "20/20 Security & MCP v2",
    subtitle:
      "Encrypted authentication, JSON-RPC 2.0 agent gateways, and continuous edge observability.",
    ctaLabel: "View Services",
    ctaHref: "/corporate-services",
    palette: { bg: "#2B0B10", accent: "#E5C78E", gem: "#C10016" },
  },
  {
    id: "maison",
    kicker: "V · La Maison Samad Expo",
    title: "Enter The Digital Catalogue",
    subtitle:
      "Continue downward into the alabaster gallery to inspect our creations, relief craft, and studio divisions.",
    ctaLabel: "Enter Gallery",
    ctaHref: "#bas-relief",
    palette: { bg: "#171416", accent: "#C8A464", gem: "#D4AF37" },
  },
];

interface PortalArtworkSpec {
  title: string;
  tag: string;
  bg: string;
  accent: string;
  gem: string;
}

/** Paint crisp jeweled geometric marquetry artwork onto an offscreen canvas texture. */
function createPortalTexture(spec: PortalArtworkSpec): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Rich lacquer base gradient
    const grad = ctx.createLinearGradient(0, 0, 512, 680);
    grad.addColorStop(0, spec.bg);
    grad.addColorStop(0.55, "#0D0B0D");
    grad.addColorStop(1, spec.bg);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 680);

    // Subtle starburst botanical gold-leaf marquetry rays
    ctx.save();
    ctx.translate(256, 300);
    for (let i = 0; i < 24; i++) {
      ctx.rotate((Math.PI * 2) / 24);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-18, -240);
      ctx.lineTo(18, -240);
      ctx.closePath();
      ctx.fillStyle =
        i % 2 === 0 ? "rgba(200, 164, 100, 0.14)" : "rgba(255, 255, 255, 0.03)";
      ctx.fill();
    }
    ctx.restore();

    // Central faceted gem frame
    ctx.strokeStyle = spec.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, 440, 608);

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    ctx.strokeRect(48, 48, 416, 584);

    // Jewel medallion
    const glow = ctx.createRadialGradient(256, 290, 14, 256, 290, 150);
    glow.addColorStop(0, spec.gem);
    glow.addColorStop(0.55, "rgba(200,164,100,0.35)");
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(256, 290, 150, 0, Math.PI * 2);
    ctx.fill();

    // Diamond octagram silhouette
    ctx.save();
    ctx.translate(256, 290);
    for (let r = 0; r < 2; r++) {
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = spec.accent;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-72, -72, 144, 144);
    }
    ctx.fillStyle = spec.gem;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Crisp editorial caption inside frame
    ctx.fillStyle = spec.accent;
    ctx.font = "600 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(spec.tag.toUpperCase(), 256, 515);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 28px Georgia, serif";
    ctx.fillText(spec.title.toUpperCase(), 256, 560);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Build a slender scalloped tropical palm/botanical leaf geometry for depth foliage. */
function createBotanicalLeafGeometry(width = 0.78, length = 3.4): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.45, length * 0.18, width * 0.95, length * 0.44, width * 0.58, length * 0.62);
  shape.bezierCurveTo(width * 0.85, length * 0.72, width * 0.36, length * 0.88, 0, length);
  shape.bezierCurveTo(-width * 0.36, length * 0.88, -width * 0.85, length * 0.72, -width * 0.58, length * 0.62);
  shape.bezierCurveTo(-width * 0.95, length * 0.44, -width * 0.45, length * 0.18, 0, 0);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 16,
  });
}

interface IntoTheWildCorridorProps {
  milestones?: CorridorMilestone[];
  onOpenAbout?: () => void;
  onOpenAuth?: () => void;
}

export function IntoTheWildCorridor({
  milestones = DEFAULT_MILESTONES,
  onOpenAbout,
  onOpenAuth,
}: IntoTheWildCorridorProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const scrollRatioRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, screenX: -200, screenY: -200, active: false });

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollFraction, setScrollFraction] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const lastMilestoneAudioRef = useRef(-1);

  // Subtle Web Audio harmonic pad + chime on milestone entry (explicit user opt-in)
  const toggleSound = () => {
    if (typeof window === "undefined") return;
    if (!soundEnabled) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.connect(ctx.destination);

        // Warm champagne crystal ambient triad (C4, G4, D5)
        [261.63, 392.0, 587.33].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = i === 2 ? "sine" : "triangle";
          osc.frequency.value = freq;
          oscGain.gain.value = i === 0 ? 0.032 : 0.018;
          osc.connect(oscGain);
          oscGain.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      if (audioCtxRef.current.state === "suspended") {
        void audioCtxRef.current.resume();
      }
      masterGainRef.current?.gain.linearRampToValueAtTime(
        0.55,
        audioCtxRef.current.currentTime + 0.6
      );
      setSoundEnabled(true);
    } else {
      if (audioCtxRef.current && masterGainRef.current) {
        masterGainRef.current.gain.linearRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.4
        );
      }
      setSoundEnabled(false);
    }
  };

  // Trigger soft crystal chime when passing a new landmark with sound active
  useEffect(() => {
    if (!soundEnabled || !audioCtxRef.current || !masterGainRef.current) return;
    if (lastMilestoneAudioRef.current === activeIndex) return;
    lastMilestoneAudioRef.current = activeIndex;

    const ctx = audioCtxRef.current;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(notes[activeIndex % notes.length], ctx.currentTime);
    noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
    noteGain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);
    osc.connect(noteGain);
    noteGain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.45);
  }, [activeIndex, soundEnabled]);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  // Scroll tracking across the 320vh corridor track
  useEffect(() => {
    const updateScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const traveled = Math.min(scrollable, Math.max(0, -rect.top));
      const ratio = traveled / scrollable;
      scrollRatioRef.current = ratio;
      setScrollFraction(ratio);
      const nextIdx = Math.min(
        milestones.length - 1,
        Math.floor(ratio * milestones.length * 0.999)
      );
      setActiveIndex(nextIdx);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [milestones.length]);

  const jumpToMilestone = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetRatio = idx / Math.max(1, milestones.length - 1);
    window.scrollTo({
      top: top + scrollable * targetRatio * 0.96,
      behavior: "smooth",
    });
  };

  // Three.js Luminous Alabaster Corridor Scene
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0xfaf9f7, 1);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf9f7);
    scene.fog = new THREE.FogExp2(0xf7f6f4, 0.036);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 130);
    camera.position.set(0, 1.45, 7);

    // Cartier Alabaster Botanical Daylight Rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe5e1da, 1.55);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffdf8, 1.45);
    sunLight.position.set(6, 12, 8);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xd9d4cc, 0.85);
    rimLight.position.set(-8, 4, -10);
    scene.add(rimLight);

    const goldSpot = new THREE.PointLight(0xe5c78e, 1.8, 22);
    goldSpot.position.set(0, 3.2, 2);
    scene.add(goldSpot);

    // Reflective Shallow Water Aisle
    const waterGeo = new THREE.PlaneGeometry(24, 155, 1, 1);
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0xfefefe,
      roughness: 0.08,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const waterPlane = new THREE.Mesh(waterGeo, waterMat);
    waterPlane.rotation.x = -Math.PI / 2;
    waterPlane.position.set(0, -1.25, -52);
    scene.add(waterPlane);

    // Alabaster Plaster Materials for foliage & lily pads
    const plasterWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xfcfbf9,
      roughness: 0.82,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const plasterShadowMat = new THREE.MeshStandardMaterial({
      color: 0xeae6e0,
      roughness: 0.88,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    // Water Lily Discs along the reflective trail
    const lilyGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.03, 28, 1, false, 0.25, Math.PI * 1.82);
    const lilies: THREE.Mesh[] = [];
    for (let i = 0; i < 30; i++) {
      const lily = new THREE.Mesh(lilyGeo, i % 2 === 0 ? plasterWhiteMat : plasterShadowMat);
      const side = i % 2 === 0 ? -1 : 1;
      const scale = 0.65 + (i % 4) * 0.28;
      lily.scale.set(scale, 1, scale);
      lily.position.set(
        side * (1.2 + ((i * 1.7) % 3.4)),
        -1.22,
        4 - i * 3.4
      );
      lily.rotation.y = i * 1.1;
      scene.add(lily);
      lilies.push(lily);
    }

    // Sculpted Botanical Alabaster Fronds lining left & right banks + foreground occlusion
    const leafGeo = createBotanicalLeafGeometry(0.76, 3.4);
    const fronds: Array<{ mesh: THREE.Mesh; baseRotZ: number; phase: number }> = [];
    for (let i = 0; i < 64; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const depthZ = 5.5 - i * 1.68;
      const bankX = side * (3.55 + (i % 5) * 0.85);
      const leaf = new THREE.Mesh(leafGeo, i % 3 === 0 ? plasterShadowMat : plasterWhiteMat);
      const scale = 0.72 + (i % 4) * 0.3;
      leaf.scale.set(scale, scale, scale);
      leaf.position.set(bankX, -1.35 + (i % 3) * 0.35, depthZ);
      const baseRotZ = side * (0.28 + (i % 4) * 0.14);
      leaf.rotation.set(-0.2 + (i % 3) * 0.08, side * 0.42, baseRotZ);
      scene.add(leaf);
      fronds.push({ mesh: leaf, baseRotZ, phase: i * 0.4 });
    }

    // Occluded Color Showcase Portals positioned along the corridor landmarks
    const portalTextures: THREE.CanvasTexture[] = [];
    const portals: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];
    const portalZStops = [-12, -31, -50, -69, -88];

    milestones.forEach((ms, idx) => {
      const tex = createPortalTexture({
        title: ms.title,
        tag: ms.kicker,
        bg: ms.palette.bg,
        accent: ms.palette.accent,
        gem: ms.palette.gem,
      });
      portalTextures.push(tex);

      const pGroup = new THREE.Group();
      const side = idx % 2 === 0 ? -1 : 1;
      const xPos = idx === 0 ? -2.95 : side * 2.55;
      pGroup.position.set(xPos, 0.55, portalZStops[idx] ?? -12 - idx * 19);
      pGroup.rotation.y = side * -0.14;

      const cardMat = new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.25,
        metalness: 0.1,
        clearcoat: 0.85,
      });
      const cardMesh = new THREE.Mesh(new THREE.BoxGeometry(2.7, 3.6, 0.08), cardMat);
      pGroup.add(cardMesh);

      // Subtle mirror reflection card beneath water line
      const reflectMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.18,
      });
      const reflectMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.2), reflectMat);
      reflectMesh.scale.y = -1;
      reflectMesh.position.set(0, -2.95, 0.02);
      pGroup.add(reflectMesh);

      // Foreground occluding white leaf overlapping outer portal edge (authentic Into The Wild depth!)
      const fgLeaf = new THREE.Mesh(leafGeo, plasterWhiteMat);
      fgLeaf.scale.set(0.85, 0.85, 0.85);
      fgLeaf.position.set(side * 1.15, -1.65, 0.95);
      fgLeaf.rotation.set(-0.1, side * 0.2, side * 0.35);
      pGroup.add(fgLeaf);

      scene.add(pGroup);
      portals.push({ group: pGroup, baseY: 0.55, phase: idx * 1.3 });
    });

    // Delicate Alabaster & Champagne-Gold Water-Lotus Bloom + Concentric Water Ripples ahead on the trail
    const guideGroup = new THREE.Group();
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8a464,
      emissive: 0x3f2e0e,
      emissiveIntensity: 0.16,
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 1.0,
    });
    const petalGeo = createBotanicalLeafGeometry(0.24, 0.72);
    for (let p = 0; p < 8; p++) {
      const petal = new THREE.Mesh(
        petalGeo,
        p % 2 === 0 ? plasterWhiteMat : plasterShadowMat
      );
      const angle = (p / 8) * Math.PI * 2;
      petal.position.set(Math.cos(angle) * 0.14, -0.9, Math.sin(angle) * 0.14);
      petal.rotation.y = -angle;
      petal.rotation.x = 1.05;
      guideGroup.add(petal);
    }
    const lotusCore = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), goldMat);
    lotusCore.position.y = -0.82;

    const haloRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.68, 48),
      new THREE.MeshBasicMaterial({
        color: 0xc8a464,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
      })
    );
    haloRipple.rotation.x = -Math.PI / 2;
    haloRipple.position.y = -0.94;

    const outerRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 0.96, 48),
      new THREE.MeshBasicMaterial({
        color: 0xd5cec5,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    outerRipple.rotation.x = -Math.PI / 2;
    outerRipple.position.y = -0.95;

    guideGroup.add(lotusCore, haloRipple, outerRipple);
    guideGroup.position.set(0, -0.25, 0.5);
    scene.add(guideGroup);

    // Subtle Alabaster Mist Stardust
    const dustCount = 140;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 1] = Math.random() * 6.5 - 0.5;
      dustPos[i * 3 + 2] = 6 - Math.random() * 105;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc8a464,
      size: 0.065,
      transparent: true,
      opacity: 0.5,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const handleResize = () => {
      if (!host || !renderer) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let smoothedScroll = 0;
    let smoothedX = 0;
    let smoothedY = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();
      const targetScroll = scrollRatioRef.current;
      smoothedScroll += (targetScroll - smoothedScroll) * (reduceMotion ? 1 : 0.075);

      smoothedX += (pointerRef.current.x - smoothedX) * 0.06;
      smoothedY += (pointerRef.current.y - smoothedY) * 0.06;

      // Advance camera smoothly through the white botanical corridor
      const targetZ = 7 - smoothedScroll * 86;
      camera.position.z = targetZ;
      camera.position.x = smoothedX * 0.72;
      camera.position.y = 1.45 - smoothedY * 0.28;
      camera.lookAt(smoothedX * 0.25, 0.25 - smoothedY * 0.12, targetZ - 14);

      goldSpot.position.set(smoothedX * 2, 3.2, targetZ - 4);

      // Floating lotus glides smoothly 6.2 units ahead of the camera along the water aisle
      guideGroup.position.z = targetZ - 6.2;
      guideGroup.position.x = Math.sin(elapsed * 0.65) * 0.22 + smoothedX * 0.28;
      guideGroup.position.y = -0.28 + Math.sin(elapsed * 1.2) * 0.04;
      if (!reduceMotion) {
        guideGroup.rotation.y = elapsed * 0.16;
        const rippleScale = 0.88 + (Math.sin(elapsed * 1.8) * 0.5 + 0.5) * 0.48;
        const outerScale = 0.92 + (Math.cos(elapsed * 1.5) * 0.5 + 0.5) * 0.42;
        haloRipple.scale.set(rippleScale, rippleScale, 1);
        outerRipple.scale.set(outerScale, outerScale, 1);

        // Soft breeze sway on alabaster fronds & subtle float on portal cards
        fronds.forEach((f) => {
          f.mesh.rotation.z = f.baseRotZ + Math.sin(elapsed * 0.7 + f.phase) * 0.035;
        });
        portals.forEach((p) => {
          p.group.position.y = p.baseY + Math.sin(elapsed * 0.9 + p.phase) * 0.09;
        });
      }

      renderer?.render(scene, camera);
      if (!reduceMotion) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      portalTextures.forEach((t) => t.dispose());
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
      if (renderer?.domElement && renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [milestones]);

  const current = milestones[activeIndex] || milestones[0];

  return (
    <section
      ref={trackRef}
      aria-label="Samad Expo Into The Digital Atelier 3D Experience"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
          screenX: e.clientX,
          screenY: e.clientY,
          active: true,
        };
        setCursorVisible(true);
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
        setCursorVisible(false);
      }}
      className="relative h-[320vh] bg-[#FAF9F7] border-b border-[#E5DFD7]"
    >
      {/* Sticky Fullscreen 3D Viewport cleared cleanly below sticky site header */}
      <div className="sticky top-[65px] lg:top-[110px] h-[calc(100vh-65px)] lg:h-[calc(100vh-110px)] min-h-[520px] w-full overflow-hidden samad-alabaster-stage">
        {/* Live Three.js Alabaster Botanical Corridor */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0"
        />

        {/* Soft Translucent Into-The-Wild Atmospheric Top & Bottom Mist Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAF9F7]/90 to-transparent z-[1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#FAF9F7] via-[#FAF9F7]/80 to-transparent z-[1]"
        />

        {/* Ambient Soft Cursor Glow following pointer inside the corridor */}
        {cursorVisible && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-20 w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border border-[#C8A464]/70 bg-white/30 backdrop-blur-[1px] shadow-[0_0_20px_rgba(200,164,100,0.3)] hidden lg:block transition-transform duration-75"
            style={{
              left: pointerRef.current.screenX,
              top: pointerRef.current.screenY,
            }}
          />
        )}

        {/* Top Floating Into-The-Wild HUD (SOUND / CHAPTER TELEMETRY / ABOUT) */}
        <div className="relative z-10 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className={`inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] transition cursor-pointer ${
              soundEnabled
                ? "text-[#C10016]"
                : "text-[#1D1C1C]/75 hover:text-[#1D1C1C] line-through decoration-[#1D1C1C]/45"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>Sound</span>
          </button>

          <div className="text-center hidden sm:block">
            <span className="font-editorial-serif italic text-base text-[#1D1C1C]/80 tracking-wide">
              Into The Atelier &middot; 0{activeIndex + 1} / 0{milestones.length}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#1D1C1C] hover:text-[#C10016] transition cursor-pointer"
              >
                Console
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (onOpenAbout) {
                  onOpenAbout();
                } else {
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#1D1C1C] hover:text-[#C10016] border-b border-[#1D1C1C]/40 pb-0.5 transition cursor-pointer"
            >
              About
            </button>
          </div>
        </div>

        {/* Left Margin Curved Dashed Cartier Progress Track with Clickable Landmark Nodes */}
        <div className="hidden md:flex flex-col items-center justify-center absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-10 gap-5">
          <div className="relative h-60 w-8 flex flex-col items-center justify-between py-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 240"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <path
                d="M12 4 C 19 64, 5 124, 15 184 C 18 206, 12 224, 12 236"
                fill="none"
                stroke="#8F887E"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            </svg>

            {milestones.map((ms, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ms.id}
                  type="button"
                  onClick={() => jumpToMilestone(idx)}
                  aria-label={`Jump to ${ms.title}`}
                  title={ms.title}
                  className={`relative z-10 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-4 h-4 border-[1.5px] border-[#1D1C1C] bg-white shadow-[0_0_0_4px_rgba(200,164,100,0.3)]"
                      : "w-2 h-2 bg-[#1D1C1C]/45 hover:bg-[#C10016] hover:scale-125"
                  }`}
                />
              );
            })}
          </div>

          <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#767676] [writing-mode:vertical-rl] rotate-180">
            {Math.round(scrollFraction * 100)}% Trail
          </span>
        </div>

        {/* Bottom-Center Landmark Narrative & Discover Action (Over Reflective Water Trail) */}
        <div className="absolute inset-x-0 bottom-7 sm:bottom-10 z-10 px-4 text-center">
          <div className="mx-auto max-w-2xl space-y-3">
            <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.34em] text-[#8E6E37]">
              {current.kicker}
            </div>

            <h1 className="landmark-wipe-text text-2xl sm:text-4xl lg:text-[2.85rem] font-bold uppercase tracking-[0.16em] leading-tight">
              {current.title}
            </h1>

            <p className="font-editorial-serif italic text-base sm:text-lg text-[#4B4742] max-w-xl mx-auto leading-relaxed">
              {current.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-6">
              {current.ctaHref.startsWith("#") ? (
                <a
                  href={current.ctaHref}
                  className="inline-block px-7 py-2.5 border-b border-[#1D1C1C] text-[11px] font-bold uppercase tracking-[0.26em] text-[#1D1C1C] hover:text-[#C10016] hover:border-[#C10016] transition"
                >
                  {current.ctaLabel}
                </a>
              ) : (
                <Link
                  href={current.ctaHref}
                  className="inline-block px-7 py-2.5 border-b border-[#1D1C1C] text-[11px] font-bold uppercase tracking-[0.26em] text-[#1D1C1C] hover:text-[#C10016] hover:border-[#C10016] transition"
                >
                  {current.ctaLabel}
                </Link>
              )}

              {activeIndex < milestones.length - 1 ? (
                <button
                  type="button"
                  onClick={() => jumpToMilestone(activeIndex + 1)}
                  className="font-editorial-serif italic text-sm text-[#595959] hover:text-[#1D1C1C] inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <span>Next Landmark</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </button>
              ) : (
                <a
                  href="#bas-relief"
                  className="font-editorial-serif italic text-sm text-[#C10016] inline-flex items-center gap-1.5 transition"
                >
                  <span>Continue to Craft Relief</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
