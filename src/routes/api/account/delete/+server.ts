import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { deleteUser } from '$lib/server/db';
import { destroySession } from '$lib/server/sessions';

export const POST: RequestHandler = async ({ locals, cookies }) => {
	if (!locals.user) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const deleted = deleteUser(locals.user.id);
		if (!deleted) {
			return json({ error: 'Failed to delete user' }, { status: 500 });
		}

		// Destroy session
		if (locals.sessionId) {
			destroySession(locals.sessionId);
		}

		cookies.delete('auth_session', { path: '/' });

		return json({ success: true });
	} catch (error) {
		return json({ error: 'Deletion failed' }, { status: 500 });
	}
};
