<script lang="ts">
	import type { PageProps } from './$types';
	let { params }: PageProps = $props();
	const id = $derived(params.id);
</script>
