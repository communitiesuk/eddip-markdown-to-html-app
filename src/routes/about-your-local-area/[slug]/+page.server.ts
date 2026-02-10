import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, url, params }) => {
	console.log(url, params);

	const [nameLookupResponse, outcomeDataResponse, metadataResponse] = await Promise.all([
		fetch('/data/local-authority-name-to-code-lookup.json'),
		fetch('/data/local-authority-outcome-data.json'),
		fetch('/data/local-authority-metadata.json')
	]);

	/*if (!authoritiesRes.ok || !regionsRes.ok || !metadataRes.ok) {
		throw new Error('Failed to load mock data');
	}*/

	const [nameLookup, outcomeData, metadata] = await Promise.all([
		nameLookupResponse.json(),
		outcomeDataResponse.json(),
		metadataResponse.json()
	]);

	return {};
};
