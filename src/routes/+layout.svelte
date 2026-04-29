<script>
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
</svelte:head>

<nav>
	<a href="/">🏃 Tracker</a>
	<a href="/track">Start</a>
	<a href="/history">Historie</a>
</nav>

<main>
	{@render children()}
</main>

<style>
	:global(body) {
		margin: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}
	nav {
		display: flex;
		justify-content: center;
		gap: 1rem;
		padding: 1rem;
		background: #f5f5f5;
		border-bottom: 1px solid #ddd;
	}
	nav a {
		text-decoration: none;
		color: #333;
		padding: 0.5rem 1rem;
		border-radius: 4px;
	}
	nav a:hover {
		background: #e5e5e5;
	}
	main {
		max-width: 800px;
		margin: 0 auto;
		padding: 0 1rem;
	}
</style>
