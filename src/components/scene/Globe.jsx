import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import PlanetSphere from './PlanetSphere';
import SurfaceMarker from './SurfaceMarker';
import SolarSystemBackdrop from './SolarSystemBackdrop';
import { PLANET_CONFIG } from '../../data/planetConfig';

/**
 * RotatingGroup
 * Spins the planet surface AND its markers together as one rigid body, so
 * every marker stays glued to its true coordinate as the world turns —
 * exactly like a real globe.
 */
function RotatingGroup({ config, autoRotate, children }) {
  const groupRef = useRef();
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += config.rotationSpeed * (delta * 60);
    }
  });
  return <group ref={groupRef}>{children}</group>;
}

/**
 * Globe
 * The full interactive 3D scene: a real, textured, rotatable Moon/Mars you
 * can freely orbit around and zoom into with the mouse/touch (via
 * OrbitControls), equipment markers glued to true surface coordinates, a
 * dense starfield, and a decorative solar system drifting in the distance.
 */
export default function Globe({
  planet,
  objects,
  markersVisible,
  autoRotate,
  selectedId,
  onSelect,
  onOpenStory,
}) {
  const config = PLANET_CONFIG[planet];

  return (
    <Canvas
      camera={{ position: [0, 1.4, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#03040a']} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[6, 3, 5]} intensity={1.6} color="#fff3dc" />
      <directionalLight position={[-6, -2, -4]} intensity={0.25} color={config.accent} />

      <SolarSystemBackdrop />

      <RotatingGroup config={config} autoRotate={autoRotate}>
        <PlanetSphere config={config} />
        {markersVisible &&
          objects.map((obj) => (
            <SurfaceMarker
              key={obj.id}
              object={obj}
              radius={config.radius}
              isSelected={selectedId === obj.id}
              onSelect={onSelect}
              onOpenStory={onOpenStory}
            />
          ))}
      </RotatingGroup>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={14}
        rotateSpeed={0.5}
        zoomSpeed={0.7}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
