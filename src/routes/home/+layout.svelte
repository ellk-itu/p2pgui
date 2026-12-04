<script lang="ts">
	import userSvelte from '#lib/user.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { LayoutProps } from '../$types';

	let { children }: LayoutProps = $props();

	$effect(() => {
		if (userSvelte.loggedIn === false) {
			goto(resolve('/')).then(
				() => {},
				() => {}
			);
		}
	});
</script>

<div class="flex h-screen w-screen flex-1">
	<nav class="flex flex-col items-center bg-base-200 p-4">
		<span class="">
			<a href={resolve('/')} class="flex items-center gap-2">
				<span class="icon-[solar--hand-shake-bold] h-8 w-8 text-primary"> </span>
				<h1 class="inline font-bold">People</h1>
			</a>
		</span>
		<div class="divider"></div>
		<div class="flex-1"></div>
		<div class="divider"></div>
		<div class="">
			<a
				class="btn icon-[solar--settings-linear] h-8 w-8"
				aria-label="goto settings"
				href={resolve('home/settings')}
			></a>
		</div>
	</nav>
	<div class="flex-1">
		{@render children()}
	</div>
</div>
