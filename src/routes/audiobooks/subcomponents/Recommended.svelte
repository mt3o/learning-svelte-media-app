<!-- Recommended Audiobooks -->
        <section>
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold flex items-center">
                    <i data-feather="book-open" class="mr-2 text-amber-500"></i>
                    Recommended Audiobooks
                </h2>
                <a href="#" class="text-rose-400 hover:text-rose-300 transition flex items-center">
                    View All <i data-feather="chevron-right" class="ml-1"></i>
                </a>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Book 1 -->
                <div class="book-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/books/320x320/2" alt="Book Cover" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Quantum Principles</h3>
                        <p class="text-gray-400 text-sm mb-2">By Maria Newton</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">8h 42m</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Book 2 -->
                <div class="book-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/books/320x320/3" alt="Book Cover" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Cosmic Voyage</h3>
                        <p class="text-gray-400 text-sm mb-2">By Neil Astro</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">12h 15m</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Book 3 -->
                <div class="book-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/books/320x320/4" alt="Book Cover" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">The Martian Diaries</h3>
                        <p class="text-gray-400 text-sm mb-2">By Andy Weirsen</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">10h 30m</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Book 4 -->
                <div class="book-card glass-card rounded-lg overflow-hidden cursor-pointer">
                    <img src="http://static.photos/books/320x320/5" alt="Book Cover" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h3 class="font-bold text-lg mb-1">Artificial Minds</h3>
                        <p class="text-gray-400 text-sm mb-2">By Ada Lovelace</p>
                        <div class="flex justify-between items-center">
                            <span class="text-xs text-gray-500">9h 08m</span>
                            <button class="text-rose-500 hover:text-rose-400 transition">
                                <i data-feather="play"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

 <style>

        .book-card {
            transition: all 0.3s ease;
        }
        .book-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
    </style>
