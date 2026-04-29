/**
 * Formatiert Sekunden zu HH:MM:SS
 */
export function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

/**
 * Formatiert Distanz (m) zu km
 */
export function formatDistance(meters) {
  return (meters / 1000).toFixed(2);
}

/**
 * Formatiert Pace (min/km) zu String
 */
export function formatPace(pace) {
  if (!pace || pace === 0) return '--:--';
  const min = Math.floor(pace);
  const sec = Math.round((pace - min) * 60);
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

/**
 * Formatiert Datum zu deutschem Format
 */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}