// Equirectangular projection: viewBox 0 0 1920 960
export function geoToSVG(lon: number, lat: number) {
  const x = ((lon + 180) / 360) * 1920;
  const y = ((90 - lat) / 180) * 960;
  return { x, y };
}

export const LA = { name: "Los Angeles", lon: -118.25, lat: 34.05 };
export const NY = { name: "New York", lon: -74.01, lat: 40.71 };
export const PARIS = { name: "Paris", lon: 2.35, lat: 48.85 };

export const LA_SVG = geoToSVG(LA.lon, LA.lat);
export const NY_SVG = geoToSVG(NY.lon, NY.lat);
export const PARIS_SVG = geoToSVG(PARIS.lon, PARIS.lat);

// Generate a curved path (great circle approx) between two SVG points
export function curvedPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  curvature = 0.3
): string {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  // Control point offset perpendicular to line, curving upward (north)
  const cpX = midX;
  const cpY = midY - dist * curvature;
  return `M ${from.x} ${from.y} Q ${cpX} ${cpY} ${to.x} ${to.y}`;
}
