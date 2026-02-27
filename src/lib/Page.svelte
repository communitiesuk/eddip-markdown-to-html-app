<script lang="ts">
	import { marked } from 'marked';
	import { Button, CheckBox } from '@communitiesuk/svelte-component-library';
	import { page } from '$app/state';
	import { replaceState, afterNavigate } from '$app/navigation';

	let { data } = $props();

	let mounted = $state(false);

	let allowedElements = $state();

	$inspect(allowedElements);

	afterNavigate(() => {
		allowedElements = data.allowedMarkdownTypes ?? ['p', 'a', 'ul', 'ol'];

		mounted = true;
	});

	$effect(() => {
		if (mounted) {
			updateURL(allowedElements);
		}
	});

	function updateURL(allowedElements) {
		const newUrl = `${page.url.pathname}?md-types=${allowedElements}`;
		replaceState(newUrl, page.state);
	}

	let examplesArray = [
		{ label: 'Headings', snippet: HeadingSnippet, value: 'h' },
		{ label: 'Paragraphs', snippet: ParagraphSnippet, value: 'p' },
		{ label: 'Line breaks', snippet: LineBreakSnippet, value: 'lb' },
		{ label: 'Horizontal rules', snippet: HorizontalRuleSnippet, value: 'hr' },
		{ label: 'Links', snippet: LinkSnippet, value: 'a' },
		{ label: 'Numbered lists', snippet: NumberedListSnippet, value: 'ol' },
		{ label: 'Bulleted lists', snippet: BulletedListSnippet, value: 'ul' },
		{ label: 'Inline emphasis', snippet: EmphasisSnippet, value: 'bi' }
	];

	let htmlToElementObject = {
		h1: 'Heading',
		h2: 'Heading',
		h3: 'Heading',
		p: 'Paragraph',
		hr: 'Horizontal rule',
		a: 'Link',
		ol: 'Numbered list',
		ul: 'Bulleted list',
		strong: 'Bold text',
		em: 'Italic text',
		br: 'Line break',
		blockquote: 'Blockquote',
		pre: 'Preformatted text',
		code: 'Code block',
		table: 'Table',
		s: 'Struckthrough text'
	};

	let markdown = $state('');

	// Convert markdown → HTML whenever markdown changes
	const [parsedGovUKHTML, notAcceptedElements] = $derived(
		parsingMarkdown(allowedElements, markdown)
	);

	function parsingMarkdown(arrayOfAcceptedElements, markdown) {
		let arrayOfAcceptedIncludingListElements =
			arrayOfAcceptedElements.includes('ol') || arrayOfAcceptedElements.includes('ul')
				? ['li', ...arrayOfAcceptedElements]
				: arrayOfAcceptedElements;

		let arrayOfAcceptedIncludingListAndHeadingElements =
			arrayOfAcceptedIncludingListElements.includes('h')
				? ['h1', 'h2', 'h3', ...arrayOfAcceptedIncludingListElements]
				: arrayOfAcceptedIncludingListElements;

		let parsedMarkdown = marked.parse(markdown);

		let distinctHTMLElements = getHtmlTags(parsedMarkdown);

		let notAcceptedElements = distinctHTMLElements.filter(
			(el) => !arrayOfAcceptedIncludingListAndHeadingElements.includes(el)
		);

		let parsedMarkdownWithGovUKClasses = parsedMarkdown
			.replace(/<p>/g, '<p class="govuk-body">')
			.replace(/<a/g, '<a class="govuk-link"')
			.replace(/<ul/g, '<ul class="govuk-list govuk-list--bullet"')
			.replace(/<ol/g, '<ol class="govuk-list govuk-list--number"')
			.replace(/<h1/g, '<h1 class="govuk-heading-xl"')
			.replace(/<h2/g, '<h2 class="govuk-heading-l"')
			.replace(/<h3/g, '<h3 class="govuk-heading-m"');

		return [parsedMarkdownWithGovUKClasses, notAcceptedElements];
	}

	function getHtmlTags(html: string): string[] {
		const matches = html.match(/<\/?([a-z0-9]+)/gi) || [];

		return [...new Set(matches.map((tag) => tag.replace(/<\/?/, '').toLowerCase()))];
	}

	let showAcceptedFormatTypes = $state(false);

	//$inspect(parsedGovUKHTML, '----html');
</script>

{#snippet ParagraphSnippet()}
	<td class="govuk-table__cell"
		><p>To create separate paragraphs, leave a blank line between blocks of text.</p>
		<p class="mt-4">
			Markdown will automatically treat text separated by a blank line as different paragraphs.
		</p></td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					>Write your first paragraph here.

Then write your second paragraph here.</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet LinkSnippet()}
	<td class="govuk-table__cell"
		><p>
			To create a link, put the text you want people to click inside square brackets, followed
			immediately by the web address in parentheses.
		</p>
		<p class="mt-4">Addresses should begin with https://</p></td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code>[Put the text you want people to link here](https://put-the-web-address-here)</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet NumberedListSnippet()}
	<td class="govuk-table__cell"
		><p>
			To create a numbered list, start each line with a number followed by a full stop and a space
			(for example 1.).
		</p>
		<p class="mt-4">Each item should be on its own line.</p>
	</td>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					>1. Oranges
2. Apples
3. Pears</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet BulletedListSnippet()}
	<td class="govuk-table__cell"
		><p>To create a bulleted list, start each line with a dash (-) followed by a space.</p>
		<p class="mt-4">Each item should be on its own line.</p>
	</td>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					>- Oranges
- Apples
- Pears</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet HorizontalRuleSnippet()}
	<td class="govuk-table__cell"
		>A horizontal rule is a separator line in your content. You make one by putting three or more
		dashes (---) on their own line.</td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code>---</code></pre>
		</div>
	</td>
{/snippet}

{#snippet HeadingSnippet()}
	<td class="govuk-table__cell"
		><p>Headings are used for titles or section names.</p>
		<p class="mt-4">
			You create them by putting one or more # symbols before your text — more # means a smaller
			heading level (e.g., # for biggest, ### for smallest).
		</p></td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					># H1

## H2

### H3</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet EmphasisSnippet()}
	<td class="govuk-table__cell"
		><p>Inline emphasis lets you make text italic or bold right inside a sentence.</p>
		<p class="mt-4">
			Wrap text with single asterisks for italic and in double asterisks for bold.
		</p></td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					>*italic*

**bold**

***bold and italic***</code
				></pre>
		</div>
	</td>
{/snippet}

{#snippet LineBreakSnippet()}
	<td class="govuk-table__cell"
		><p>
			Add a line break when you want text content on separate lines, but within the same paragraph.
		</p>
		<p class="mt-4">In markdown, a line break is created by ending a line with two spaces.</p></td
	>
	<td class="govuk-table__cell">
		<div class="markdown-input">
			<pre><code
					>First line of text, ending with two spaces  
Second line of text</code
				></pre>
		</div>
	</td>
{/snippet}

{#if allowedElements}
	<main class="bg-white pb-20">
		<div class="middle-strip">
			<div class="govuk-width-container">
				<h1 class="govuk-heading-l pt-4">Markdown writing tool</h1>
				<p class="govuk-body my-4">
					Writing content in markdown lets us include richer formatting like lists and links. This
					means we can create clearer and maintain more useful content without needing complex
					formatting tools.
				</p>

				{#if allowedElements.length > 0}
					<table class="govuk-table mt-10">
						<caption class="govuk-table__caption govuk-table__caption--m">Types of content</caption>
						<thead class="govuk-table__head">
							<tr class="govuk-table__row">
								<th scope="col" class="govuk-table__header">Content type</th>
								<th scope="col" class="govuk-table__header">Description</th>
								<th scope="col" class="govuk-table__header">Example</th>
							</tr>
						</thead>
						<tbody class="govuk-table__body">
							{#each examplesArray as example}
								{#if allowedElements.includes(example.value)}
									<tr class="govuk-table__row">
										<td class="govuk-table__cell">{example.label}</td>
										{@render example.snippet()}
									</tr>
								{/if}
							{/each}
						</tbody>
					</table>
				{/if}
			</div>

			<div class="full-width-container">
				<h4 class="govuk-heading-m mt-10">Markdown Previewer</h4>

				<Button
					buttonType="secondary"
					textContent={showAcceptedFormatTypes
						? 'Hide accepted format types'
						: 'Edit accepted format types'}
					onClickFunction={() => {
						showAcceptedFormatTypes = !showAcceptedFormatTypes;
					}}
				></Button>

				{#if showAcceptedFormatTypes}
					<div class="bg-gray-100 px-8 py-4">
						<CheckBox
							legend="Allowed markdown elements"
							hint="Users will be alerted if they use other elements"
							bind:selectedValues={allowedElements}
							options={examplesArray}
							small={true}
							legendSize="s"
							validate={function (values) {
								return values.length === 0 ? 'Please select at least one element type' : undefined;
							}}
						></CheckBox>
					</div>
				{/if}

				<p class="govuk-body mt-8">
					Write your content in markdown and see how it will look when formatted on a GOV.UK
					website.
				</p>

				<div class={notAcceptedElements.length > 0 ? 'govuk-form-group--error' : ''}>
					{#if notAcceptedElements.length > 0}
						<p class="govuk-error-message">
							Note: Your content contains the following markdown elements:
						</p>
						<ul class="govuk-list govuk-list--bullet govuk-error-message">
							{#each [...new Set(notAcceptedElements.map( (el) => (el in htmlToElementObject ? htmlToElementObject[el] : '<' + el + '>') ))] as element}
								<li>{element}</li>
							{/each}
						</ul>
						<p class="govuk-error-message">
							Check whether these elements are accepted by your content pipeline.
						</p>
					{/if}
					<div class="flex-row-container">
						<textarea
							class="markdown-input flex-1"
							placeholder="Type markdown here..."
							bind:value={markdown}
						></textarea>
						<div class="html-container flex-1 border-1 border-[#6a7282] bg-[#f7fcff] p-3">
							{@html markdown === ''
								? '<p class="govuk-body">...and the translated html will appear here'
								: parsedGovUKHTML}
						</div>
					</div>
				</div>
			</div>

			<div class="govuk-width-container mt-20">
				<h4 class="govuk-heading-m">Useful links</h4>

				<ul class="govuk-list govuk-list--bullet">
					<li>
						<a
							class="govuk-link"
							href="https://www.gov.uk/guidance/content-design/writing-for-gov-uk"
							>GDS guidance for writing for GOV.UK</a
						>
					</li>
					<li>
						<a class="govuk-link" href="https://hemingwayapp.com/">Hemingway editor</a> - A tool which
						supports users to write clear, plain-English content
					</li>
				</ul>
			</div>
		</div>
	</main>
{/if}

<style>
	pre {
		white-space: pre-wrap;
		word-break: break-word;
		font-size: 0.9rem;
	}

	td,
	th {
		padding: 12px;
	}

	table {
		border-collapse: separate;
		border-spacing: 0 8px; /* horizontal vertical */
	}

	th:nth-child(1),
	td:nth-child(1) {
		width: 20%;
	}

	th:nth-child(2),
	td:nth-child(2) {
		width: 40%;
	}

	th:nth-child(3),
	td:nth-child(3) {
		width: 40%;
	}

	textarea.markdown-input {
		width: 100%;
		min-height: 200px;
		font-family: monospace;
		padding: 12px;
		box-sizing: border-box;
	}

	.full-width-container {
		margin: 0px auto;
		width: 95%;
	}

	.flex-row-container {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	@media (min-width: 960px) {
		.full-width-container {
			width: 90%;
			max-width: 1260px;
		}

		.flex-row-container {
			display: flex;
			flex-direction: row;
			gap: 20px;
		}
	}

	textarea {
		background-color: #fffcff;
	}

	.html-container {
		min-height: 200px;
	}
</style>
