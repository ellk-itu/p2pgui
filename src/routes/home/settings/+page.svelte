<script lang="ts">
	import userSvelte from '#lib/user.svelte.ts';
	import ThemeCard from './components/themeCard.svelte';
</script>

<div class="flex flex-col gap-4 p-8">
	<div class="card bg-base-200 p-4">
		<h1 class="text-lg font-bold">User Detail</h1>
		<ul class="list">
			<li class="list-row items-center">
				<span class="opacity-80">Email:</span><span>
					{userSvelte.user?.email}
				</span>
			</li>
			<li class="list-row items-center">
				<span class="opacity-80">Id:</span><span>
					{userSvelte.user?.id}
				</span>
			</li>
		</ul>
		<button
			class="btn self-end btn-error"
			onclick={() => {
				userSvelte.logout();
			}}
		>
			Logout
		</button>
	</div>
	<ThemeCard></ThemeCard>
</div>
