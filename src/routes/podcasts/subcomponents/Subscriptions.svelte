<!-- Your Subscriptions -->
<section>
	<div class="flex justify-between items-center mb-6">
		<h2 class="text-2xl font-bold flex items-center">
			<i data-feather="bookmark" class="mr-2 text-amber-500"></i>
			Your Subscriptions
		</h2>
		<a href="#" class="text-rose-400 hover:text-rose-300 transition flex items-center">
			View All <i data-feather="chevron-right" class="ml-1"></i>
		</a>
	</div>
	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
		<!-- Subscription 1 -->
		<div class="podcast-card glass-card rounded-lg overflow-hidden cursor-pointer">
			<div class="relative">
				<img src="http://static.photos/technology/320x240/5" alt="AI Today" class="w-full h-48 object-cover">
				<div class="absolute top-2 right-2">
					<button class="text-rose-500 hover:text-rose-400 bg-black bg-opacity-70 rounded-full p-2">
						<i data-feather="bookmark" class="w-4 h-4"></i>
					</button>
				</div>
			</div>
			<div class="p-4">
				<h3 class="font-semibold mb-1">AI Today</h3>
				<p class="text-sm text-gray-400 mb-2">Artificial Intelligence news</p>
				<div class="flex justify-between items-center">
					<span class="text-xs text-gray-500">New episode</span>
					<button class="text-rose-500 hover:text-rose-400">
						<i data-feather="play"></i>
					</button>
				</div>
			</div>
		</div>

		<!-- Subscription 2 -->
		<div class="podcast-card glass-card rounded-lg overflow-hidden cursor-pointer">
			<div class="relative">
				<img src="http://static.photos/science/320x240/6" alt="Cosmic Journey" class="w-full h-48 object-cover">
				<div class="absolute top-2 right-2">
					<button class="text-rose-500 hover:text-rose-400 bg-black bg-opacity-70 rounded-full p-2">
						<i data-feather="bookmark" class="w-4 h-4"></i>
					</button>
				</div>
			</div>
			<div class="p-4">
				<h3 class="font-semibold mb-1">Cosmic Journey</h3>
				<p class="text-sm text-gray-400 mb-2">Astronomy and space exploration</p>
				<div class="flex justify-between items-center">
					<span class="text-xs text-gray-500">New episode</span>
					<button class="text-rose-500 hover:text-rose-400">
						<i data-feather="play"></i>
					</button>
				</div>
			</div>
		</div>

		<!-- Subscription 3 -->
		<div class="podcast-card glass-card rounded-lg overflow-hidden cursor-pointer">
			<div class="relative">
				<img src="http://static.photos/business/320x240/7" alt="Startup Stories" class="w-full h-48 object-cover">
				<div class="absolute top-2 right-2">
					<button class="text-rose-500 hover:text-rose-400 bg-black bg-opacity-70 rounded-full p-2">
						<i data-feather="bookmark" class="w-4 h-4"></i>
					</button>
				</div>
			</div>
			<div class="p-4">
				<h3 class="font-semibold mb-1">Startup Stories</h3>
				<p class="text-sm text-gray-400 mb-2">Entrepreneur interviews</p>
				<div class="flex justify-between items-center">
					<span class="text-xs text-gray-500">1 day ago</span>
					<button class="text-rose-500 hover:text-rose-400">
						<i data-feather="play"></i>
					</button>
				</div>
			</div>
		</div>

		<!-- Subscription 4 -->
		<div class="podcast-card glass-card rounded-lg overflow-hidden cursor-pointer">
			<div class="relative">
				<img src="http://static.photos/travel/320x240/8" alt="Food Explorer" class="w-full h-48 object-cover">
				<div class="absolute top-2 right-2">
					<button class="text-rose-500 hover:text-rose-400 bg-black bg-opacity-70 rounded-full p-2">
						<i data-feather="bookmark" class="w-4 h-4"></i>
					</button>
				</div>
			</div>
			<div class="p-4">
				<h3 class="font-semibold mb-1">Food Explorer</h3>
				<p class="text-sm text-gray-400 mb-2">Culinary adventures worldwide</p>
				<div class="flex justify-between items-center">
					<span class="text-xs text-gray-500">3 days ago</span>
					<button class="text-rose-500 hover:text-rose-400">
						<i data-feather="play"></i>
					</button>
				</div>
			</div>
		</div>
	</div>
</section>

    <style>

        .podcast-card {
            transition: all 0.3s ease;
        }
        .podcast-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
    </style>
