<script lang="ts">
	import themeSvelte, { themeOptions } from '#lib/theme.svelte.ts';
</script>

<div class="card bg-base-200 p-4">
	<h1 class="text-lg font-bold">Appearance</h1>
	<fieldset class="fieldset">
		<legend class="fieldset-legend">Page title</legend>

		<select
			class="select"
			onchange={(e) => {
				themeSvelte.currentTheme = e.currentTarget.value as typeof themeSvelte.currentTheme;
			}}
		>
			{#each themeOptions as option (option)}
				<option selected={themeSvelte.currentTheme === option}>{option}</option>
			{/each}
		</select>
		<p class="label">You can edit page title later on from settings</p>
	</fieldset>
	<button class="btn self-end btn-error"> Logout </button>
</div>
