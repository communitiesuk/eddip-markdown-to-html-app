export const applicationName: string = 'Local Outcomes Framework';

export interface ApplicationPage {
	href: string;
	label: string;
	includeInNavigation: boolean;
}

export const applicationPages: ApplicationPage[] = [
	{ href: '/', label: 'Home', includeInNavigation: false },
	{ href: '/download-data', label: 'Download data', includeInNavigation: true },
	{ href: '/about', label: 'About', includeInNavigation: true }
];

type Route = (typeof applicationPages)[number]['href'];

export const skipTargets: Partial<Record<Route, `#${string}`>> = {
	'/': '#homepage-content-container'
};
