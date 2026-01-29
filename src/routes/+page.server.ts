import type { PageData } from './$types';

export const load = ({ locals }) => {
	if (!locals.user) {
		return {
			status: 302,
			redirect: '/login'
		};
	}

	return {
		user: locals.user
	};
};
