import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { register } from '$lib/server/auth';
import { createSession } from '$lib/server/sessions';

export const POST: RequestHandler = async ({ request, cookies }) => {
	const { email, name, password, confirmPassword } = await request.json();

	if (!email || !name || !password || !confirmPassword) {
		return json({ error: 'All fields are required' }, { status: 400 });
	}

	if (password !== confirmPassword) {
		return json({ error: 'Passwords do not match' }, { status: 400 });
	}

	if (password.length < 6) {
		return json({ error: 'Password must be at least 6 characters' }, { status: 400 });
	}

	if (!email.includes('@')) {
		return json({ error: 'Invalid email' }, { status: 400 });
	}

	try {
		const user = await register(email, name, password);

		if (!user) {
			return json({ error: 'Email already exists' }, { status: 400 });
		}

		const sessionId = createSession(user.id);
		cookies.set('auth_session', sessionId, {
			path: '/',
			httpOnly: true,
			maxAge: 60 * 60 * 24 * 7
		});

		return json({ user });
	} catch (error) {
		console.error('Registration error:', error);
		return json(
			{ error: 'Registration failed: ' + (error instanceof Error ? error.message : String(error)) },
			{ status: 500 }
		);
	}
};
