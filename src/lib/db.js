import { openDB } from 'idb';

const DB_NAME = 'running-tracker';
const DB_VERSION = 1;
const STORE_NAME = 'runs';

let dbPromise = null;

async function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
          store.createIndex('date', 'date');
        }
      }
    });
  }
  return dbPromise;
}

export async function saveRun(run) {
  const db = await getDB();
  return db.add(STORE_NAME, {
    ...run,
    createdAt: new Date().toISOString()
  });
}

export async function getAllRuns() {
  const db = await getDB();
  return db.getAll(STORE_NAME);
}

export async function getRun(id) {
  const db = await getDB();
  return db.get(STORE_NAME, id);
}

export async function deleteRun(id) {
  const db = await getDB();
  return db.delete(STORE_NAME, id);
}

export async function getStats() {
  const runs = await getAllRuns();
  const totalRuns = runs.length;
  const totalDistance = runs.reduce((sum, r) => sum + (r.distance || 0), 0);
  const totalTime = runs.reduce((sum, r) => sum + (r.duration || 0), 0);
  
  let avgPace = 0;
  if (totalDistance > 0 && totalTime > 0) {
    const km = totalDistance / 1000;
    const min = totalTime / 60;
    avgPace = (min / km).toFixed(2);
  }
  
  return { totalRuns, totalDistance, totalTime, avgPace };
}