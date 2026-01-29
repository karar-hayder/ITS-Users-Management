<script lang="ts">
	import './layout.css';

	let { children, data } = $props();
</script>

<div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
	<nav class="bg-white shadow">
		<div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
			{#if data.user}
				<div class="flex items-center justify-between">
					<div class="text-2xl font-bold text-indigo-600">Users</div>
					<div class="flex items-center gap-4">
						<div class="text-right">
							<p class="font-medium text-gray-900">{data.user.name}</p>
							<p class="text-sm text-gray-500">{data.user.email}</p>
						</div>
						<a href="/logout" class="text-sm text-indigo-600 hover:text-indigo-700">Logout</a>
					</div>
				</div>
			{:else}
				<div class="flex items-center justify-between">
					<div class="text-2xl font-bold text-indigo-600">Users</div>
					<div class="flex items-center gap-4">
						<a href="/login" class="text-sm text-indigo-600 hover:text-indigo-700">Login</a>
						<a
							href="/register"
							class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
							>Register</a
						>
					</div>
				</div>
			{/if}
		</div>
	</nav>

	<main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
		{@render children()}
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}
</style>
