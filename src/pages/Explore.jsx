import { useState } from 'react';
import Explorer3D from '../components/Explorer3D';
import ObjectDetailsCard from '../components/ObjectDetailsCard';

export default function Explore() {
  const [storyObject, setStoryObject] = useState(null);

  return (
    <div className="relative w-full h-full overflow-hidden bg-space-black">
      <Explorer3D
        initialPlanet="Moon"
        onObjectSelect={() => {}}
        onOpenStory={(obj) => setStoryObject(obj)}
      />
      <ObjectDetailsCard object={storyObject} onClose={() => setStoryObject(null)} />
    </div>
  );
}
