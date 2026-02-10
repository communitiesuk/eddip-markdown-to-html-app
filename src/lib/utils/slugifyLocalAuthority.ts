export function slugifyLocalAuthority(name: string): string {
	return name
		.normalize('NFKD') // split accented characters
		.replace(/[\u0300-\u036f]/g, '') // remove accents
		.toLowerCase()
		.trim()
		.replace(/['’]/g, '') // remove apostrophes
		.replace(/&/g, 'and') // optional: "Borough & City"
		.replace(/[^a-z0-9\s-]/g, '') // remove invalid chars
		.replace(/\s+/g, '-') // spaces → hyphens
		.replace(/-+/g, '-'); // collapse multiple hyphens
}
