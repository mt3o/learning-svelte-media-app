<script>
    import Main from '$lib/components/Main.svelte';

    import MainPageQuickAccess from '$lib/components/nav/MainPageQuickAccess.svelte';
    import RecentActivity from '$lib/components/nav/RecentActivity.svelte';

</script>
<Main>
        <!-- Hero Section -->



        <MainPageQuickAccess />

        <!-- Recent Activity -->
        <RecentActivity />

        <!-- Family Section -->
        <section class="glass-card p-8 mb-12">
            <div class="flex flex-col md:flex-row items-center">
                <div class="md:w-1/2 mb-8 md:mb-0">
                    <h2 class="text-2xl font-bold mb-4 flex items-center">
                        <i data-feather="users" class="mr-2 text-amber-500"></i>
                        Family Content Management
                    </h2>
                    <p class="text-gray-400 mb-6">Keep your family safe with comprehensive parental controls and content filtering. Monitor what your children are watching and set appropriate restrictions.</p>
                    <div class="flex space-x-4">
                        <button class="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg font-medium transition">Setup Controls</button>
                        <button class="border border-gray-700 hover:bg-gray-800 px-6 py-3 rounded-lg font-medium transition">View Reports</button>
                    </div>
                </div>
                <div class="md:w-1/2 flex justify-center">
                    <img src="http://static.photos/family/640x360/7" alt="Family Content" class="rounded-lg shadow-xl">
                </div>
            </div>
        </section>


</Main>
