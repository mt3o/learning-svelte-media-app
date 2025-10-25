<!-- Now Playing -->
        <section class="glass-card p-4 mb-8">
            <div class="flex items-center">
                <div class="w-16 h-16 rounded-lg overflow-hidden mr-4 now-playing">
                    <img src="http://static.photos/technology/200x200/42" alt="Now Playing" class="w-full h-full object-cover">
                </div>
                <div class="flex-1">
                    <h3 class="font-semibold">Science Weekly</h3>
                    <p class="text-sm text-gray-400">Episode 42: The Future of Space Exploration</p>
                    <div class="flex items-center mt-1">
                        <div class="w-full bg-gray-700 rounded-full h-1.5 mr-2">
                            <div class="bg-rose-500 h-1.5 rounded-full" style="width: 45%"></div>
                        </div>
                        <span class="text-xs text-gray-400">23:45 / 52:30</span>
                    </div>
                </div>
                <div class="flex space-x-2">
                    <button class="p-2 rounded-full hover:bg-gray-800 transition">
                        <i data-feather="skip-back"></i>
                    </button>
                    <button class="p-2 rounded-full bg-rose-500 hover:bg-rose-600 transition">
                        <i data-feather="pause"></i>
                    </button>
                    <button class="p-2 rounded-full hover:bg-gray-800 transition">
                        <i data-feather="skip-forward"></i>
                    </button>
                </div>
            </div>
        </section>

    <style>


        .now-playing {
            animation: pulse 2s infinite;
        }
        @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.4); }
            70% { box-shadow: 0 0 0 10px rgba(244, 63, 94, 0); }
            100% { box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
        }
    </style>
