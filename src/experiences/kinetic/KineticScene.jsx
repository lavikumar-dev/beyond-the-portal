import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function PhysicsOrbs() {
  const refs = useRef([]);
  const { pointer } = useThree();
  const bodies = useMemo(() => [
    { home: new THREE.Vector3(-2.05, 0.95, 0.05), radius: 0.19, phase: 0.2 },
    { home: new THREE.Vector3(1.95, -0.82, 0.15), radius: 0.25, phase: 1.7 },
    { home: new THREE.Vector3(1.55, 1.2, -0.4), radius: 0.13, phase: 2.8 },
    { home: new THREE.Vector3(-1.65, -1.12, -0.1), radius: 0.11, phase: 4.1 },
  ], []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.033);
    const cursor = new THREE.Vector3(pointer.x * 2.8, pointer.y * 2.0, 0.3);
    bodies.forEach((body, index) => {
      const mesh = refs.current[index];
      if (!mesh) return;
      const t = state.clock.elapsedTime;
      const target = body.home.clone();
      target.x += Math.sin(t * 0.55 + body.phase) * 0.13;
      target.y += Math.cos(t * 0.7 + body.phase) * 0.12;
      const dx = mesh.position.x - cursor.x;
      const dy = mesh.position.y - cursor.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 1.35) {
        const force = (1.35 - distance) * 0.5;
        target.x += (dx / Math.max(distance, 0.08)) * force;
        target.y += (dy / Math.max(distance, 0.08)) * force;
      }
      mesh.userData.velocity ??= new THREE.Vector3();
      const velocity = mesh.userData.velocity;
      velocity.x += (target.x - mesh.position.x) * 12 * dt;
      velocity.y += (target.y - mesh.position.y) * 12 * dt;
      velocity.multiplyScalar(Math.exp(-4.8 * dt));
      mesh.position.addScaledVector(velocity, dt);
      mesh.rotation.x += dt * (0.25 + index * 0.08);
      mesh.rotation.y += dt * (0.38 + index * 0.07);
    });
    for (let i = 0; i < refs.current.length; i++) for (let j = i + 1; j < refs.current.length; j++) {
      const a = refs.current[i], b = refs.current[j];
      if (!a || !b) continue;
      const diff = a.position.clone().sub(b.position);
      const min = bodies[i].radius + bodies[j].radius + 0.12;
      const length = diff.length();
      if (length > 0.001 && length < min) {
        const push = diff.normalize().multiplyScalar((min - length) * 0.025);
        a.position.add(push); b.position.sub(push);
      }
    }
  });

  return <group>{bodies.map((body, i) => <mesh key={i} ref={node => refs.current[i] = node} position={body.home}>
    <icosahedronGeometry args={[body.radius, 2]} />
    <meshPhysicalMaterial color={i % 2 ? "#d4c9b4" : "#a9c3bd"} metalness={i % 2 ? 0.82 : 0.35} roughness={i % 2 ? 0.2 : 0.12} clearcoat={1} clearcoatRoughness={0.12} />
  </mesh>)}</group>;
}

function MainSculpture() {
  const root = useRef();
  const drag = useRef({ active: false, x: 0, y: 0, vx: 0, vy: 0 });
  const { pointer } = useThree();
  useFrame((state, delta) => {
    if (!root.current) return;
    const dt = Math.min(delta, 0.04), d = drag.current;
    const targetX = d.active ? d.vy : pointer.y * 0.17;
    const targetY = d.active ? d.vx : pointer.x * 0.24 + state.clock.elapsedTime * 0.12;
    root.current.rotation.x += (targetX - root.current.rotation.x) * (1 - Math.exp(-5 * dt));
    root.current.rotation.y += (targetY - root.current.rotation.y) * (1 - Math.exp(-5 * dt));
    root.current.rotation.z += (0 - root.current.rotation.z) * (1 - Math.exp(-4 * dt));
    if (!d.active) { d.vx *= Math.exp(-2.5 * dt); d.vy *= Math.exp(-2.5 * dt); }
  });
  const down = e => { e.stopPropagation(); drag.current.active = true; drag.current.x = e.clientX; drag.current.y = e.clientY; };
  const move = e => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    drag.current.vx = THREE.MathUtils.clamp(drag.current.vx + dx * 0.006, -1.1, 1.1);
    drag.current.vy = THREE.MathUtils.clamp(drag.current.vy + dy * 0.006, -0.8, 0.8);
    drag.current.x = e.clientX; drag.current.y = e.clientY;
  };
  const up = () => { drag.current.active = false; };

  return <group ref={root} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
    <mesh onPointerDown={down} castShadow>
      <torusKnotGeometry args={[1.02, 0.28, 220, 28, 2, 5]} />
      <meshPhysicalMaterial color="#c9c3b8" metalness={0.88} roughness={0.19} clearcoat={1} clearcoatRoughness={0.08} />
    </mesh>
    <mesh rotation={[0.7, 0.15, 0.35]} scale={1.47}><torusGeometry args={[1.05, 0.018, 12, 160]} /><meshStandardMaterial color="#d7b98c" metalness={0.82} roughness={0.25} /></mesh>
    <mesh rotation={[1.12, -0.55, -0.2]} scale={1.2}><torusGeometry args={[1.18, 0.026, 12, 160]} /><meshPhysicalMaterial color="#9fbdb6" metalness={0.3} roughness={0.1} transmission={0.22} thickness={0.5} /></mesh>
    <mesh scale={0.42}><icosahedronGeometry args={[1, 3]} /><meshPhysicalMaterial color="#d9d0c0" metalness={0.24} roughness={0.08} transmission={0.48} thickness={1.1} clearcoat={1} /></mesh>
    <mesh position={[0.05, 0.02, 0.04]} scale={0.16}><sphereGeometry args={[1, 32, 32]} /><meshStandardMaterial color="#c28f63" metalness={0.75} roughness={0.2} /></mesh>
  </group>;
}

export default function KineticScene() {
  return <>
    <ambientLight intensity={0.55} />
    <directionalLight position={[4, 5, 5]} intensity={2.1} color="#fff0d9" />
    <directionalLight position={[-5, -2, 3]} intensity={1.6} color="#9dbdb8" />
    <pointLight position={[0, 0, -3]} intensity={18} color="#d0a77a" distance={9} />
    <Environment resolution={64}>
      <Lightformer form="rect" intensity={3} color="#fff0d9" position={[0, 4, 2]} scale={[5, 1.5, 1]} />
      <Lightformer form="rect" intensity={2} color="#9bbab3" position={[-4, 0, 1]} rotation={[0, 0.4, 0]} scale={[2, 4, 1]} />
      <Lightformer form="rect" intensity={2.5} color="#f3d2a4" position={[4, 1, -2]} rotation={[0, -0.5, 0]} scale={[2, 3, 1]} />
    </Environment>
    <Float speed={1.05} rotationIntensity={0.08} floatIntensity={0.12}><MainSculpture /></Float>
    <PhysicsOrbs />
  </>;
}
