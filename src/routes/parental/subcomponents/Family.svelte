<!-- Family Members -->
<section class="mb-8">
	<h2 class="text-2xl font-bold mb-6 flex items-center">
		<i data-feather="users" class="mr-2 text-amber-500"></i>
		Family Members
	</h2>
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
		<!-- Family Member 1 -->
		<div class="family-member-card glass-card p-6 rounded-lg">
			<div class="flex flex-col items-center text-center">
				<div
					class="w-20 h-20 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 flex items-center justify-center text-white text-2xl font-bold mb-4">
					JD
				</div>
				<h3 class="text-xl font-semibold">John Doe</h3>
				<p class="text-gray-400 text-sm mb-4">Parent</p>
				<div class="w-full">
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Content Restrictions</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Time Limits</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer">
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">Activity Reports</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
				</div>
			</div>
		</div>

		<!-- Family Member 2 -->
		<div class="family-member-card glass-card p-6 rounded-lg">
			<div class="flex flex-col items-center text-center">
				<div
					class="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold mb-4">
					SD
				</div>
				<h3 class="text-xl font-semibold">Sarah Doe</h3>
				<p class="text-gray-400 text-sm mb-4">Child (Age 12)</p>
				<div class="w-full">
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Content Restrictions</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Time Limits</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">Activity Reports</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
				</div>
			</div>
		</div>

		<!-- Family Member 3 -->
		<div class="family-member-card glass-card p-6 rounded-lg">
			<div class="flex flex-col items-center text-center">
				<div
					class="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center text-white text-2xl font-bold mb-4">
					MD
				</div>
				<h3 class="text-xl font-semibold">Mike Doe</h3>
				<p class="text-gray-400 text-sm mb-4">Child (Age 8)</p>
				<div class="w-full">
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Content Restrictions</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center mb-2">
						<span class="text-sm text-gray-400">Time Limits</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
					<div class="flex justify-between items-center">
						<span class="text-sm text-gray-400">Activity Reports</span>
						<label class="relative inline-flex items-center cursor-pointer">
							<input type="checkbox" value="" class="sr-only peer" checked>
							<div class="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer toggle-bg"></div>
						</label>
					</div>
				</div>
			</div>
		</div>

		<!-- Add New Member Card -->
		<div
			class="family-member-card glass-card p-6 rounded-lg border-2 border-dashed border-gray-700 hover:border-rose-400 transition cursor-pointer flex items-center justify-center">
			<div class="text-center">
				<div class="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 mx-auto mb-4">
					<i data-feather="plus" class="w-8 h-8"></i>
				</div>
				<h3 class="text-lg font-medium">Add Family Member</h3>
			</div>
		</div>
	</div>
</section>

<!-- Content Restrictions -->
<section class="mb-8">
	<h2 class="text-2xl font-bold mb-6 flex items-center">
		<i data-feather="lock" class="mr-2 text-amber-500"></i>
		Content Restrictions
	</h2>
	<div class="glass-card p-6 rounded-lg">
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			<div>
				<h3 class="text-lg font-semibold mb-4">Age Restrictions</h3>
				<select
					class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
					<option>No restrictions</option>
					<option selected>Family Friendly (PG)</option>
					<option>Teen (PG-13)</option>
					<option>Adult (18+)</option>
				</select>
			</div>
			<div>
				<h3 class="text-lg font-semibold mb-4">Blocked Categories</h3>
				<div class="space-y-2">
					<div class="flex items-center">
						<input type="checkbox" id="violence" class="mr-2 rounded text-rose-500 focus:ring-rose-500">
						<label for="violence" class="text-gray-300">Violence</label>
					</div>
					<div class="flex items-center">
						<input type="checkbox" id="explicit" class="mr-2 rounded text-rose-500 focus:ring-rose-500" checked>
						<label for="explicit" class="text-gray-300">Explicit Content</label>
					</div>
					<div class="flex items-center">
						<input type="checkbox" id="horror" class="mr-2 rounded text-rose-500 focus:ring-rose-500" checked>
						<label for="horror" class="text-gray-300">Horror</label>
					</div>
				</div>
			</div>
			<div>
				<h3 class="text-lg font-semibold mb-4">Block Specific Content</h3>
				<div class="flex">
					<input type="text" placeholder="Channel or title"
								 class="flex-grow bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
					<button class="bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded-r-lg">
						<i data-feather="plus"></i>
					</button>
				</div>
				<div class="mt-2 space-y-1">
					<div class="flex justify-between items-center bg-gray-800 px-2 py-1 rounded">
						<span>Horror Stories Podcast</span>
						<button class="text-gray-400 hover:text-rose-400">
							<i data-feather="x"></i>
						</button>
					</div>
					<div class="flex justify-between items-center bg-gray-800 px-2 py-1 rounded">
						<span>Explicit Lyrics Channel</span>
						<button class="text-gray-400 hover:text-rose-400">
							<i data-feather="x"></i>
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style lang="postcss">
		@reference "tailwindcss";
		@import "tailwindcss";


    .family-member-card {
        transition: all 0.3s ease;
    }

    .family-member-card:hover {
        transform: translateY(-5px);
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
