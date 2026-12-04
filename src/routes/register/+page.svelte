<script lang="ts">
	import Topnav from '#lib/components/topnav.svelte';
	import userSvelte from '#lib/user.svelte.ts';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import z from 'zod';

	let email = $state('');
	let emailValid: boolean | null = $state(null);

	let username = $state('');
	let usernameValid: boolean | null = $state(null);

	let password = $state('');
	let passwordValid: boolean | null = $state(null);
	let showPassword = $state(false);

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

	const validateUsername = () => {
		usernameValid = username.length > 0;
	};

	const handleRegister = async () => {
		try {
			await userSvelte.register({ email, username, password });
			await goto(resolve('/home'));
		} catch (e) {
			console.log(e);
		}
	};

	onMount(async () => {
		if (userSvelte.loggedIn) {
			await goto(resolve('/home'));
		}
	});
</script>

<Topnav />
<div class="flex grow items-center justify-center">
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
			<legend class="fieldset-legend">Username</legend>
			<input
				name="usernameInput"
				type="text"
				class="input w-full"
				class:input-error={usernameValid === false && username.length > 0}
				oninput={(e) => (username = e.currentTarget.value)}
				onfocusout={validateUsername}
			/>
			<p class="label text-error" hidden={usernameValid !== false || username.length === 0}>
				You must have a username
			</p>
			<legend class="fieldset-legend">Password</legend>
			<label class="input w-full">
				<input
					name="passwordInput"
					type={showPassword ? 'text' : 'password'}
					class="w-full"
					class:input-error={passwordValid === false && email.length > 0}
					oninput={(e) => (password = e.currentTarget.value)}
					onfocusout={validatePassword}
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
			<p class="label text-error" hidden={emailValid !== false || email.length === 0}>
				This is not a valid password. Minimum 8 characters with one special character
			</p>
			<legend class="fieldset-legend">Repeat password</legend>
			<label class="input w-full">
				<input
					name="passwordRepeatInput"
					type={showPassword ? 'text' : 'password'}
					class="input w-full"
					class:input-error={passwordRepeatValid === false && email.length > 0}
					oninput={(e) => (passwordRepeat = e.currentTarget.value)}
					onfocusout={validatePasswordRepeat}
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
			<p class="label text-error" hidden={emailValid !== false || email.length === 0}>
				Doesn't match password
			</p>
		</fieldset>
		<button class="btn w-full btn-primary" onclick={handleRegister}>Register</button>
	</div>
</div>
