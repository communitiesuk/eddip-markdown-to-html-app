import { redirect } from '@sveltejs/kit';

export async function handle({ event, resolve }) {
	const auth = event.cookies.get('auth');

	// allow ALL login requests (GET + POST + actions)
	if (!auth && !event.url.pathname.startsWith('/login')) {
		throw redirect(303, '/login');
	}

	return resolve(event);
}
