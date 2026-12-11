import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { BACKDROP_PLANETS } from '../../data/planetConfig';

/**
 * SolarSystemBackdrop
 * A dense starfield plus a stylized, SLOWLY orbiting solar system rendered
 * far behind the main globe, so the user always has a sense of "a real
 * planet floating in a real solar system" rather than an isolated sphere
 * on a black void.
 *
 * NOTE: sizes, distances and speeds here are deliberately NOT to scale —
 * this is a decorative backdrop, not a scientific orbital simulation.
 * The actual Moon/Mars globe and its equipment markers remain the only
 * scientifically-sourced part of the scene.
 */
export default function SolarSystemBackdrop() {
  return (
    <group position={[0, 0, -45]}>
      <Stars radius={200} depth={80} count={6000} factor={3.2} saturation={0} fade speed={0.4} />

      {/* the distant sun */}
      <mesh position={[0, 0, -10]}>
        <sphereGeometry args={[2.4, 32, 32]} />
        <meshBasicMaterial color="#ffd48a" toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0, -10]} intensity={40} distance={80} color="#ffd48a" />

      {BACKDROP_PLANETS.map((p) => (
        <OrbitingBody key={p.name} {...p} />
      ))}
    </group>
  );
}

function OrbitingBody({ color, size, orbitRadius, speed }) {
  const ref = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angleRef.current += delta * speed * 0.05;
    if (ref.current) {
      ref.current.position.set(
        Math.cos(angleRef.current) * orbitRadius,
        Math.sin(angleRef.current * 0.4) * 1.2,
        -10 + Math.sin(angleRef.current) * orbitRadius
      );
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 20, 20]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.15} roughness={0.8} />
    </mesh>
  );
}
