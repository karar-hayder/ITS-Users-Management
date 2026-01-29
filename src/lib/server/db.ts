// @ts-expect-error: No type definitions for 'better-sqlite3'
import Database from 'better-sqlite3';
import path from 'path';
import { mkdirSync } from 'fs';

export interface User {
	id: string;
	email: string;
	name: string;
	password: string;
	createdAt: string;
}

const dbPath = path.join(process.cwd(), '.data', 'app.db');

let db: Database.Database | null = null;

function getDb(): Database.Database {
	if (!db) {
		try {
			mkdirSync(path.dirname(dbPath), { recursive: true });

			db = new Database(dbPath);
			db.pragma('journal_mode = WAL');
			initializeDatabase(db);
		} catch (error) {
			console.error('Database initialization error:', error);
			throw error;
		}
	}
	return db;
}

function initializeDatabase(database: Database.Database) {
	try {
		database.exec(`
			CREATE TABLE IF NOT EXISTS users (
				id TEXT PRIMARY KEY,
				email TEXT UNIQUE NOT NULL,
				name TEXT NOT NULL,
				password TEXT NOT NULL,
				createdAt TEXT NOT NULL
			)
		`);
	} catch (error) {
		console.error('Table creation error:', error);
		throw error;
	}
}

export function getUserByEmail(email: string): User | null {
	const db = getDb();
	const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
	return (stmt.get(email) as User) || null;
}

export function getUserById(id: string): User | null {
	const db = getDb();
	const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
	return (stmt.get(id) as User) || null;
}

export function createUser(user: Omit<User, 'id' | 'createdAt'>): User {
	const db = getDb();
	const newUser: User = {
		...user,
		id: Date.now().toString(),
		createdAt: new Date().toISOString()
	};

	try {
		const stmt = db.prepare(
			'INSERT INTO users (id, email, name, password, createdAt) VALUES (?, ?, ?, ?, ?)'
		);
		stmt.run(newUser.id, newUser.email, newUser.name, newUser.password, newUser.createdAt);
	} catch (error) {
		console.error('Insert error:', error);
		throw error;
	}

	return newUser;
}

export function updateUser(
	id: string,
	updates: Partial<Omit<User, 'id' | 'createdAt'>>
): User | null {
	const db = getDb();
	const user = getUserById(id);
	if (!user) return null;

	const updatedUser = { ...user, ...updates };

	const stmt = db.prepare('UPDATE users SET email = ?, name = ?, password = ? WHERE id = ?');
	stmt.run(updatedUser.email, updatedUser.name, updatedUser.password, id);

	return updatedUser;
}

export function deleteUser(id: string): boolean {
	const db = getDb();
	const stmt = db.prepare('DELETE FROM users WHERE id = ?');
	const result = stmt.run(id);
	return (result.changes ?? 0) > 0;
}

export function getAllUsers() {
	const db = getDb();
	const stmt = db.prepare('SELECT id, email, name, createdAt FROM users');
	return stmt.all() as Omit<User, 'password'>[];
}
