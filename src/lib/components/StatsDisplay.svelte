<script>
  let { totalRuns = 0, totalDistance = 0, totalTime = 0, avgPace = 0 } = $props();
</script>

<div class="stats-display">
  <div class="stat">
    <span class="label">Läufe</span>
    <span class="value">{totalRuns}</span>
  </div>
  <div class="stat">
    <span class="label">Distanz</span>
    <span class="value">{totalDistance}km</span>
  </div>
  <div class="stat">
    <span class="label">Zeit</span>
    <span class="value">{totalTime}min</span>
  </div>
  <div class="stat">
    <span class="label">Ø Pace</span>
    <span class="value">{avgPace}min/km</span>
  </div>
</div>

<style>
  .stats-display {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    padding: 1rem;
  }
  .stat {
    text-align: center;
    padding: 1rem;
    background: #f5f5f5;
    border-radius: 8px;
  }
  .label {
    display: block;
    font-size: 0.8rem;
    color: #666;
  }
  .value {
    display: block;
    font-size: 1.5rem;
    font-weight: bold;
  }
</style>