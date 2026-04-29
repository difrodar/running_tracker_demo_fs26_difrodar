<script>
  let { run = null } = $props();
</script>

<div class="run-card">
  {#if run}
    <div class="date">{new Date(run.date).toLocaleDateString()}</div>
    <div class="stats">
      <span>⏱️ {run.duration}s</span>
      <span>📏 {run.distance}m</span>
      <span>⚡ {run.pace}min/km</span>
    </div>
  {:else}
    <p>Keine Laufdaten verfügbar</p>
  {/if}
</div>

<style>
  .run-card {
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    margin: 0.5rem 0;
  }
  .stats {
    display: flex;
    gap: 1rem;
    margin-top: 0.5rem;
  }
</style>