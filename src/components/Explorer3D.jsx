import { useState, useMemo, useCallback, Suspense } from 'react';
import { motion } from 'framer-motion';
import PlanetSelector from './PlanetSelector';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';
import GlobeControls from './GlobeControls';
import ObjectPopup from './ObjectPopup';
import ErrorBoundary from './ErrorBoundary';
import Globe from './scene/Globe';
import { missionData, PLANETS, getMissionList, getTypeList } from '../data/missionData';

/**
 * Explorer3D
 * ---------------------------------------------------------------------------
 * The main, self-contained, reusable 3D exploration component for
 * "Abandoned but Not Forgotten" — a real, rotatable Moon/Mars globe with
 * equipment markers glued to their true surface coordinates.
 *
 * INTEGRATION CONTRACT:
 *   <Explorer3D
 *     initialPlanet="Moon" | "Mars"
 *     onObjectSelect={(object) => {...}}  // fired when a marker is clicked
 *     onOpenStory={(object) => {...}}     // fired on "Explore Full Story"
 *   />
 *
 * This component manages its own camera/search/filter state internally but
 * never renders the full story panel itself — that is left to the parent
 * via onOpenStory, exactly like the quick-view popup (ObjectPopup), which
 * it does render, since that's part of the exploration interaction itself.
 * ---------------------------------------------------------------------------
 */
export default function Explorer3D({ onObjectSelect, onOpenStory, initialPlanet = PLANETS.MOON }) {
  const [planet, setPlanet] = useState(initialPlanet);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [missionFilter, setMissionFilter] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [markersVisible, setMarkersVisible] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedObject, setSelectedObject] = useState(null);
  const [resetKey, setResetKey] = useState(0);

  const handlePlanetChange = useCallback((next) => {
    setPlanet(next);
    setTypeFilter('all');
    setMissionFilter('all');
    setSearch('');
    setSelectedObject(null);
    setResetKey((k) => k + 1);
  }, []);

  const typeOptions = useMemo(() => getTypeList(planet), [planet]);
  const missionOptions = useMemo(() => getMissionList(planet), [planet]);

  const filteredObjects = useMemo(() => {
    const term = search.trim().toLowerCase();
    return missionData.filter((obj) => {
      if (obj.planet !== planet) return false;
      if (typeFilter !== 'all' && obj.type !== typeFilter) return false;
      if (missionFilter !== 'all' && obj.mission !== missionFilter) return false;
      if (term && !obj.name.toLowerCase().includes(term) && !obj.mission.toLowerCase().includes(term)) {
        return false;
      }
      return true;
    });
  }, [planet, typeFilter, missionFilter, search]);

  const handleShowAll = useCallback(() => {
    setSearch('');
    setTypeFilter('all');
    setMissionFilter('all');
    setFiltersOpen(false);
  }, []);

  const handleSelect = useCallback(
    (obj) => {
      setSelectedObject(obj);
      onObjectSelect && onObjectSelect(obj);
    },
    [onObjectSelect]
  );

  const handleOpenStory = useCallback(
    (obj) => {
      setSelectedObject(null);
      onOpenStory && onOpenStory(obj);
    },
    [onOpenStory]
  );

  return (
    <div className={`relative w-full h-full flex flex-col ${isFullscreen ? 'fixed inset-0 z-[2000] bg-space-black' : ''}`}>
      {/* Top control bar */}
      <div className="relative z-[1100] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 sm:p-4">
        <PlanetSelector activePlanet={planet} onSelect={handlePlanetChange} />

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex-1 sm:w-64">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <FilterPanel
            isOpen={filtersOpen}
            onToggle={() => setFiltersOpen((o) => !o)}
            typeFilter={typeFilter}
            onTypeFilterChange={setTypeFilter}
            missionFilter={missionFilter}
            onMissionFilterChange={setMissionFilter}
            typeOptions={typeOptions}
            missionOptions={missionOptions}
            onShowAll={handleShowAll}
            resultCount={filteredObjects.length}
          />
        </div>
      </div>

      {/* 3D Globe surface */}
      <motion.div
        key={planet}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex-1 min-h-0 mx-3 sm:mx-4 mb-3 sm:mb-4 rounded-2xl overflow-hidden border border-gold/15 shadow-panel"
      >
        <ErrorBoundary onRetry={() => setResetKey((k) => k + 1)}>
          <Suspense fallback={<GlobeLoading planet={planet} />}>
            <Globe
              key={resetKey}
              planet={planet}
              objects={filteredObjects}
              markersVisible={markersVisible}
              autoRotate={autoRotate}
              selectedId={selectedObject?.id}
              onSelect={handleSelect}
              onOpenStory={handleOpenStory}
            />
          </Suspense>
        </ErrorBoundary>

        <GlobeControls
          autoRotate={autoRotate}
          onToggleAutoRotate={() => setAutoRotate((v) => !v)}
          markersVisible={markersVisible}
          onToggleMarkers={() => setMarkersVisible((v) => !v)}
          onResetView={() => setResetKey((k) => k + 1)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((f) => !f)}
        />

        <ObjectPopup object={selectedObject} onClose={() => setSelectedObject(null)} onOpenStory={handleOpenStory} />

        <div className="absolute top-4 left-4 z-[900] text-[10px] text-slate-500 glass-panel px-2.5 py-1 rounded-md pointer-events-none">
          Drag to orbit · Scroll to zoom
        </div>

        {filteredObjects.length === 0 && (
          <div className="absolute inset-x-0 top-20 flex items-center justify-center pointer-events-none z-[900]">
            <div className="glass-panel px-5 py-3 rounded-xl text-sm text-slate-300">
              No equipment matches your filters on {planet}.
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function GlobeLoading({ planet }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-space-black">
      <div className="loader-ring w-10 h-10" />
      <p className="text-xs text-gold/80 font-display tracking-widest">
        Loading {planet} surface imagery…
      </p>
    </div>
  );
}
