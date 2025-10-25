<!-- Popular Videos -->
        <section class="mb-8">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold flex items-center">
                    <i data-feather="trending-up" class="mr-2 text-amber-500"></i>
                    Popular Videos
                </h2>
                <a href="#" class="text-rose-400 hover:text-rose-300 transition flex items-center">
                    View All <i data-feather="chevron-right" class="ml-1"></i>
                </a>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Video Card 1 -->
                <div class="video-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/science/320x320/1" alt="Video Thumbnail" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">The Future of Space Travel</h3>
                        <p class="text-gray-400 text-sm mb-3">Exploring new propulsion technologies</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">12:42</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Video Card 2 -->
                <div class="video-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/technology/320x320/2" alt="Video Thumbnail" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Quantum Computing Explained</h3>
                        <p class="text-gray-400 text-sm mb-3">Understanding quantum mechanics</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">18:15</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Video Card 3 -->
                <div class="video-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/education/320x320/3" alt="Video Thumbnail" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Ancient Civilizations</h3>
                        <p class="text-gray-400 text-sm mb-3">Lost cities and their mysteries</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">42:08</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Video Card 4 -->
                <div class="video-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/health/320x320/4" alt="Video Thumbnail" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Meditation Techniques</h3>
                        <p class="text-gray-400 text-sm mb-3">For stress relief and focus</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">15:30</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

 <style>

        .video-card {
            transition: all 0.3s ease;
        }
        .video-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

    </style>
