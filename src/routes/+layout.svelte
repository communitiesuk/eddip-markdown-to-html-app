<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { browser } from '$app/environment';

	import { onMount } from 'svelte';

	import {
		Header,
		ServiceNavigation,
		Footer,
		PhaseBanner,
		CookieBanner
	} from '@communitiesuk/svelte-component-library';

	import { applicationName, applicationPages, skipTargets } from '$lib/config/shared-variables';

	let { children, data } = $props();

	let currentPath = $derived(page.url.pathname);

	let navigationItems = $derived(
		applicationPages.map((el) => ({
			...el,
			isActive: currentPath === el.href
		}))
	);
</script>

<CookieBanner
	heading="Cookies on {applicationName}"
	essentialCookiesText="We use essential cookies to make this service work."
	additionalCookiesText="We'd also like to use analytics cookies to understand how you use our service and make improvements."
	rebranded={true}
	demoMode={false}
	cookiesPageUrl="/cookies"
	ariaLabel="Cookies on {applicationName}"
></CookieBanner>
{#if currentPath in skipTargets}
	<a href={skipTargets[currentPath]} class="govuk-skip-link" data-module="govuk-skip-link"
		>Skip to main content</a
	>
{/if}

<Header homepageUrl="https://www.gov.uk/" />
<ServiceNavigation
	serviceName={applicationName}
	serviceUrl="/"
	{navigationItems}
	customiseServiceNameLink={true}
	serviceNameLinkStyle="govuk-link no-underline"
></ServiceNavigation>

<PhaseBanner
	tagText="Prototype"
	linkHref="/contact"
	bannerText="This is a service in development and currently utilising dummy data"
	linkText=""
></PhaseBanner>

{@render children()}

<Footer borderTopColor="#1d70b8" removeCopyrightPadding={false}></Footer>
