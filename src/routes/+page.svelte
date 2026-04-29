<script>
  import StatsDisplay from '$lib/components/StatsDisplay.svelte';
  import RunCard from '$lib/components/RunCard.svelte';
  import { statsStore, runsStore } from '$lib/stores/runs.js';
  import { onMount } from 'svelte';
  
  let stats = $derived($statsStore);
  let runs = $derived($runsStore);
  
  onMount(() => {
    runsStore.load();
  });
</script>

<svelte:head>
  <title>Running Tracker</title>
</svelte:head>

<h1>Running Tracker</h1>

<StatsDisplay 
  totalRuns={stats.totalRuns} 
  totalDistance={(stats.totalDistance / 1000).toFixed(1)}
  totalTime={Math.round(stats.totalTime / 60)}
  avgPace={stats.avgPace}
/>

<h2>Letzte Läufe</h2>
{#if runs.length > 0}
  <div class="runs-list">
    {#each runs.slice(-5).reverse() as run (run.id)}
      <RunCard {run} />
    {/each}
  </div>
{:else}
  <p>Noch keine Läufe getrackt. Starte deinen ersten Lauf!</p>
{/if}

<a href="/track" class="btn-primary">Neuer Lauf</a>
<a href="/history" class="btn-secondary">Zur Historie</a>

<style>
  h1 { text-align: center; margin: 1rem 0; }
  h2 { margin: 1.5rem 0 1rem; }
  .runs-list { margin-bottom: 1rem; }
  .btn-primary, .btn-secondary {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    margin: 0.5rem;
    border-radius: 8px;
    text-decoration: none;
    font-weight: bold;
  }
  .btn-primary {
    background: #22c55e;
    color: white;
  }
  .btn-secondary {
    background: #f5f5f5;
    color: #333;
  }
</style>
