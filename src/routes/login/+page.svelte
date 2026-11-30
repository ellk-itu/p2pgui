<script lang="ts">
	import { resolve } from '$app/paths';

	let email = $state('');
	let password = $state('');

	const handleLogin = () => {};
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
		<input
			name="passwordInput"
			type="password"
			class="input w-full"
			oninput={(e) => (password = e.currentTarget.value)}
		/>
	</fieldset>
	<button class="btn w-full btn-primary">Login</button>
</div>
