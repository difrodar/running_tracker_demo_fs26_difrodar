import { writable, derived } from 'svelte/store';
import { getAllRuns, saveRun as dbSaveRun, deleteRun as dbDeleteRun } from '$lib/db.js';

function createRunsStore() {
  const { subscribe, set, update } = writable([]);
  
  return {
    subscribe,
    load: async () => {
      const runs = await getAllRuns();
      set(runs);
      return runs;
    },
    add: async (run) => {
      const id = await dbSaveRun(run);
      update(runs => [...runs, { ...run, id }]);
      return id;
    },
    remove: async (id) => {
      await dbDeleteRun(id);
      update(runs => runs.filter(r => r.id !== id));
    }
  };
}

export const runsStore = createRunsStore();

export const statsStore = derived(runsStore, ($runs) => {
  const totalRuns = $runs.length;
  const totalDistance = $runs.reduce((sum, r) => sum + (r.distance || 0), 0);
  const totalTime = $runs.reduce((sum, r) => sum + (r.duration || 0), 0);
  
  let avgPace = 0;
  if (totalDistance > 0 && totalTime > 0) {
    const km = totalDistance / 1000;
    const min = totalTime / 60;
    avgPace = (min / km).toFixed(2);
  }
  
  return { totalRuns, totalDistance, totalTime, avgPace };
});