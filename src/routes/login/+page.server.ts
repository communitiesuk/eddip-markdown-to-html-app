import { fail, redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export const actions = {
	default: async ({ request, cookies }) => {
		console.log('LOGIN ACTION HIT');

		const data = await request.formData();
		const password = data.get('password');

		console.log(password);

		console.log(password === env.APP_PASSWORD);

		if (password === env.APP_PASSWORD) {
			cookies.set('auth', 'true', { path: '/' });

			throw redirect(303, '/');
		}

		return fail(400, {
			error: 'Invalid password'
		});
	}
};
