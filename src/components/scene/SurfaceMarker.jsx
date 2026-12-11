import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { latLonToVector3 } from '../../utils/sphereCoords';

const TYPE_COLORS = {
  Rover: '#6fe3ff',
  Lander: '#ff8a4c',
  'Descent Stage': '#f0d8a8',
  'Surface Equipment': '#b28cf0',
};

/**
 * SurfaceMarker
 * A small glowing beacon placed at an object's true lat/lon on the sphere
 * surface, with a billboarded label and an HTML popup that appears on
 * click. Rendered as a CHILD of the planet's rotating group, so it turns
 * with the surface and always stays glued to the correct coordinate.
 */
export default function SurfaceMarker({ object, radius, isSelected, onSelect, onOpenStory }) {
  const position = latLonToVector3(object.latitude, object.longitude, radius, 0.02);
  const color = TYPE_COLORS[object.type] || '#4fb6ff';
  const coreRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (coreRef.current) {
      const t = clock.getElapsedTime();
      const pulse = 1 + Math.sin(t * 3) * 0.18;
      coreRef.current.scale.setScalar(pulse * (hovered || isSelected ? 1.6 : 1));
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={coreRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(object);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>

      {/* glow halo */}
      <mesh>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} toneMapped={false} />
      </mesh>

      {(hovered || isSelected) && (
        <Html distanceFactor={6} center style={{ pointerEvents: 'none' }}>
          <div
            className="px-2 py-1 rounded-md text-[11px] whitespace-nowrap font-display tracking-wide glass-panel-accent shadow-panel"
            style={{ color, transform: 'translateY(-26px)' }}
          >
            {object.name}
          </div>
        </Html>
      )}
    </group>
  );
}
