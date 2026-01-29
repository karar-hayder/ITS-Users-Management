import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { destroySession } from '$lib/server/sessions';

export const POST: RequestHandler = async ({ locals, cookies }) => {
	if (locals.sessionId) {
		destroySession(locals.sessionId);
	}

	cookies.delete('auth_session', { path: '/' });

	return json({ success: true });
};
