import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Html, RoundedBox, Edges } from "@react-three/drei";
import * as THREE from "three";

const ITEMS = [
  {
    id: "home",
    label: "ORIGIN",
    color: "#b9d7c7",
    angle: -Math.PI / 2,
  },
  {
    id: "work",
    label: "WORK",
    color: "#d4b68d",
    angle: -Math.PI / 2 + (Math.PI * 2) / 5,
  },
  {
    id: "process",
    label: "PROCESS",
    color: "#a9c5c0",
    angle: -Math.PI / 2 + (Math.PI * 4) / 5,
  },
  {
    id: "about",
    label: "ABOUT",
    color: "#d0c9b8",
    angle: -Math.PI / 2 + (Math.PI * 6) / 5,
  },
  {
    id: "contact",
    label: "CONTACT",
    color: "#c5a77f",
    angle: -Math.PI / 2 + (Math.PI * 8) / 5,
  },
];

function Crystal({ active }) {
  const root = useRef();
  const core = useRef();
  const innerCore = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  const drag = useRef({
    down: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
  });

  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.033);
    const t = state.clock.elapsedTime;
    const d = drag.current;

    if (!root.current) return;

    const targetX = d.down
      ? d.vy
      : pointer.y * 0.13 + Math.sin(t * 0.25) * 0.025;

    const targetY = d.down ? d.vx : pointer.x * 0.18 + t * 0.045;

    root.current.rotation.x +=
      (targetX - root.current.rotation.x) * (1 - Math.exp(-5 * dt));

    root.current.rotation.y +=
      (targetY - root.current.rotation.y) * (1 - Math.exp(-5 * dt));

    if (!d.down) {
      d.vx *= Math.exp(-2.4 * dt);
      d.vy *= Math.exp(-2.4 * dt);
    }

    if (core.current) {
      core.current.rotation.y = -t * 0.2;
      core.current.rotation.x = Math.sin(t * 0.4) * 0.08;
    }

    if (innerCore.current) {
      innerCore.current.rotation.y = t * 0.3;
      innerCore.current.scale.setScalar(1 + Math.sin(t * 1.3) * 0.018);
    }

    if (ring1.current) {
      ring1.current.rotation.z = t * 0.09;
    }

    if (ring2.current) {
      ring2.current.rotation.x = 0.8 + Math.sin(t * 0.3) * 0.07;
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();

    drag.current.down = true;
    drag.current.x = e.clientX;
    drag.current.y = e.clientY;

    e.target.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const d = drag.current;

    if (!d.down) return;

    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;

    d.vx = THREE.MathUtils.clamp(d.vx + dx * 0.005, -0.8, 0.8);

    d.vy = THREE.MathUtils.clamp(d.vy + dy * 0.005, -0.7, 0.7);

    d.x = e.clientX;
    d.y = e.clientY;
  };

  const handlePointerUp = (e) => {
    drag.current.down = false;

    try {
      e.target.releasePointerCapture?.(e.pointerId);
    } catch {
      // Pointer capture may already have been released.
    }
  };

  return (
    <group ref={root}>
      <group
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Main cubic glass crystal */}
        <RoundedBox
          args={[1.72, 1.72, 1.72]}
          radius={0.14}
          smoothness={2}
          bevelSegments={2}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#b5d5c7"
            metalness={0.12}
            roughness={0.1}
            transmission={0.82}
            thickness={1.4}
            ior={1.48}
            clearcoat={1}
            clearcoatRoughness={0.08}
            attenuationColor="#5bba91"
            attenuationDistance={2.5}
            transparent
            opacity={0.96}
            side={THREE.DoubleSide}
          />
        </RoundedBox>

        {/* Fine crystal edges */}
        <RoundedBox
          args={[1.74, 1.74, 1.74]}
          radius={0.14}
          smoothness={2}
          bevelSegments={2}
        >
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          <Edges color="#b5e4d0" threshold={15} scale={1.005} lineWidth={1} />
        </RoundedBox>

        {/* Inner faceted emerald structure */}
        <mesh ref={core} scale={0.68}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#4eac83"
            metalness={0.3}
            roughness={0.19}
            transmission={0.24}
            thickness={0.8}
            clearcoat={1}
            emissive="#126c48"
            emissiveIntensity={0.55}
            flatShading
          />
        </mesh>

        {/* Small luminous center */}
        <mesh ref={innerCore} scale={0.27}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#b6f2d4"
            emissive="#4ad99a"
            emissiveIntensity={0.75}
            metalness={0.12}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>

        {/* Gold orbital ring */}
        <mesh ref={ring1} rotation={[0.7, 0.2, 0.35]} scale={1.38}>
          <torusGeometry args={[1.05, 0.014, 8, 120]} />
          <meshStandardMaterial
            color="#d3b58d"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>

        {/* Emerald glass orbital ring */}
        <mesh ref={ring2} rotation={[1.1, -0.55, -0.2]} scale={1.55}>
          <torusGeometry args={[1.08, 0.012, 8, 120]} />
          <meshPhysicalMaterial
            color="#a9c8bd"
            metalness={0.35}
            roughness={0.14}
            transmission={0.25}
            thickness={0.4}
          />
        </mesh>
      </group>

      {/* Local illumination */}
      <pointLight
        intensity={active === "home" ? 1.8 : 1.3}
        color="#65d9a3"
        distance={4}
      />
    </group>
  );
}

function OrbitNavigation({ active, onNavigate }) {
  const group = useRef();
  const nodes = useRef([]);

  const { pointer } = useThree();

  const data = useMemo(() => ITEMS, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.033);
    const t = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y +=
        (pointer.x * 0.035 - group.current.rotation.y) *
        (1 - Math.exp(-2 * dt));
    }

    data.forEach((item, i) => {
      const node = nodes.current[i];

      if (!node) return;

      const selected = active === item.id;

      const angle = item.angle + t * 0.055;

      const radius = selected ? 2.48 : 2.72;

      const target = new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * 1.7,
        Math.sin(angle) * 0.42 +
          (selected ? 0.5 : 0) +
          (node.userData.hover ? 0.22 : 0),
      );

      node.position.lerp(target, 1 - Math.exp(-(selected ? 5.5 : 3.2) * dt));

      const scale = selected ? 1.27 : node.userData.hover ? 1.13 : 1;

      node.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        1 - Math.exp(-6 * dt),
      );

      node.rotation.y += dt * 0.16;
    });
  });

  return (
    <group ref={group}>
      {/* Outer orbital guide */}
      <mesh position={[0, 0, -0.35]}>
        <torusGeometry args={[2.78, 0.006, 6, 180]} />
        <meshBasicMaterial color="#b89a72" transparent opacity={0.28} />
      </mesh>

      {data.map((item, i) => (
        <group
          key={item.id}
          ref={(el) => {
            nodes.current[i] = el;
          }}
          position={[
            Math.cos(item.angle) * 2.72,
            Math.sin(item.angle) * 1.7,
            0,
          ]}
        >
          {/* Navigation crystal */}
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(item.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();

              if (nodes.current[i]) {
                nodes.current[i].userData.hover = true;
              }

              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              if (nodes.current[i]) {
                nodes.current[i].userData.hover = false;
              }

              document.body.style.cursor = "auto";
            }}
          >
            <icosahedronGeometry args={[0.19, 1]} />

            <meshPhysicalMaterial
              color={item.color}
              metalness={0.62}
              roughness={0.19}
              clearcoat={1}
              emissive={active === item.id ? "#6c9e80" : "#000000"}
              emissiveIntensity={active === item.id ? 0.65 : 0}
            />
          </mesh>

          {/* Soft node halo */}
          <mesh scale={1.55}>
            <sphereGeometry args={[0.19, 16, 16]} />

            <meshBasicMaterial
              color={item.color}
              transparent
              opacity={active === item.id ? 0.15 : 0.055}
              depthWrite={false}
            />
          </mesh>

          {/* Node label */}
          <Html
            center
            distanceFactor={9}
            position={[0, -0.36, 0]}
            style={{
              pointerEvents: "none",
              whiteSpace: "nowrap",
            }}
          >
            <span
              className={`orbit-label ${active === item.id ? "selected" : ""}`}
            >
              {item.label}
            </span>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default function KineticScene({ active, onNavigate }) {
  return (
    <>
      <Float speed={0.7} rotationIntensity={0.025} floatIntensity={0.07}>
        <Crystal active={active} />
      </Float>

      <OrbitNavigation active={active} onNavigate={onNavigate} />
    </>
  );
}
