import bcrypt from 'bcryptjs';
import { getUserByEmail, createUser, type User } from './db';

export interface SessionUser extends Omit<User, 'password'> {}

export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

export async function register(
	email: string,
	name: string,
	password: string
): Promise<SessionUser | null> {
	if (getUserByEmail(email)) {
		return null;
	}

	const hashedPassword = await hashPassword(password);
	const user = createUser({
		email,
		name,
		password: hashedPassword
	});

	const { password: _, ...sessionUser } = user;
	return sessionUser;
}

export async function login(email: string, password: string): Promise<SessionUser | null> {
	const user = getUserByEmail(email);
	if (!user) return null;

	const isValid = await verifyPassword(password, user.password);
	if (!isValid) return null;

	const { password: _, ...sessionUser } = user;
	return sessionUser;
}
