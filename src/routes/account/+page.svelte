<script lang="ts">
	import type { PageData } from './$types';

	const { data } = $props();

	let name = $state('');

	$effect(() => {
		if (data.user?.name) {
			name = data.user.name;
		}
	});

	let currentPassword = $state('');
	let newPassword = $state('');
	let message = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleUpdateAccount(e: Event) {
		e.preventDefault();
		error = '';
		message = '';
		loading = true;

		try {
			const response = await fetch('/api/account/update', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					currentPassword: currentPassword || undefined,
					newPassword: newPassword || undefined
				})
			});

			const result = await response.json();

			if (!response.ok) {
				error = result.error || 'Update failed';
				return;
			}

			message = 'Account updated successfully';
			currentPassword = '';
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}

	async function handleDeleteAccount() {
		if (!confirm('Are you sure you want to delete your account? This cannot be undone.')) {
			return;
		}

		loading = true;
		error = '';

		try {
			const response = await fetch('/api/account/delete', { method: 'POST' });

			if (!response.ok) {
				const result = await response.json();
				error = result.error || 'Deletion failed';
				return;
			}

			// Redirect to home after deletion
			window.location.href = '/';
		} catch (err) {
			error = 'An error occurred. Please try again.';
		} finally {
			loading = false;
		}
	}

	function goBack() {
		history.length > 1 ? window.history.back() : window.location.assign('/');
	}
</script>

<div class="mx-auto max-w-2xl">
	<div class="mb-8 rounded-lg bg-white p-8 shadow">
		<!-- Back Button -->
		<button
			type="button"
			onclick={goBack}
			class="mb-6 inline-flex items-center rounded-md bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 focus:outline-none"
		>
			<svg
				class="mr-2 h-5 w-5"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				viewBox="0 0 24 24"
			>
				<path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
			</svg>
			Back
		</button>

		<h1 class="mb-6 text-2xl font-bold text-gray-900">Account Settings</h1>

		{#if error}
			<div class="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
				{error}
			</div>
		{/if}

		{#if message}
			<div class="mb-4 rounded-md bg-green-50 p-4 text-sm text-green-700">
				{message}
			</div>
		{/if}

		<form onsubmit={handleUpdateAccount} class="space-y-6">
			<div class="border-b border-gray-200 pb-6">
				<h2 class="mb-4 text-lg font-semibold text-gray-900">Profile Information</h2>

				<div class="space-y-4">
					<div>
						<label for="email" class="block text-sm font-medium text-gray-700"
							>Email (Read-only)</label
						>
						<input
							id="email"
							type="email"
							value={data.user?.email}
							disabled
							class="mt-1 block w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-gray-500"
						/>
					</div>

					<div>
						<label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
						<input
							id="name"
							type="text"
							bind:value={name}
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
						/>
					</div>
				</div>
			</div>

			<div class="border-b border-gray-200 pb-6">
				<h2 class="mb-4 text-lg font-semibold text-gray-900">Change Password</h2>
				<p class="mb-4 text-sm text-gray-600">
					Leave blank if you don't want to change your password
				</p>

				<div class="space-y-4">
					<div>
						<label for="currentPassword" class="block text-sm font-medium text-gray-700"
							>Current Password</label
						>
						<input
							id="currentPassword"
							type="password"
							bind:value={currentPassword}
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
							placeholder="••••••••"
						/>
					</div>

					<div>
						<label for="newPassword" class="block text-sm font-medium text-gray-700"
							>New Password</label
						>
						<input
							id="newPassword"
							type="password"
							bind:value={newPassword}
							class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
							placeholder="••••••••"
						/>
					</div>
				</div>
			</div>

			<div class="flex gap-4">
				<button
					type="submit"
					disabled={loading}
					class="rounded-md bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
				>
					{loading ? 'Saving...' : 'Save Changes'}
				</button>

				<button
					type="button"
					onclick={handleDeleteAccount}
					disabled={loading}
					class="rounded-md border border-red-300 bg-red-50 px-6 py-2 text-red-700 hover:bg-red-100 disabled:opacity-50"
				>
					Delete Account
				</button>
			</div>
		</form>
	</div>
</div>
