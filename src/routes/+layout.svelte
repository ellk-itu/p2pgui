<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';
	import { getUser, user } from '#lib/user/index.svelte.ts';
	import { onMount } from 'svelte';
	let { children }: LayoutProps = $props();
	const hideNav = $derived(Object.keys(user).length !== 0);

	onMount(async () => {
		try {
			await getUser();
		} catch (e) {
			return e;
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="flex w-screen items-center gap-4 bg-base-200 p-4" hidden={hideNav}>
	<h1 class="flex-1 font-bold"><a href={resolve('/')}>People</a></h1>
	<a href={resolve('/login')} class="btn btn-ghost">Login</a>
	<a href={resolve('/register')} class="btn btn-primary">Register</a>
</nav>
<div class="flex min-h-screen min-w-screen flex-col items-center justify-center">
	{@render children()}
</div>
