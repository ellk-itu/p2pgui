<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { onMount } from 'svelte';
	import userSvelte from '#lib/user.svelte.ts';
	import themeSvelte from '#lib/theme.svelte.ts';
	import db from '#lib/db.ts';
	let { children }: LayoutProps = $props();

	onMount(() => {
		userSvelte.init().then(
			() => {},
			() => {}
		);

		themeSvelte.init();
	});

	$effect(() => {
		document.body.setAttribute('data-theme', themeSvelte.currentTheme);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen min-w-screen flex-col">
	{@render children()}
</div>
