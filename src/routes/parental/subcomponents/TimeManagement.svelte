<!-- Time Management -->
        <section class="mb-8">
            <h2 class="text-2xl font-bold mb-6 flex items-center">
                <i data-feather="clock" class="mr-2 text-amber-500"></i>
                Time Management
            </h2>
            <div class="glass-card p-6 rounded-lg">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 class="text-lg font-semibold mb-4">Daily Time Limits</h3>
                        <div class="flex items-center space-x-4">
                            <label class="flex-1">
                                <span class="block text-sm text-gray-400 mb-1">Weekdays</span>
                            </label>
                            <input type="number" value="2" min="0" max="24" class="w-20 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
                            <span class="text-gray-400">hours</span>
                        </div>
                        <div class="flex items-center space-x-4 mt-2">
                            <label class="flex-1">
                                <span class="block text-sm text-gray-400 mb-1">Weekends</span>
                            </label>
                            <input type="number" value="3" min="0" max="24" class="w-20 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
                            <span class="text-gray-400">hours</span>
                        </div>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold mb-4">Allowed Hours</h3>
                        <div class="flex items-center space-x-4">
                            <label class="flex-1">
                                <span class="block text-sm text-gray-400 mb-1">From</span>
                            </label>
                            <input type="time" value="08:00" class="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
                            <span class="text-gray-400">to</span>
                            <input type="time" value="20:00" class="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500">
                        </div>
                        <div class="mt-2">
                            <label class="flex items-center">
                                <input type="checkbox" class="mr-2 rounded text-rose-500 focus:ring-rose-500" checked>
                                <span class="text-gray-300">Apply same schedule every day</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </section>

  <style>


        input:checked + .toggle-bg:after {
            transform: translateX(100%);
            @apply border-white;
        }
        input:checked + .toggle-bg {
            @apply bg-rose-500 border-rose-500;
        }
    </style>
