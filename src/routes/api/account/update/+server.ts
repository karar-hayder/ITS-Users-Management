import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { updateUser, getUserById } from '$lib/server/db';
import { hashPassword, verifyPassword } from '$lib/server/auth';

export const POST: RequestHandler = async ({ locals, request }) => {
	if (!locals.user) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const { name, currentPassword, newPassword } = await request.json();

	try {
		const user = getUserById(locals.user.id);
		if (!user) {
			return json({ error: 'User not found' }, { status: 404 });
		}

		const updates: any = {};

		// Update name if provided
		if (name && name !== user.name) {
			updates.name = name;
		}

		// Update password if provided
		if (newPassword) {
			if (!currentPassword) {
				return json({ error: 'Current password required' }, { status: 400 });
			}

			const isValid = await verifyPassword(currentPassword, user.password);
			if (!isValid) {
				return json({ error: 'Current password is incorrect' }, { status: 400 });
			}

			if (newPassword.length < 6) {
				return json({ error: 'Password must be at least 6 characters' }, { status: 400 });
			}

			updates.password = await hashPassword(newPassword);
		}

		if (Object.keys(updates).length === 0) {
			return json({ user: locals.user });
		}

		const updatedUser = updateUser(locals.user.id, updates);
		if (!updatedUser) {
			return json({ error: 'Failed to update user' }, { status: 500 });
		}

		const { password: _, ...userWithoutPassword } = updatedUser;
		return json({ user: userWithoutPassword });
	} catch (error) {
		return json({ error: 'Update failed' }, { status: 500 });
	}
};
