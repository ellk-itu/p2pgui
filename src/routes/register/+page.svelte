<script lang="ts">
	import { resolve } from '$app/paths';
	import z from 'zod';

	let email = $state('');
	let emailValid: boolean | null = $state(null);

	let password = $state('');
	let passwordValid: boolean | null = $state(null);

	let passwordRepeat = $state('');
	let passwordRepeatValid: boolean | null = $state(null);

	const validateEmail = () => {
		try {
			z.parse(z.email(), email);
			emailValid = true;
		} catch (_) {
			emailValid = false;
			return _;
		}
	};

	const validatePassword = () => {
		try {
			z.parse(z.string().min(8).regex(/\W+/), password);
			passwordValid = true;
		} catch (_) {
			passwordValid = false;
			return _;
		}
	};

	const validatePasswordRepeat = () => {
		passwordRepeatValid = password === passwordRepeat;
	};

	// const handleRegister = () => {};
</script>

<div class="card w-full max-w-prose gap-6 bg-base-200 p-8">
	<div class="flex w-full gap-4">
		<h1 class="font-bold">Login</h1>
		<p class="label flex-1 justify-end text-right text-sm">
			Already have an account? <a class="link link-primary" href={resolve('/login')}>Login</a>
		</p>
	</div>
	<fieldset class="fieldset items-center">
		<legend class="fieldset-legend">Email</legend>
		<input
			name="emailInput"
			type="email"
			class="input w-full"
			class:input-error={emailValid === false && email.length > 0}
			oninput={(e) => (email = e.currentTarget.value)}
			onfocusout={validateEmail}
		/>
		<p class="label text-error" hidden={emailValid !== false || email.length === 0}>
			This is not a valid email
		</p>
		<p class="label">Don't worry. I won't spam you with anything</p>
		<legend class="fieldset-legend">Password</legend>
		<input
			name="passwordInput"
			type="password"
			class="input w-full"
			class:input-error={passwordValid === false && email.length > 0}
			oninput={(e) => (password = e.currentTarget.value)}
			onfocusout={validatePassword}
		/>
		<p class="label text-error" hidden={emailValid !== false || email.length === 0}>
			This is not a valid password. Minimum 8 characters with one special character
		</p>
		<legend class="fieldset-legend">Repeat password</legend>
		<input
			name="passwordRepeatInput"
			type="password"
			class="input w-full"
			class:input-error={passwordRepeatValid === false && email.length > 0}
			oninput={(e) => (passwordRepeat = e.currentTarget.value)}
			onfocusout={validatePasswordRepeat}
		/>
		<p class="label text-error" hidden={emailValid !== false || email.length === 0}>
			Doesn't match password
		</p>
	</fieldset>
	<button class="btn w-full btn-primary">Register</button>
</div>
