<script lang="ts">
	import { browser } from '$app/environment';
	import Page from '$lib/Page.svelte';

	let { data } = $props();
</script>

{#if browser}
	<Page {data}></Page>
{/if}
