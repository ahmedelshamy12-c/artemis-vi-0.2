/**
 * sphereCoords.js
 * Converts a planetographic (latitude, longitude) pair into a 3D position
 * on the surface of a sphere of the given radius, using the standard
 * equirectangular-texture convention (matches Three.js SphereGeometry's
 * default UV unwrap), so markers line up correctly with the surface texture.
 *
 * latitude:  degrees, -90 (south pole) to +90 (north pole)
 * longitude: degrees, -180 to +180 (east-positive)
 */
export function latLonToVector3(lat, lon, radius, heightOffset = 0) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const r = radius + heightOffset;

  const x = -r * Math.sin(phi) * Math.cos(theta);
  const y = r * Math.cos(phi);
  const z = r * Math.sin(phi) * Math.sin(theta);

  return [x, y, z];
}
