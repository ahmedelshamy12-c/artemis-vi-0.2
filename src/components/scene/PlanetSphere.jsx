import { Suspense } from 'react';
import { useTexture } from '@react-three/drei';

/**
 * The textured planet surface mesh itself. Deliberately has NO rotation
 * logic of its own — the parent <RotatingGroup> (in Globe.jsx) spins the
 * whole group (surface + markers together) so markers stay glued to their
 * correct surface coordinates as the planet turns.
 */
function TexturedGlobe({ config }) {
  const texture = useTexture(config.textureUrl);
  return (
    <mesh>
      <sphereGeometry args={[config.radius, 96, 96]} />
      <meshStandardMaterial map={texture} roughness={0.95} metalness={0.02} />
    </mesh>
  );
}

function GlobeFallback({ config }) {
  // Shown while the texture streams in, or if it fails to load — a plain
  // wireframe sphere in the planet's accent tone, clearly not the final
  // surface, so it's never mistaken for real imagery.
  return (
    <mesh>
      <sphereGeometry args={[config.radius, 48, 48]} />
      <meshStandardMaterial color={config.accent} roughness={1} wireframe />
    </mesh>
  );
}

export default function PlanetSphere({ config }) {
  return (
    <>
      {/* subtle outer glow / atmosphere rim */}
      <mesh>
        <sphereGeometry args={[config.radius * 1.015, 64, 64]} />
        <meshBasicMaterial color={config.accent} transparent opacity={0.06} side={2} />
      </mesh>

      <Suspense fallback={<GlobeFallback config={config} />}>
        <TexturedGlobe config={config} />
      </Suspense>
    </>
  );
}
