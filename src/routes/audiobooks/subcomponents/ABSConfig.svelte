<!-- Audiobookshelf Configuration -->
<section class="mb-8">
	<h2 class="text-2xl font-bold mb-6 flex items-center">
		<i data-feather="book-open" class="mr-2 text-amber-500"></i>
		Audiobookshelf Configuration
	</h2>

	<div class="glass-card p-6 rounded-lg mb-6">
		<h3 class="text-lg font-semibold mb-4 flex items-center">
			<i data-feather="server" class="mr-2 text-rose-500"></i>
			Server Connection
		</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
			<div>
				<label class="block text-sm font-medium text-gray-400 mb-1">Server URL</label>
				<input type="text" value="http://localhost:13378"
							 class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
			</div>
			<div>
				<label class="block text-sm font-medium text-gray-400 mb-1">API Key</label>
				<div class="flex">
					<input type="password" value="abs_apikey_123456"
								 class="flex-grow bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
					<button class="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-r-lg">
						<i data-feather="eye"></i>
					</button>
				</div>
			</div>
		</div>
		<div class="flex items-center justify-between">
			<div class="flex items-center">
				<i data-feather="info" class="text-amber-500 mr-2"></i>
				<span class="text-sm text-gray-400">Connection Status: <span class="text-green-400">Connected</span></span>
			</div>
			<button class="bg-amber-500 hover:bg-amber-600 text-gray-900 px-4 py-2 rounded-lg font-medium transition">
				<i data-feather="refresh-cw" class="mr-2"></i> Test Connection
			</button>
		</div>
	</div>

	<div class="glass-card p-6 rounded-lg mb-6">
		<h3 class="text-lg font-semibold mb-4 flex items-center">
			<i data-feather="settings" class="mr-2 text-rose-500"></i>
			Sync Settings
		</h3>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
			<div class="config-card glass-card p-4 rounded-lg">
				<div class="flex items-center justify-between mb-2">
					<h4 class="font-medium">Auto-sync Library</h4>
					<label class="relative inline-flex items-center cursor-pointer">
						<input type="checkbox" class="sr-only peer" checked>
						<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
					</label>
				</div>
				<p class="text-sm text-gray-400">Automatically sync with Audiobookshelf every hour</p>
			</div>
			<div class="config-card glass-card p-4 rounded-lg">
				<div class="flex items-center justify-between mb-2">
					<h4 class="font-medium">Sync Metadata</h4>
					<label class="relative inline-flex items-center cursor-pointer">
						<input type="checkbox" class="sr-only peer" checked>
						<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
					</label>
				</div>
				<p class="text-sm text-gray-400">Include book metadata and covers in sync</p>
			</div>
			<div class="config-card glass-card p-4 rounded-lg">
				<div class="flex items-center justify-between mb-2">
					<h4 class="font-medium">Sync Progress</h4>
					<label class="relative inline-flex items-center cursor-pointer">
						<input type="checkbox" class="sr-only peer" checked>
						<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
					</label>
				</div>
				<p class="text-sm text-gray-400">Sync listening progress between devices</p>
			</div>
		</div>
		<div class="flex items-center space-x-4">
			<div class="flex-1">
				<label class="block text-sm font-medium text-gray-400 mb-1">Sync Frequency</label>
				<select
					class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
					<option>Every 15 minutes</option>
					<option selected>Every hour</option>
					<option>Every 6 hours</option>
					<option>Every 24 hours</option>
					<option>Manual only</option>
				</select>
			</div>
			<button class="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2.5 rounded-lg font-medium transition mt-6">
				<i data-feather="refresh-cw" class="mr-2"></i> Sync Now
			</button>
		</div>
	</div>

	<div class="glass-card p-6 rounded-lg">
		<h3 class="text-lg font-semibold mb-4 flex items-center">
			<i data-feather="filter" class="mr-2 text-rose-500"></i>
			Library Filtering
		</h3>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
			<div>
				<label class="block text-sm font-medium text-gray-400 mb-1">Exclude Libraries</label>
				<select multiple
								class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500 h-32">
					<option selected>Podcasts</option>
					<option>Audiobooks</option>
					<option>Music</option>
					<option>Comedy</option>
				</select>
				<p class="text-xs text-gray-500 mt-1">Hold CTRL/CMD to select multiple</p>
			</div>
			<div>
				<label class="block text-sm font-medium text-gray-400 mb-1">Content Restrictions</label>
				<select multiple
								class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500 h-32">
					<option selected>Explicit</option>
					<option selected>Adult</option>
					<option>Violence</option>
					<option selected>Horror</option>
					<option>Religion</option>
				</select>
			</div>
		</div>
		<div class="flex items-center space-x-4">
			<div class="flex-1">
				<label class="block text-sm font-medium text-gray-400 mb-1">Default Age Restriction</label>
				<select
					class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
					<option>None</option>
					<option selected>PG</option>
					<option>PG-13</option>
					<option>R</option>
				</select>
			</div>
			<button class="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2.5 rounded-lg font-medium transition mt-6">
				<i data-feather="plus" class="mr-2"></i> Add Filter
			</button>
		</div>
	</div>
</section>


<style lang="postcss">
		@reference "tailwindcss";
		@import "tailwindcss";
    .config-card {
        transition: all 0.3s ease;
    }

    .config-card:hover {
        transform: translateY(-3px);
    }

    .toggle-bg:after {
        content: '';
        @apply absolute top-0.5 left-0.5 bg-white border border-gray-300 rounded-full h-5 w-5 transition shadow-sm;
    }

    input:checked + .toggle-bg:after {
        transform: translateX(100%);
        @apply border-white;
    }

    input:checked + .toggle-bg {
        @apply bg-rose-500 border-rose-500;
    }
</style>
