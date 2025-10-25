<script lang="ts">

	type contentType = 'podcast' | 'video' | 'audiobook';

	const activityItems: Array<{
		/**
		 * Uuid
		 */
		id: string,
		contentName: string,
		type: contentType,
		/**
		 * Date as timestamp
		 */
		time: number,
		/**
		 * Watch duration as number of seconds
		 */
		duration: number
	}> = [
		{
			id: 'a4f72bb3-63bd-4f92-88c3-265c65770cba',
			contentName: 'Planetary Science Podcast',
			type: 'podcast',
			time: 1761139975804,
			duration: 2799
		},
		{
			id: 'a4f72bb3-63bd-4f92-88c3-265c65770cbb',
			contentName: 'Cosmic Wonders Explained',
			type: 'video',
			time: 1761140583657,
			duration: 4920
		},
		{
			id: 'a4f72bb3-63bd-4f92-88c3-265c65770cbc',
			contentName: 'The Martian Chronicles',
			type: 'audiobook',
			time: 1761140581657,
			duration: 2920
		}
	];

	const typeToIco = (type: contentType) => {
		switch (type) {
			case 'video':
				return 'film';
			case 'podcast':
				return 'headphones';
			case 'audiobook':
				return 'book-open';
		}
	};

	const capitalize = (input: string) => {
		return input.charAt(0).toUpperCase() + input.slice(1);
	};


	const humanReadableTime = (time: number) => {
		const now = Date.now();
		const diffInSeconds = Math.floor((now - time) / 1000);

		if(diffInSeconds > 2*24*3600){
			return `${new Date(time).toLocaleDateString()}`
		}
		if(diffInSeconds > 24*3600 && diffInSeconds < 2*24*3600){
			return `yesterday`;
		}else	if (diffInSeconds < 60) {
			return `${diffInSeconds} seconds ago`;
		} else if (diffInSeconds < 3600) {
			const minutes = Math.floor(diffInSeconds / 60);
			return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
		} else if (diffInSeconds < 86400) {
			const hours = Math.floor(diffInSeconds / 3600);
			return `${hours} hour${hours > 1 ? 's' : ''} ago`;
		} else {
			const days = Math.floor(diffInSeconds / 86400);
			return `${days} day${days > 1 ? 's' : ''} ago`;
		}
	};

	const humanReadableDuration = (duration: number) => {
		const hours = Math.floor(duration / 3600);
		const minutes = Math.floor((duration % 3600) / 60);
		const seconds = duration % 60;

		if (hours > 0) {
			return `${hours}h ${minutes}min ${seconds}s`;
		} else if (minutes > 0) {
			return `${minutes}min ${seconds}s`;
		} else {
			return `${seconds}s`;
		}
	};

</script>
<section class="mb-12">
	<div class="flex justify-between items-center mb-6">
		<h2 class="text-2xl font-bold flex items-center">
			<i data-feather="clock" class="mr-2 text-amber-500"></i>
			Recent Activity
		</h2>
		<!-- TODO: recent activity page -->
		<a href="#" class="text-rose-400 hover:text-rose-300 transition flex items-center">
			View All <i data-feather="chevron-right" class="ml-1"></i>
		</a>
	</div>
	<div class="overflow-x-auto">
		<table class="w-full glass-card rounded-lg overflow-hidden">
			<thead class="bg-gray-800">
			<tr>
				<th class="py-3 px-4 text-left">Content</th>
				<th class="py-3 px-4 text-left">Type</th>
				<th class="py-3 px-4 text-left">Time</th>
				<th class="py-3 px-4 text-left">Duration</th>
			</tr>
			</thead>
			<tbody>

			{#each activityItems as item (item.id)}
				<tr class="border-t border-gray-800 hover:bg-gray-800 transition">
					<td class="py-3 px-4"></td>
					<td class="py-3 px-4">
                                <span
																	class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-900 text-rose-100">
                                    <i data-feather="{typeToIco(item.type)}"
																			 class="w-3 h-3 mr-1"></i> {capitalize(item.type)}
                                </span>
					</td>
					<td
						class="py-3 px-4"
						title="{new Date(item.time).toLocaleString()}"
					>
						{humanReadableTime(item.time)}
					</td>
					<td class="py-3 px-4">
						{humanReadableDuration(item.duration)}
					</td>
				</tr>
			{/each}

			</tbody>
		</table>
	</div>
</section>
