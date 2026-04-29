<script>
  import { page } from '$app/stores';
  import { getRun } from '$lib/db.js';
  import { onMount } from 'svelte';
  import Map from '$lib/components/Map.svelte';
  import { formatDuration, formatDistance, formatPace, formatDate } from '$lib/utils/formatters.js';
  
  let run = $state(null);
  let loading = $state(true);
  
  onMount(async () => {
    const id = Number($page.params.id);
    run = await getRun(id);
    loading = false;
  });
</script>

<svelte:head>
  <title>Laufdetails - Running Tracker</title>
</svelte:head>

<h1>Laufdetails</h1>

{#if loading}
  <p>Lädt...</p>
{:else if run}
  <div class="detail-card">
    <div class="date">{formatDate(run.date)}</div>
    
    <div class="stats-grid">
      <div class="stat">
        <span class="label">Zeit</span>
        <span class="value">{formatDuration(run.duration)}</span>
      </div>
      <div class="stat">
        <span class="label">Distanz</span>
        <span class="value">{formatDistance(run.distance)} km</span>
      </div>
      <div class="stat">
        <span class="label">Pace</span>
        <span class="value">{formatPace(run.pace)} min/km</span>
      </div>
      <div class="stat">
        <span class="label">Kalorien</span>
        <span class="value">{run.calories || 0} kcal</span>
      </div>
    </div>
    
    {#if run.route && run.route.length > 0}
      <h2>Route</h2>
      <Map route={run.route} center={run.route[0] || [51.5, 10]} />
    {/if}
  </div>
{:else}
  <p>Lauf nicht gefunden.</p>
{/if}

<a href="/history" class="btn-back">Zurück zur Historie</a>

<style>
  h1 { text-align: center; margin: 1rem 0; }
  .detail-card {
    max-width: 600px;
    margin: 0 auto;
    padding: 1rem;
  }
  .date {
    font-size: 1.2rem;
    font-weight: bold;
    text-align: center;
    margin-bottom: 1rem;
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin: 1rem 0;
  }
  .stat {
    text-align: center;
    padding: 1rem;
    background: #f5f5f5;
    border-radius: 8px;
  }
  .label { display: block; color: #666; font-size: 0.9rem; }
  .value { display: block; font-size: 1.2rem; font-weight: bold; }
  h2 { margin: 1rem 0; }
  .btn-back {
    display: block;
    text-align: center;
    margin: 1rem;
    color: #666;
  }
</style>