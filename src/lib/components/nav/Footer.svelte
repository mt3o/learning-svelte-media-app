    <!-- Footer -->
    <footer class="border-t border-gray-800 py-8 px-6">
        <div class="container mx-auto">
            <div class="flex flex-col md:flex-row justify-between">
                <div class="mb-6 md:mb-0">
                    <div class="flex items-center space-x-2 mb-4">
                        <i data-feather="radio" class="text-rose-500"></i>
                        <span class="text-xl font-bold">MediaVerse</span>
                    </div>
                    <p class="text-gray-400 max-w-md">Your one-stop cosmic content destination for podcasts, videos, and audiobooks with family-friendly features.</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-8">
                    <div>
                        <h3 class="">Explore</h3>
                        <ul class="space-y-2">
                            <li><a href="podcasts.html" class="">Podcasts</a></li>
                            <li><a href="videos.html" class="">Videos</a></li>
<li><a href="audiobooks.html" class="">Audiobooks</a></li>
</ul>
                    </div>
                    <div>
                        <h3 class="">Account</h3>
                        <ul class="space-y-2">
                            <li><a href="#" class="">Profile</a></li>
                            <li><a href="#" class="">History</a></li>
                            <li><a href="#" class="">Statistics</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 class="">Support</h3>
                        <ul class="space-y-2">
                            <li><a href="#" class="">Help Center</a></li>
                            <li><a href="#" class="">Parental Guide</a></li>
                            <li><a href="#" class="">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p class="text-gray-400 mb-4 md:mb-0">© 2023 MediaVerse Hub. All rights reserved.</p>
                <div class="flex space-x-6">
                    <a href="#" class="">
                        <i data-feather="twitter"></i>
                    </a>
                    <a href="#" class="">
                        <i data-feather="facebook"></i>
                    </a>
                    <a href="#" class="">
                        <i data-feather="instagram"></i>
                    </a>
                    <a href="#" class="">
                        <i data-feather="github"></i>
                    </a>
                </div>
            </div>
        </div>
    </footer>
<style lang="postcss">
		@reference "tailwindcss";
		@import "tailwindcss";

    :global .light h3{
        @apply text-lg font-semibold mb-4 text-gray-100  text-shadow-md;
    }
    :global .dark h3{
        @apply text-lg font-semibold mb-4 text-gray-100;
    }
    a{
        @apply text-gray-400 hover:text-rose-800 transition;
    }
    :global .light  a{
        @apply text-gray-200 hover:text-rose-400 transition text-shadow-lg;
    }
    :global .dark  a{
        @apply text-gray-400 hover:text-rose-800 transition text-shadow-2xs;
    }
</style>
