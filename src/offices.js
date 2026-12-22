// Offices shown on a guide (PB-17): which offices handle a step, a map pin and directions.

export const placesFor = (stepId, list) => list.filter((p) => (p.steps || []).includes(stepId));

const COORDS = /^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/;

// An OpenStreetMap map with a marker on the office. Loaded only when the student asks for it,
// so nothing is requested from OpenStreetMap otherwise. Offices known only by address get no pin.
export function pinUrl(map) {
  const m = COORDS.exec(map);
  if (!m) return null;
  const [lat, lon] = [Number(m[1]), Number(m[2])];
  const bbox = [lon - 0.004, lat - 0.002, lon + 0.004, lat + 0.002].map((n) => n.toFixed(6)).join(',');
  return `https://www.openstreetmap.org/export/embed.html?${new URLSearchParams({ bbox, layer: 'mapnik', marker: `${lat},${lon}` })}`;
}

export const directionsUrl = (map) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(map)}`;
