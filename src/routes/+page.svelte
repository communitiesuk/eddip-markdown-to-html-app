<script lang="ts">
	import { slugifyLocalAuthority } from '$lib/utils/slugifyLocalAuthority';
</script>

<main>
	<div class="middle-strip">
		<div class="govuk-width-container">
			<div
				id="homepage-content-container"
				class="my-5 flex h-60 w-full flex-row items-center justify-center bg-fuchsia-100"
			>
				<div class="flex flex-col gap-4">
					<p class="govuk-heading-l">Homepage container</p>

					{#each [{ area_cd: 'E07000178', area_nm: 'Oxford' }, { area_cd: 'E10000025', area_nm: 'Oxfordshire' }] as area}
						<a
							class="govuk-link"
							href="/about-your-local-area/{area.area_cd}-{slugifyLocalAuthority(area.area_nm)}"
							>{area.area_nm} outcomes page</a
						>
					{/each}
				</div>
			</div>
		</div>
	</div>
</main>

<style>
</style>
