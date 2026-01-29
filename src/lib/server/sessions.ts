const SESSION_COOKIE = 'auth_session';
const sessions = new Map<string, { userId: string; expiresAt: number }>();

function generateSessionId(): string {
	return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function createSession(userId: string): string {
	const sessionId = generateSessionId();
	sessions.set(sessionId, {
		userId,
		expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 7 // 7 days
	});
	return sessionId;
}

export function destroySession(sessionId: string) {
	sessions.delete(sessionId);
}

export function getSession(sessionId: string) {
	return sessions.get(sessionId);
}

export function validateSession(sessionId: string): string | null {
	const session = sessions.get(sessionId);
	if (!session) return null;

	if (session.expiresAt > Date.now()) {
		return session.userId;
	}

	sessions.delete(sessionId);
	return null;
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE;
