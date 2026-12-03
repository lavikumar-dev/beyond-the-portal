import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

const PLAYER_START = new THREE.Vector3(0, 0, 5.2);
const PORTAL_POSITION = new THREE.Vector3(0, 0, -7.2);

export default function PortalWorld({ movement, onPortalEntry, entered }) {
  const player = useRef();
  const portal = useRef();
  const ring = useRef();
  const cameraTarget = useRef(new THREE.Vector3());
  const triggered = useRef(false);
  const { camera } = useThree();
  const keys = useRef({});

  useEffect(() => {
    const down = (event) => {
      const key = event.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
      keys.current[key] = true;
    };
    const up = (event) => { keys.current[event.key.toLowerCase()] = false; };
    const clear = () => { keys.current = {}; };
    window.addEventListener("keydown", down, { passive: false });
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }, []);

  useFrame((state, delta) => {
    if (!player.current || entered) return;
    const key = keys.current;
    const forward = movement.forward || key.w || key.arrowup;
    const backward = movement.backward || key.s || key.arrowdown;
    const left = movement.left || key.a || key.arrowleft;
    const right = movement.right || key.d || key.arrowright;
    const direction = new THREE.Vector3(
      (right ? 1 : 0) - (left ? 1 : 0),
      0,
      (backward ? 1 : 0) - (forward ? 1 : 0)
    );

    if (direction.lengthSq() > 0) {
      direction.normalize();
      player.current.position.addScaledVector(direction, delta * 3.15);
      player.current.position.x = THREE.MathUtils.clamp(player.current.position.x, -4.2, 4.2);
      player.current.position.z = THREE.MathUtils.clamp(player.current.position.z, -8.5, 7);
      player.current.rotation.y = Math.atan2(direction.x, direction.z);
    }

    const p = player.current.position;
    cameraTarget.current.set(p.x * 0.32, 2.8, p.z + 6.4);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-4 * delta));
    camera.lookAt(p.x * 0.18, 1.25, p.z - 2.3);

    if (portal.current) {
      portal.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.025;
    }
    if (ring.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.018;
      ring.current.scale.setScalar(pulse);
    }

    if (!triggered.current && p.distanceTo(PORTAL_POSITION) < 2.15) {
      triggered.current = true;
      onPortalEntry();
    }
  });

  const trees = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 17) % 13 - 6) * 0.82,
    z: -12 + ((i * 23) % 25) * 0.82,
    scale: 0.75 + ((i * 7) % 5) * 0.13,
  })).filter((tree) => Math.abs(tree.x) > 2.8), []);

  return (
    <>
      <ambientLight intensity={0.65} color="#b8c7b8" />
      <hemisphereLight args={["#b7d7d0", "#1b211b", 1.1]} />
      <directionalLight position={[-5, 10, 5]} intensity={2.1} color="#f2dfbd" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 3.5, -7.1]} intensity={5} color="#75d9bd" distance={13} />
      <EnvironmentGround />
      {trees.map((tree, i) => <Tree key={i} {...tree} />)}
      <group ref={portal} position={[0, 0, -7.2]}>
        <AncientGateway ring={ring} />
      </group>
      <group ref={player} position={PLAYER_START.toArray()}>
        <Character />
      </group>
      <Sparkles count={130} scale={[12, 5, 24]} size={2.2} speed={0.25} opacity={0.55} color="#a6e8d1" position={[0, 2.2, -4]} />
      <Sparkles count={65} scale={[5, 4, 3]} size={3} speed={0.55} color="#d8b879" position={[0, 2.2, -7]} />
    </>
  );
}

function EnvironmentGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -3]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#17231c" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.045, -1]} receiveShadow>
        <planeGeometry args={[4.8, 28]} />
        <meshStandardMaterial color="#3a382b" roughness={1} />
      </mesh>
      {Array.from({ length: 26 }, (_, i) => (
        <mesh key={i} position={[(i % 7 - 3) * 0.58, -0.005, -10 + Math.floor(i / 7) * 3.5]} rotation={[-Math.PI / 2, 0, i * 0.4]}>
          <circleGeometry args={[0.08 + (i % 3) * 0.035, 6]} />
          <meshStandardMaterial color={i % 2 ? "#a18b55" : "#65754b"} />
        </mesh>
      ))}
    </group>
  );
}

function Tree({ x, z, scale }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.27, 2.3, 7]} />
        <meshStandardMaterial color="#3c3025" roughness={1} />
      </mesh>
      {[0, 0.65, 1.2].map((y, i) => (
        <mesh key={i} position={[0, 2.05 + y, 0]} castShadow>
          <coneGeometry args={[1.05 - i * 0.13, 1.8, 7]} />
          <meshStandardMaterial color={i % 2 ? "#243d30" : "#304a35"} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

function AncientGateway({ ring }) {
  return (
    <group>
      <mesh position={[-1.75, 2.1, 0]} castShadow>
        <boxGeometry args={[0.72, 4.2, 0.9]} />
        <meshStandardMaterial color="#777466" roughness={0.96} />
      </mesh>
      <mesh position={[1.75, 2.1, 0]} castShadow>
        <boxGeometry args={[0.72, 4.2, 0.9]} />
        <meshStandardMaterial color="#777466" roughness={0.96} />
      </mesh>
      <mesh position={[0, 4.12, 0]} castShadow>
        <boxGeometry args={[4.15, 0.72, 0.95]} />
        <meshStandardMaterial color="#898574" roughness={0.95} />
      </mesh>
      <mesh ref={ring} position={[0, 2.1, -0.12]}>
        <torusGeometry args={[1.42, 0.075, 12, 64]} />
        <meshStandardMaterial color="#8be4c5" emissive="#36bd9b" emissiveIntensity={2.4} metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0, 2.1, 0.02]}>
        <circleGeometry args={[1.37, 64]} />
        <meshBasicMaterial color="#164d45" transparent opacity={0.82} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.1, 0.05]}>
        <circleGeometry args={[1.19, 64]} />
        <meshBasicMaterial color="#286f5d" transparent opacity={0.24} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.78, 2.1 + Math.sin(a) * 1.78, -0.5]} rotation={[0, 0, -a]}>
            <boxGeometry args={[0.09, 0.27, 0.06]} />
            <meshStandardMaterial color="#c5ad72" emissive="#a18b55" emissiveIntensity={0.45} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.15, 0.1]} castShadow>
        <boxGeometry args={[4.8, 0.3, 1.5]} />
        <meshStandardMaterial color="#625f50" roughness={1} />
      </mesh>
    </group>
  );
}

function Character() {
  return (
    <group>
      <mesh position={[0, 1.48, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.68, 5, 10]} />
        <meshStandardMaterial color="#35443e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.12, 0]} castShadow>
        <sphereGeometry args={[0.25, 16, 12]} />
        <meshStandardMaterial color="#b58b68" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.19, -0.035]} castShadow>
        <sphereGeometry args={[0.255, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#292a25" roughness={1} />
      </mesh>
      <mesh position={[-0.22, 0.58, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.55, 4, 8]} />
        <meshStandardMaterial color="#252d2a" roughness={1} />
      </mesh>
      <mesh position={[0.22, 0.58, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.55, 4, 8]} />
        <meshStandardMaterial color="#252d2a" roughness={1} />
      </mesh>
        <mesh position={[0, 1.3, 0.29]} rotation={[0.1, 0, 0]} castShadow>
          <boxGeometry args={[0.72, 0.9, 0.08]} />
          <meshStandardMaterial color="#76513a" roughness={1} />
        </mesh>
    </group>
  );
}