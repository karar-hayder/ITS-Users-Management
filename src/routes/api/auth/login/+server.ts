import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { login } from '$lib/server/auth';
import { createSession } from '$lib/server/sessions';

export const POST: RequestHandler = async ({ request, cookies }) => {
	const { email, password } = await request.json();

	if (!email || !password) {
		return json({ error: 'Email and password are required' }, { status: 400 });
	}

	try {
		const user = await login(email, password);

		if (!user) {
			return json({ error: 'Invalid email or password' }, { status: 401 });
		}

		const sessionId = createSession(user.id);
		cookies.set('auth_session', sessionId, {
			path: '/',
			httpOnly: true,
			maxAge: 60 * 60 * 24 * 7
		});

		return json({ user });
	} catch (error) {
		return json({ error: 'Login failed' }, { status: 500 });
	}
};
