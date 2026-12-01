<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<nav class="flex w-screen items-center gap-4 bg-base-200 p-4">
	<span class="flex-1">
		<a href={resolve('/')} class="flex items-center gap-2">
			<span class="icon-[solar--hand-shake-bold] h-8 w-8 text-primary"> </span>
			<h1 class="inline font-bold">People</h1>
		</a>
	</span>
	<a href={resolve('/login')} class="btn btn-ghost">Login</a>
	<a href={resolve('/register')} class="btn btn-primary">Register</a>
</nav>
