<script>
	import Topnav from '#lib/components/topnav.svelte';
</script>

<Topnav></Topnav>
<div class="hero min-h-screen">
	<div class="hero-content flex-col text-left lg:flex-row-reverse">
		<div class="bg card bg-base-200 p-8">
			<div class="chat-start chat">
				<div class="avatar chat-image">
					<div class="w-10 rounded-full">
						<img
							alt="Tailwind CSS chat bubble component"
							src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
						/>
					</div>
				</div>
				<div class="chat-header">
					Obi-Wan Kenobi
					<time class="text-xs opacity-50">12:45</time>
				</div>
				<div class="chat-bubble">You were the Chosen One!</div>
				<div class="chat-footer opacity-50">Delivered</div>
			</div>
			<div class="chat-end chat">
				<div class="avatar chat-image">
					<div class="w-10 rounded-full">
						<img
							alt="Tailwind CSS chat bubble component"
							src="https://img.daisyui.com/images/profile/demo/anakeen@192.webp"
						/>
					</div>
				</div>
				<div class="chat-header">
					Anakin
					<time class="text-xs opacity-50">12:46</time>
				</div>
				<div class="chat-bubble">I hate you!</div>
				<div class="chat-footer opacity-50">Seen at 12:46</div>
			</div>
		</div>
		<div class="max-w-lg">
			<h1 class="text-5xl font-bold">OMG IT'S A MESSAGING APP</h1>
			<p class="py-6">
				Where people send messages to eachother. It's safe? And local? And Open Source? And
				extensible?
			</p>
			<button class="btn btn-primary">Get Started</button>
		</div>
	</div>
</div>
