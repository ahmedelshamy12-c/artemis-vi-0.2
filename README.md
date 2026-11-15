# Abandoned but Not Forgotten — 3D Edition 🌕🔴

A real, rotatable **3D globe** of the Moon and Mars for the NASA Space Apps
Challenge. Drag to orbit the planet, scroll to zoom, click a glowing marker
to see what humanity left behind — all floating in a starfield with a
stylized solar system drifting in the background.

Built with **React + Vite, Three.js (via React Three Fiber + drei), Tailwind
CSS, and Framer Motion.**

This is the upgraded, "luxurious" version of the project — a true 3D sphere
you orbit around, rather than a flat 2D map.

---

## 1. Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). The first load
streams real NASA-derived surface textures from the internet, so you'll need
a working connection the first time (textures are cached by the browser
after that).

```bash
npm run build
npm run preview
```

---

## 1.5. Site structure

The app is now a small multi-page site (via `react-router-dom`):

- **/** — Home / landing page with the logo and a "Launch Explorer" button
- **/about** — project description, the team, and where the data/sources come from
- **/contact** — a contact form (front-end only for now — see note in `src/pages/Contact.jsx`)
- **/explore** — the full 3D Moon/Mars explorer (this is the original app)

### Adding the real logo
Drop your logo image into the `public/` folder and name it exactly `logo.png`.
`src/components/Logo.jsx` looks for it automatically — no other code needs
to change. Until that file exists, a simple placeholder mark is shown
instead so the layout never looks broken.

---

## 2. Controls

- **Drag** — orbit the camera around the planet
- **Scroll / pinch** — zoom in and out
- **Click a glowing marker** — opens a quick-view card
- **"Explore Full Story"** — opens the full mission panel
- Bottom-right buttons: reset view, pause/resume rotation, show/hide
  markers, fullscreen

---

## 3. What's inside

```
src/
  data/
    missionData.js       ← single source of truth for every mapped object
    planetConfig.js        ← surface textures, globe radius, decorative backdrop config
  utils/
    sphereCoords.js         ← lat/lon → 3D position math
  components/
    scene/
      Globe.jsx              ← Canvas, camera, lighting, OrbitControls, rotation
      PlanetSphere.jsx         ← the textured Moon/Mars mesh
      SurfaceMarker.jsx         ← glowing marker glued to true surface coordinates
      SolarSystemBackdrop.jsx    ← starfield + decorative distant solar system
    PlanetSelector.jsx    ← Moon / Mars mode switch
    SearchBar.jsx          ← free-text search
    FilterPanel.jsx         ← type / mission filters
    GlobeControls.jsx        ← reset / rotate / markers / fullscreen buttons
    ObjectPopup.jsx            ← quick-view card on marker click
    ObjectDetailsCard.jsx       ← full mission story slide-in panel
    Explorer3D.jsx                ← ⭐ the main, reusable exported component
  App.jsx                 ← demo shell showing how to wire everything together
```

---

## 4. Imagery & accuracy — what's real and what's decorative

**Real and scientifically sourced:**
- The Moon and Mars **surface textures** are equirectangular maps built from
  NASA source data (Moon: Clementine/USGS, served via the official Three.js
  project's example assets; Mars: Viking MDIM color mosaic, NASA/JPL/USGS).
  Both are hosted on `raw.githubusercontent.com` / `gist.githubusercontent.com`,
  which send proper CORS headers — required for a cross-origin image to be
  used as a WebGL texture. (If you swap in your own texture URLs, make sure
  the host sends `Access-Control-Allow-Origin`, or textures will silently
  fail to load — see "Troubleshooting" below.)
- Every **marker position** is a real lat/lon from `missionData.js`, each
  tagged `confirmed` or `approximate` coordinate accuracy and linked to its
  official NASA/JPL/USGS source.

**Decorative only (clearly not scientific):**
- The distant "solar system" behind the main globe (sun + a handful of
  orbiting planets in `SolarSystemBackdrop.jsx`) uses made-up colors, sizes,
  distances, and orbital speeds purely for atmosphere. It is **not** a
  positionally accurate simulation of the solar system, and is kept visually
  separated (far behind, smaller, softly lit) so it's never confused with
  the real, data-driven Moon/Mars globe in the foreground.

If the real surface texture fails to load (e.g. no internet on first run),
the globe falls back to a plain wireframe sphere in the planet's accent
color — intentionally un-photorealistic, so it's never mistaken for real
imagery.

---

## 5. Data accuracy

Same dataset and conventions as the original 2D version: see
`src/data/missionData.js`. Each object is tagged
`coordinateAccuracy: 'confirmed' | 'approximate'`, and this is always shown
to the user in both the quick popup and the full story panel.

### Adding new equipment

Append an object to the `missionData` array — no other file needs to change.
Markers, search, and filters all read from this array automatically, and a
new marker's 3D position is computed automatically from its lat/lon.

---

## 6. Integrating `Explorer3D` into the rest of the project

```jsx
import Explorer3D from './components/Explorer3D';

function YourPage() {
  return (
    <Explorer3D
      initialPlanet="Moon" // or "Mars"
      onObjectSelect={(object) => {
        // fired whenever a marker is clicked
      }}
      onOpenStory={(object) => {
        // fired when the user clicks "Explore Full Story"
        // render your own story UI, or reuse <ObjectDetailsCard />
      }}
    />
  );
}
```

`src/App.jsx` is a working example: it renders `<ObjectDetailsCard />` as
the full-story panel in response to `onOpenStory`.

---

## 7. Attribution

- Lunar surface texture: NASA Clementine/USGS data, via the
  [Three.js](https://threejs.org/) project's official example assets
- Martian surface texture: NASA/JPL/USGS Viking MDIM color mosaic
- Mission photos: NASA / NASA JPL public image galleries (linked per object)
- 3D engine: [Three.js](https://threejs.org/) via
  [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) &
  [drei](https://github.com/pmndrs/drei)

---

## 8. Troubleshooting

**Globe panel shows "The 3D surface couldn't load" / page went blank on
first run:**
This almost always means a texture failed to load — most commonly because
either (a) there's no internet connection, or (b) a texture URL was changed
to a host that doesn't send CORS headers. Browsers block WebGL from reading
a cross-origin image unless the server explicitly allows it, and you'll see
a `CORS policy` error in the browser console (F12 → Console) naming the
blocked URL. An `ErrorBoundary` around the globe catches this so the rest of
the app keeps working — click **Try Again** once your connection is back, or
swap in a texture host that sends `Access-Control-Allow-Origin` (GitHub's
`raw.githubusercontent.com` and `gist.githubusercontent.com` both do).

**`npm install` / `npm run dev` fails with a PowerShell "running scripts is
disabled" error (Windows):**
Use a Command Prompt terminal in VS Code instead of PowerShell (click the
dropdown arrow next to the `+` in the Terminal panel), or run
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` once
in PowerShell.

---

## 9. Known limitations

- First load requires internet access to stream the ~2K surface textures.
- The decorative background solar system is stylized, not to scale, and not
  positionally accurate (see section 4) — by design.
- `Curiosity` and `Perseverance` are still active missions, included only so
  their historic landing sites appear on the globe; their `status` field
  makes this explicit.
