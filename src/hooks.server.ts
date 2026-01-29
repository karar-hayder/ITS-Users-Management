import type { Handle } from '@sveltejs/kit';
import { validateSession, SESSION_COOKIE_NAME } from '$lib/server/sessions';

export const handle: Handle = async ({ event, resolve }) => {
	// Get session cookie
	const sessionId = event.cookies.get(SESSION_COOKIE_NAME);

	if (sessionId) {
		const userId = validateSession(sessionId);
		if (userId) {
			// Session is valid
			const { getUserById } = await import('$lib/server/db');
			const user = getUserById(userId);
			if (user) {
				event.locals.user = {
					id: user.id,
					email: user.email,
					name: user.name
				};
				event.locals.sessionId = sessionId;
			}
		} else if (sessionId) {
			// Session expired, remove cookie
			event.cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
		}
	}

	const response = await resolve(event);
	return response;
};

export { createSession, destroySession } from '$lib/server/sessions';
