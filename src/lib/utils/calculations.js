/**
 * Berechnet Pace in min/km
 */
export function calculatePace(distanceMeters, durationSeconds) {
  if (distanceMeters === 0) return 0;
  const km = distanceMeters / 1000;
  const min = durationSeconds / 60;
  return (min / km).toFixed(2);
}

/**
 * Berechnet verbrannte Kalorien (grob)
 * Gewicht: Standard 70kg
 */
export function calculateCalories(distanceMeters, durationSeconds, weight = 70) {
  const hours = durationSeconds / 3600;
  const met = 9.8; // Laufen ca. 9.8 MET
  return Math.round(met * weight * hours);
}

/**
 * Berechnet Distanz zwischen zwei GPS-Koordinaten (Haversine)
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Erdradius in Metern
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;
  
  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
}