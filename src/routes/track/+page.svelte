<script>
  import Timer from '$lib/components/Timer.svelte';
  import Map from '$lib/components/Map.svelte';
  import { locationStore } from '$lib/stores/location.js';
  import { runsStore } from '$lib/stores/runs.js';
  import { calculatePace, calculateCalories } from '$lib/utils/calculations.js';
  
  let location = $derived($locationStore);
  let isTracking = $state(false);
  let isPaused = $state(false);
  let elapsed = $state(0);
  let distance = $state(0);
  let timerInterval = null;
  let isRunning = $derived(isTracking && !isPaused);
  
  function start() {
    isTracking = true;
    elapsed = 0;
    distance = 0;
    locationStore.start();
    
    timerInterval = setInterval(() => {
      if (!isPaused) {
        elapsed++;
        locationStore.updateDuration(elapsed);
        
        if (distance > 0) {
          const pace = calculatePace(distance, elapsed);
          locationStore.updatePace(pace);
        }
      }
    }, 1000);
  }
  
  function pause() {
    isPaused = true;
    locationStore.pause();
  }
  
  function resume() {
    isPaused = false;
    locationStore.resume();
  }
  
  async function stop() {
    clearInterval(timerInterval);
    isTracking = false;
    locationStore.stop();
    
    if (distance > 0) {
      const pace = calculatePace(distance, elapsed);
      const calories = calculateCalories(distance, elapsed);
      
      await runsStore.add({
        date: new Date().toISOString(),
        duration: elapsed,
        distance: distance,
        pace: pace,
        calories: calories,
        route: location.route
      });
    }
    
    locationStore.reset();
    elapsed = 0;
    distance = 0;
  }
</script>

<svelte:head>
  <title>Track Lauf - Running Tracker</title>
</svelte:head>

<h1>Lauf starten</h1>

<Timer seconds={elapsed} isRunning={isRunning} />

<div class="stats">
  <div class="stat">
    <span class="label">Distanz</span>
    <span class="value">{(distance / 1000).toFixed(2)} km</span>
  </div>
  <div class="stat">
    <span class="label">Pace</span>
    <span class="value">{distance > 0 ? calculatePace(distance, elapsed) : '--'} min/km</span>
  </div>
</div>

<Map route={location.route} />

<div class="controls">
  {#if !isTracking}
    <button class="btn-start" onclick={start}>Start</button>
  {:else if isPaused}
    <button class="btn-resume" onclick={resume}>Weiter</button>
    <button class="btn-stop" onclick={stop}>Stopp</button>
  {:else}
    <button class="btn-pause" onclick={pause}>Pause</button>
    <button class="btn-stop" onclick={stop}>Stopp</button>
  {/if}
</div>

<a href="/" class="btn-back">Zurück</a>

<style>
  h1 { text-align: center; margin: 1rem 0; }
  .stats {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin: 1rem 0;
  }
  .stat { text-align: center; }
  .label { display: block; color: #666; }
  .value { font-size: 1.5rem; font-weight: bold; }
  .controls {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin: 1rem 0;
  }
  button {
    padding: 1rem 2rem;
    font-size: 1.2rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }
  .btn-start { background: #22c55e; color: white; }
  .btn-pause { background: #f59e0b; color: white; }
  .btn-resume { background: #22c55e; color: white; }
  .btn-stop { background: #ef4444; color: white; }
  .btn-back {
    display: block;
    text-align: center;
    margin: 1rem;
    color: #666;
  }
</style>