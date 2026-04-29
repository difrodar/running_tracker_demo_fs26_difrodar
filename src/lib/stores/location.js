import { writable } from 'svelte/store';

function createLocationStore() {
  const { subscribe, set, update } = writable({
    isTracking: false,
    isPaused: false,
    currentPosition: null,
    route: [],
    distance: 0,
    duration: 0,
    pace: 0
  });
  
  let watchId = null;
  let timerInterval = null;
  
  return {
    subscribe,
    start: () => {
      update(s => ({ ...s, isTracking: true, isPaused: false }));
    },
    pause: () => {
      update(s => ({ ...s, isPaused: true }));
    },
    resume: () => {
      update(s => ({ ...s, isPaused: false }));
    },
    stop: () => {
      update(s => ({ ...s, isTracking: false, isPaused: false }));
    },
    reset: () => {
      set({
        isTracking: false,
        isPaused: false,
        currentPosition: null,
        route: [],
        distance: 0,
        duration: 0,
        pace: 0
      });
    },
    addPosition: (pos) => {
      update(s => {
        const newRoute = [...s.route, [pos.lat, pos.lon]];
        return { ...s, currentPosition: pos, route: newRoute };
      });
    },
    updateDistance: (dist) => {
      update(s => ({ ...s, distance: dist }));
    },
    updateDuration: (dur) => {
      update(s => ({ ...s, duration: dur }));
    },
    updatePace: (p) => {
      update(s => ({ ...s, pace: p }));
    }
  };
}

export const locationStore = createLocationStore();