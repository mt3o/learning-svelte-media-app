<script lang="ts">
	const pages = [
		{
			title: 'Podcasts',
			subtitle: 'Discover and listen to your favorite podcasts',
			featherIcon: 'headphones'
		},
		{
			title: 'Videos',
			subtitle: 'Watch videos from YouTube and other platforms',
			featherIcon: 'film'
		},
		{
			title: 'Audiobooks',
			subtitle: 'Immerse yourself in captivating stories',
			featherIcon: 'book-open'
		},

		{
			title: 'Parental Controls',
			subtitle: 'Manage family content and restrictions',
			featherIcon: 'shield'
		}


	];
</script>
<!-- Quick Access -->
<section class="mb-12">
	<h2 class="text-2xl font-bold mb-6 flex items-center">
		<i data-feather="zap" class="mr-2 text-amber-500"></i>
		Quick Access
	</h2>
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

		{#each pages as page (page.title)}

			<div class="content-card glass-card p-6 rounded-lg cursor-pointer">
				<div class="flex items-center mb-4">
					<div class="bg-rose-500 p-3 rounded-full mr-4">
						<i data-feather={page.featherIcon} class="text-white"></i>
					</div>
					<h3 class="text-xl font-semibold">{page.title}</h3>
				</div>
				<p class="text-gray-400">
					{page.subtitle}
				</p>
			</div>

		{/each}


	</div>
</section>
