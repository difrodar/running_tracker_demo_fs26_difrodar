<script>
  let { seconds = 0, isRunning = false } = $props();
  
  let display = $derived(formatTime(seconds));
  
  function formatTime(secs) {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
</script>

<div class="timer" class:running={isRunning}>
  <span class="time">{display}</span>
</div>

<style>
  .timer {
    font-size: 3rem;
    font-family: monospace;
    text-align: center;
    padding: 1rem;
  }
  .running {
    color: #22c55e;
  }
</style>