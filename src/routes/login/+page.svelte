<script lang="ts">
	import { login, user } from '#lib/user/index.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';

	const loggedIn = $derived(Object.keys(user).length > 0);

	let email = $state('');
	let password = $state('');
	let showPassword = $state(false);

	const handleLogin = async () => {
		try {
			await login({ email, password });
			await goto(resolve('/home'));
		} catch (e) {
			console.error(e);
		}
	};

	onMount(async () => {
		if (loggedIn) {
			await goto(resolve('/home'));
		}
	});
</script>

<div class="card w-full max-w-prose gap-6 bg-base-200 p-8">
	<div class="flex w-full gap-4">
		<h1 class="font-bold">Login</h1>
		<p class="label flex-1 justify-end text-right text-sm">
			New Here? Register <a class="link link-primary" href={resolve('/register')}>here</a>
		</p>
	</div>
	<fieldset class="fieldset items-center">
		<legend class="fieldset-legend">Email</legend>
		<input
			name="emailInput"
			type="email"
			class="input w-full"
			oninput={(e) => (email = e.currentTarget.value)}
		/>
		<legend class="fieldset-legend">Password</legend>
		<label class="input w-full justify-center">
			<input
				name="passwordInput"
				type={showPassword ? 'text' : 'password'}
				class="w-full"
				oninput={(e) => (password = e.currentTarget.value)}
			/>
			<button
				aria-label="toggle password visibility"
				class="hover:cursor-pointer"
				onclick={() => (showPassword = !showPassword)}
			>
				<span
					class="h-6 w-6 fill-base-content opacity-50"
					class:icon-[solar--eye-broken]={!showPassword}
					class:icon-[solar--eye-off-broken]={showPassword}
				></span>
			</button>
		</label>
	</fieldset>
	<button class="btn w-full btn-primary" onclick={handleLogin}>Login</button>
</div>
