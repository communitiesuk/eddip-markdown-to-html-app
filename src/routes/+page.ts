import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) => {
	let mdTypesURL = url.searchParams.get('md-types');

	let allowedMarkdownTypes = mdTypesURL
		? mdTypesURL
				.split(',')
				.map((s) => decodeURIComponent(s))
				.filter(Boolean)
		: null;

	return {
		allowedMarkdownTypes
	};
};
