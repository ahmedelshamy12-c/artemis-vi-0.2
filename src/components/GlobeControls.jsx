/**
 * GlobeControls
 * Plain HTML overlay (not inside the Canvas) with zoom hints, auto-rotate
 * toggle, marker visibility toggle, reset-view, and fullscreen — styled to
 * match the rest of the dashboard. Camera zoom/orbit itself is handled by
 * drei's OrbitControls inside the Canvas (drag to orbit, scroll/pinch to
 * zoom); the buttons here control scene-level state and nudge the camera.
 */
export default function GlobeControls({
  autoRotate,
  onToggleAutoRotate,
  markersVisible,
  onToggleMarkers,
  onResetView,
  isFullscreen,
  onToggleFullscreen,
}) {
  const btnClass =
    'w-10 h-10 flex items-center justify-center rounded-lg glass-panel text-gold hover:bg-gold/15 hover:text-gold-light transition shadow-panel text-base';

  return (
    <div className="absolute bottom-6 right-4 z-[1000] flex flex-col gap-2">
      <button
        onClick={onResetView}
        aria-label="Reset view"
        title="Reset view"
        className={btnClass}
      >
        ⟲
      </button>
      <button
        onClick={onToggleAutoRotate}
        aria-label="Toggle auto-rotate"
        title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
        className={`${btnClass} ${!autoRotate ? 'opacity-50' : ''}`}
      >
        {autoRotate ? '⏸' : '▶'}
      </button>
      <button
        onClick={onToggleMarkers}
        aria-label="Toggle markers"
        title={markersVisible ? 'Hide markers' : 'Show markers'}
        className={`${btnClass} ${!markersVisible ? 'opacity-50' : ''}`}
      >
        📍
      </button>
      <button
        onClick={onToggleFullscreen}
        aria-label="Toggle fullscreen"
        title="Full-screen"
        className={btnClass}
      >
        {isFullscreen ? '⤢' : '⛶'}
      </button>
    </div>
  );
}
