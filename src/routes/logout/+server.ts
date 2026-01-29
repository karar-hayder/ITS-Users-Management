import { redirect } from '@sveltejs/kit';
import { destroySession } from '$lib/server/sessions';

export async function GET({ locals, cookies }) {
	if (locals.sessionId) {
		destroySession(locals.sessionId);
	}

	cookies.delete('auth_session', { path: '/' });

	redirect(302, '/login');
}
