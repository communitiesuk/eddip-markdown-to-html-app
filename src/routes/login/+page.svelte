<script lang="ts">
	let { data, form } = $props();
</script>

<div class="password-submission-container">
	<h1 class="govuk-heading-l pt-4">Markdown writing tool</h1>
	<form method="POST" class={form?.error ? 'govuk-form-group--error' : null}>
		<h4 class="govuk-label-wrapper">
			<label class="govuk-label govuk-label--s" for="event-name"> Enter password: </label>
		</h4>
		<input name="password" class="govuk-input" type="password" />

		<button class="govuk-button" type="submit">Submit</button>

		{#if form?.error}
			<p class="govuk-error-message">Incorrect password</p>
		{/if}
	</form>
</div>

<style>
	.password-submission-container {
		width: 100%;
		max-width: 400px;
		margin: 20px 0px 0px 20px;
	}

	input {
		margin-bottom: 20px;
	}
</style>
