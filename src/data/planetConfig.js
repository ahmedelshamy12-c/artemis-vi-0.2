/**
 * planetConfig.js
 * ---------------------------------------------------------------------------
 * Configuration for each 3D planetary globe: real NASA-derived surface
 * textures, physical globe radius (arbitrary 3D scene units, not to real
 * scale), and default camera distance.
 *
 * Textures are equirectangular (2:1) maps hosted on raw.githubusercontent.com
 * and gist.githubusercontent.com — both send proper CORS headers
 * (Access-Control-Allow-Origin: *), which WebGL requires to upload a
 * cross-origin image as a texture. (The original solarsystemscope.com
 * source does NOT send that header, which is why textures must come from a
 * CORS-enabled host here.)
 *
 * Moon texture: the Moon map shipped with the official Three.js examples
 * (mrdoob/three.js), itself built from NASA Clementine/USGS data.
 * Mars texture: a Viking MDIM color mosaic (NASA/JPL/USGS), re-hosted as a
 * public gist.
 * ---------------------------------------------------------------------------
 */

export const PLANET_CONFIG = {
  Moon: {
    label: 'Moon',
    textureUrl:
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg',
    radius: 2,
    rotationSpeed: 0.00035,
    accent: '#4fb6ff',
    attribution: 'Lunar surface texture derived from NASA Clementine/USGS data (via the Three.js project)',
  },
  Mars: {
    label: 'Mars',
    textureUrl:
      'https://gist.githubusercontent.com/Fil/358e889380bfc9d8e4871cc9dc338cf9/raw/745cff357604fd7780b6efafec56dd7455a4a8d3/Mars_Viking_MDIM21_ClrMosaic_global_1024.jpg',
    radius: 2,
    rotationSpeed: 0.0004,
    accent: '#ff8a4c',
    attribution: 'Martian surface texture: NASA/JPL/USGS Viking MDIM color mosaic',
  },
};

// Decorative background bodies (not to scale / not positionally accurate)
// used purely to make the solar system feel present behind the main globe.
export const BACKDROP_PLANETS = [
  { name: 'Mercury', color: '#9c9490', size: 0.14, orbitRadius: 9, speed: 0.19 },
  { name: 'Venus', color: '#e3c08b', size: 0.22, orbitRadius: 12, speed: 0.14 },
  { name: 'Earth', color: '#3f7fd1', size: 0.23, orbitRadius: 15.5, speed: 0.11 },
  { name: 'Jupiter', color: '#d7a46b', size: 0.62, orbitRadius: 24, speed: 0.045 },
  { name: 'Saturn', color: '#e8cf9a', size: 0.52, orbitRadius: 29, speed: 0.032 },
];
