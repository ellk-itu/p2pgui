<script lang="ts">
	import { resolve } from '$app/paths';
	import type { LayoutProps } from '../$types';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { user } from '#lib/user/index.svelte.ts';

	const loggedIn = $derived(Object.keys(user).length > 0);
	let { children }: LayoutProps = $props();

	onMount(async () => {
		if (!loggedIn) {
			await goto(resolve('/'));
		}
	});
</script>

<div class="flex h-screen w-screen flex-1">
	<nav class="flex h-full flex-col items-center gap-4 bg-base-200 p-4">
		<h1 class="font-bold"><a href={resolve('/')}>People</a></h1>
	</nav>
	<div class="flex-1">
		{@render children()}
	</div>
</div>
