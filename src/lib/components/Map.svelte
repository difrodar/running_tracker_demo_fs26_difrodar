<script>
  import { onMount } from 'svelte';
  
  let { route = [], center = [51.5, 10] } = $props();
  let mapContainer;
  let map;
  let L;
  
  onMount(async () => {
    const leaflet = await import('leaflet');
    L = leaflet.default;
    
    map = L.map(mapContainer).setView(center, 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);
    
    if (route.length > 0) {
      L.polyline(route, { color: 'blue' }).addTo(map);
    }
  });
</script>

<div class="map" bind:this={mapContainer}></div>

<style>
  .map {
    width: 100%;
    height: 300px;
    border-radius: 8px;
  }
  :global(.leaflet-container) {
    border-radius: 8px;
  }
</style>