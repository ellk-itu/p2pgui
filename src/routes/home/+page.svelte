<script lang="ts">
	import userSvelte from '#lib/user.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const handleConversation = async () => {
		await goto(resolve('/chat'));
	};
</script>

<div class="grid h-full grid-cols-10 grid-rows-10 gap-4 p-8">
	<div class="card col-span-7 row-span-2 bg-base-200 p-4">
		<h1 class="text-lg font-bold">This is you!</h1>
		<p class="text-xs">
			{userSvelte.user?.id}
			<button
				class="icon-[solar--copy-linear] link"
				onclick={() => navigator.clipboard.writeText(userSvelte.user?.id || '')}
				aria-label="copy to clipboard"
			></button>
		</p>
	</div>
	<div class="card col-span-7 row-span-2 bg-base-200 p-4">
		<fieldset class="fieldset items-center">
			<legend class="fieldset-legend">userId</legend>
			<input type="text" class="input" />
			<button class="btn btn-primary">Start A New Conversation</button>
		</fieldset>
	</div>
</div>
