<script lang="ts">
	import type { PageData } from './$types';

	const { data } = $props();
</script>

<div class="grid gap-8">
	{#if data.user}
		<div class="rounded-lg bg-white p-8 shadow">
			<h1 class="mb-4 text-3xl font-bold text-gray-900">Welcome, {data.user.name}!</h1>
			<p class="mb-6 text-gray-600">You are successfully logged in to your account.</p>

			<div class="space-y-4">
				<h2 class="text-xl font-semibold text-gray-900">Your Profile</h2>
				<div class="space-y-2">
					<p class="text-gray-600">
						<span class="font-medium text-gray-900">Email:</span>
						{data.user.email}
					</p>
					<p class="text-gray-600">
						<span class="font-medium text-gray-900">Name:</span>
						{data.user.name}
					</p>
					<p class="text-gray-600">
						<span class="font-medium text-gray-900">ID:</span>
						<code class="text-sm text-gray-500">{data.user.id}</code>
					</p>
				</div>
			</div>

			<div class="mt-6">
				<a
					href="/account"
					class="inline-block rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
				>
					Manage Account
				</a>
			</div>
		</div>
	{:else}
		<div class="rounded-lg bg-white p-8 shadow">
			<h1 class="mb-4 text-3xl font-bold text-gray-900">Welcome to Users Management</h1>
			<p class="mb-6 text-gray-600">
				A simple and minimal authentication system for managing user accounts.
			</p>

			<div class="flex gap-4">
				<a href="/login" class="rounded-md bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700">
					Login
				</a>
				<a
					href="/register"
					class="rounded-md border border-indigo-600 px-6 py-3 text-indigo-600 hover:bg-indigo-50"
				>
					Create Account
				</a>
			</div>
		</div>
	{/if}
</div>
