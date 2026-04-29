<script>
  import RunCard from '$lib/components/RunCard.svelte';
  import { runsStore } from '$lib/stores/runs.js';
  import { onMount } from 'svelte';
  
  let runs = $derived($runsStore);
  
  onMount(() => {
    runsStore.load();
  });
</script>

<svelte:head>
  <title>Historie - Running Tracker</title>
</svelte:head>

<h1>Laufhistorie</h1>

{#if runs.length > 0}
  <div class="runs-list">
    {#each runs.slice().reverse() as run (run.id)}
      <RunCard {run} />
    {/each}
  </div>
{:else}
  <p>Noch keine Läufe vorhanden.</p>
{/if}

<a href="/" class="btn-back">Zurück zum Dashboard</a>

<style>
  h1 { text-align: center; margin: 1rem 0; }
  .btn-back {
    display: block;
    text-align: center;
    margin: 1rem;
    color: #666;
  }
</style>