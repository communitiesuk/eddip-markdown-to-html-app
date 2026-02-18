<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';

	let { children, data } = $props();

	onMount(async () => {
		if ('noModule' in HTMLScriptElement.prototype) {
			document.body.classList.add('govuk-frontend-supported');
		}
	});
</script>

{@render children()}
