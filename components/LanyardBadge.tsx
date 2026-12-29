/* eslint-disable react/no-unknown-property */
"use client";

import * as THREE from "three";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from "@react-three/rapier";
import type { RapierRigidBody } from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { useEffect, useMemo, useRef, useState } from "react";

/* §06 — the RM pass as a real object: a badge on a physical lanyard.
   Four rigid bodies chained with rope joints hang the card from a fixed
   anchor; rapier supplies gravity, momentum, tension and damping. Grab and
   throw it, click (not drag) to flip it 180°, and it always settles back
   under the anchor. The strap is a MeshLine fed with a Catmull-Rom curve
   through the joint positions, so it bends naturally. Textures are drawn
   on 2D canvases per theme. Physics pauses when the section leaves view. */

extend({ MeshLineGeometry, MeshLineMaterial });

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      meshLineGeometry: any;
      meshLineMaterial: any;
    }
  }
}

const CARD_W = 2.0;
const CARD_H = 2.8;

/* ---------- card face textures, drawn per theme ---------- */

const T = {
  dark: {
    bg0: "#131c2c", bg1: "#070b13", ink: "#eef3fa", sub: "#9fb2cc", line: "rgba(238,243,250,0.16)",
    accent: "#4D9FFF", good: "#2fbf71", photoBg: "#0b1220",
  },
  light: {
    bg0: "#ffffff", bg1: "#eef3f9", ink: "#101820", sub: "#42526a", line: "rgba(16,24,32,0.16)",
    accent: "#1766C2", good: "#16a34a", photoBg: "#dfe7f1",
  },
};

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function faceCanvas() {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 896; // 2.0 : 2.8
  return c;
}

function drawChrome(ctx: CanvasRenderingContext2D, t: (typeof T)["dark"]) {
  // base
  const g = ctx.createLinearGradient(0, 0, 0, 896);
  g.addColorStop(0, t.bg0);
  g.addColorStop(1, t.bg1);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 896);
  // punched lanyard slot
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  roundRect(ctx, 320 - 70, 34, 140, 26, 13);
  ctx.fill();
  ctx.strokeStyle = t.line;
  ctx.lineWidth = 2;
  roundRect(ctx, 320 - 70, 34, 140, 26, 13);
  ctx.stroke();
}

function makeFrontTexture(dark: boolean, img: HTMLImageElement | null) {
  const t = dark ? T.dark : T.light;
  const c = faceCanvas();
  const ctx = c.getContext("2d")!;
  drawChrome(ctx, t);

  // portrait window
  const px = 92, py = 104, pw = 456, ph = 430;
  ctx.fillStyle = t.photoBg;
  roundRect(ctx, px, py, pw, ph, 18);
  ctx.fill();
  if (img) {
    ctx.save();
    roundRect(ctx, px, py, pw, ph, 18);
    ctx.clip();
    const scale = Math.max(pw / img.width, ph / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    ctx.filter = "grayscale(1) contrast(1.06) brightness(1.02)";
    ctx.drawImage(img, px + (pw - dw) / 2, py + (ph - dh) / 2 - 14, dw, dh);
    ctx.filter = "none";
    ctx.restore();
  }
  ctx.strokeStyle = t.line;
  ctx.lineWidth = 2;
  roundRect(ctx, px, py, pw, ph, 18);
  ctx.stroke();

  // identity
  ctx.textAlign = "center";
  ctx.fillStyle = t.ink;
  ctx.font = "500 56px Fraunces, Georgia, serif";
  ctx.fillText("Ronric Manguiat", 320, 626);
  ctx.fillStyle = t.accent;
  ctx.font = "600 23px 'JetBrains Mono', monospace";
  ctx.fillText("AI & AUTOMATION ENGINEER", 320, 680);
  ctx.fillStyle = t.sub;
  ctx.font = "500 19px 'JetBrains Mono', monospace";
  ctx.fillText("BUSINESS TRANSFORMATION SPECIALIST", 320, 716);

  // rule + footer band
  ctx.strokeStyle = t.line;
  ctx.beginPath();
  ctx.moveTo(92, 762);
  ctx.lineTo(548, 762);
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = t.ink;
  ctx.font = "italic 600 52px Fraunces, Georgia, serif";
  ctx.fillText("RM", 92, 846);
  ctx.textAlign = "right";
  ctx.fillStyle = t.sub;
  ctx.font = "500 19px 'JetBrains Mono', monospace";
  ctx.fillText("PH · GMT+8 · EST. 2026", 548, 838);
  // status dot, clear of the footer text
  ctx.fillStyle = t.good;
  ctx.beginPath();
  ctx.arc(268, 831, 7, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeBackTexture(dark: boolean) {
  const t = dark ? T.dark : T.light;
  const c = faceCanvas();
  const ctx = c.getContext("2d")!;
  drawChrome(ctx, t);

  ctx.textAlign = "left";
  ctx.fillStyle = t.sub;
  ctx.font = "500 20px 'JetBrains Mono', monospace";
  ctx.fillText("ACCESS BADGE · @RONZKY29", 92, 136);

  ctx.fillStyle = t.ink;
  ctx.font = "600 24px 'JetBrains Mono', monospace";
  ctx.fillText("CORE SPECIALIZATIONS", 92, 206);
  ctx.font = "500 23px 'JetBrains Mono', monospace";
  ctx.fillStyle = t.sub;
  const rows = ["— Automation backbones & pipelines", "— AI, MCP servers & agents", "— CRM & operations systems", "— Self-writing reporting engines"];
  rows.forEach((r, i) => ctx.fillText(r, 92, 254 + i * 44));

  ctx.strokeStyle = t.line;
  ctx.beginPath();
  ctx.moveTo(92, 468);
  ctx.lineTo(548, 468);
  ctx.stroke();

  ctx.fillStyle = t.ink;
  ctx.font = "600 24px 'JetBrains Mono', monospace";
  ctx.fillText("B.S. COMPUTER ENGINEERING", 92, 522);
  ctx.fillStyle = t.sub;
  ctx.font = "500 21px 'JetBrains Mono', monospace";
  ctx.fillText("SYSTEMS SHIPPED SINCE 2021", 92, 558);

  ctx.fillStyle = t.ink;
  ctx.font = "600 24px 'JetBrains Mono', monospace";
  ctx.fillText("CONTACT", 92, 628);
  ctx.fillStyle = t.sub;
  ctx.font = "500 21px 'JetBrains Mono', monospace";
  ctx.fillText("ronricmanguiat29@gmail.com", 92, 664);
  ctx.fillText("github.com/RONZKY29", 92, 698);

  // barcode strip
  let x = 92;
  ctx.fillStyle = t.ink;
  let seed = 7;
  while (x < 436) {
    seed = (seed * 16807) % 2147483647;
    const w = 3 + (seed % 9);
    ctx.fillRect(x, 764, w, 72);
    x += w + 5 + (seed % 7);
  }
  ctx.fillStyle = t.good;
  ctx.beginPath();
  ctx.arc(462, 800, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = t.sub;
  ctx.font = "500 17px 'JetBrains Mono', monospace";
  ctx.fillText("AVAILABLE", 478, 793);
  ctx.fillText("FOR PROJECTS", 478, 815);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* ---------- the physical band + card ---------- */

function Band({ dark, img }: { dark: boolean; img: HTMLImageElement | null }) {
  const band = useRef<any>(null);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);
  const card = useRef<RapierRigidBody>(null);
  const inner = useRef<THREE.Group>(null);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const { width, height } = useThree((s) => s.size);
  const [curve] = useState(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const press = useRef({ t: 0, x: 0, y: 0, moved: 0 });

  const frontTex = useMemo(() => makeFrontTexture(dark, img), [dark, img]);
  const backTex = useMemo(() => makeBackTexture(dark), [dark]);
  useEffect(() => () => void frontTex.dispose(), [frontTex]);
  useEffect(() => () => void backTex.dispose(), [backTex]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.65]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.65]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.65]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.52, 0]]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? "grabbing" : "grab";
      return () => void (document.body.style.cursor = "auto");
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (fixed.current && j1.current && j2.current && j3.current && card.current && band.current) {
      // soften the strap by lerping the middle joints
      [j1, j2].forEach((ref) => {
        const rc = ref.current as any;
        if (!rc.lerped) rc.lerped = new THREE.Vector3().copy(rc.translation());
        const d = Math.max(0.1, Math.min(1, rc.lerped.distanceTo(rc.translation())));
        rc.lerped.lerp(rc.translation(), delta * (10 + d * 40));
      });
      curve.points[0].copy(card.current.translation());
      curve.points[0].y += 1.42;
      curve.points[1].copy((j3.current as any).translation());
      curve.points[2].copy((j2.current as any).lerped);
      curve.points[3].copy((j1.current as any).lerped);
      band.current.geometry.setPoints(curve.getPoints(32));
      // keep the card from spinning off-axis
      ang.copy(card.current.angvel() as any);
      rot.copy(card.current.rotation() as any);
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
    }
    // controlled 180° flip on the mesh, physics untouched
    if (inner.current) {
      inner.current.rotation.y = THREE.MathUtils.damp(inner.current.rotation.y, flipped ? Math.PI : 0, 7, delta);
    }
  });

  curve.curveType = "chordal";

  return (
    <>
      <group position={[0, 2.6, 0]}>
        <RigidBody ref={fixed} angularDamping={2} linearDamping={2} type="fixed" />
        <RigidBody position={[0.65, 0, 0]} ref={j1} angularDamping={2} linearDamping={2} canSleep={false}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.3, 0, 0]} ref={j2} angularDamping={2} linearDamping={2} canSleep={false}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.95, 0, 0]} ref={j3} angularDamping={2} linearDamping={2} canSleep={false}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2.6, 0, 0]}
          ref={card}
          angularDamping={2}
          linearDamping={2}
          canSleep={false}
          colliders={false}
          type={dragged ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.04]} />
          <group
            scale={1}
            position={[0, -0.12, 0]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerDown={(e: any) => {
              e.target.setPointerCapture(e.pointerId);
              press.current = { t: performance.now(), x: e.clientX, y: e.clientY, moved: 0 };
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current!.translation() as any)));
            }}
            onPointerMove={(e: any) => {
              if (dragged) press.current.moved += Math.abs(e.movementX ?? 0) + Math.abs(e.movementY ?? 0);
            }}
            onPointerUp={(e: any) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
              const dt = performance.now() - press.current.t;
              if (dt < 320 && press.current.moved < 14) setFlipped((f) => !f);
            }}
          >
            <group ref={inner}>
              <RoundedBox args={[CARD_W, CARD_H, 0.06]} radius={0.09} smoothness={4}>
                <meshPhysicalMaterial
                  color={dark ? "#111a29" : "#f3f6fb"}
                  clearcoat={0.65}
                  clearcoatRoughness={0.32}
                  roughness={0.55}
                  metalness={0.08}
                />
              </RoundedBox>
              <mesh position={[0, 0, 0.034]}>
                <planeGeometry args={[CARD_W * 0.94, CARD_H * 0.957]} />
                <meshPhysicalMaterial map={frontTex} clearcoat={0.5} clearcoatRoughness={0.28} roughness={0.5} metalness={0.05} />
              </mesh>
              <mesh position={[0, 0, -0.034]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[CARD_W * 0.94, CARD_H * 0.957]} />
                <meshPhysicalMaterial map={backTex} clearcoat={0.5} clearcoatRoughness={0.28} roughness={0.5} metalness={0.05} />
              </mesh>
              {/* clasp */}
              <mesh position={[0, CARD_H / 2 + 0.07, 0]}>
                <boxGeometry args={[0.46, 0.2, 0.09]} />
                <meshStandardMaterial color={dark ? "#9fb0c6" : "#6d7b90"} metalness={0.85} roughness={0.28} />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color={dark ? "#243a5c" : "#1d3d66"}
          depthTest={false}
          resolution={[width, height]}
          lineWidth={0.9}
        />
      </mesh>
    </>
  );
}

/* ---------- scene ---------- */

export default function LanyardBadge({ active }: { active: boolean }) {
  const [dark, setDark] = useState(true);
  const [img, setImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const read = () => setDark(document.documentElement.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const i = new Image();
    i.src = "/ron.jpg";
    i.onload = () => setImg(i);
    return () => mo.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[26rem]">
      <div
        className="h-[440px] w-full"
        style={{ touchAction: "none" }}
        role="img"
        aria-label="Interactive ID badge on a lanyard — drag it to swing, click it to flip"
      >
        <Canvas
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 13], fov: 25 }}
          dpr={[1, 1.6]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={Math.PI} />
          <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60} paused={!active}>
            <Band dark={dark} img={img} />
          </Physics>
          <Environment resolution={256} blur={0.8}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={6} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
        </Canvas>
      </div>
      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Grab the pass · click to flip · @ronzky29
      </p>
    </div>
  );
}
