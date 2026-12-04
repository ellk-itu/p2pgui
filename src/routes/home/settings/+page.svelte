<script lang="ts">
	import themeSvelte, { themeOptions } from '#lib/theme.svelte.ts';
	import userSvelte from '#lib/user.svelte.ts';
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
	<div class="card bg-base-200 p-4">
		<h1 class="text-lg font-bold">Appearance</h1>
		<fieldset class="fieldset">
			<legend class="fieldset-legend">Page title</legend>

			<select
				class="select"
				onchange={(e) => {
					console.log(e.currentTarget.value);
					themeSvelte.currentTheme = e.currentTarget.value as typeof themeSvelte.currentTheme;
				}}
			>
				{#each themeOptions as option (option)}
					<option selected={themeSvelte.currentTheme === option}>{option}</option>
				{/each}
			</select>
			<p class="label">You can edit page title later on from settings</p>
		</fieldset>
		<button
			class="btn self-end btn-error"
			onclick={() => {
				userSvelte.logout();
			}}
		>
			Logout
		</button>
	</div>
</div>
