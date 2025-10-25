<script>
	import { uitheme } from '$lib/stores/ui';
	import ThemeSwitch from '$lib/components/ThemeSwitch.svelte';
	import { SunIcon, MoonIcon, SettingsIcon, UserIcon} from 'svelte-feather-icons'
</script>
<nav class="border-b border-gray-800 py-4 px-6 flex justify-between items-center">
	<div class="flex items-center space-x-2">
		<i data-feather="radio" class="text-rose-500"></i>
		<span
			class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">MediaVerse</span>
	</div>
	<div class="hidden md:flex space-x-6">
		<a href="/" class="hover:text-rose-400 transition">Home</a>
		<a href="/podcasts" class="hover:text-rose-400 transition">Podcasts</a>
		<a href="/videos" class="hover:text-rose-400 transition">Videos</a>
		<a href="/audiobooks" class="hover:text-rose-400 transition">Audiobooks</a>
		<a href="/history" class="hover:text-rose-400 transition">History</a>
		<a href="/stats" class="hover:text-rose-400 transition">Stats</a>
		<a href="/admin" class="hover:text-amber-400 transition">Admin</a>
		<a href="/parental" class="hover:text-amber-400 transition">Parental panel</a>
	</div>
	<div class="flex items-center space-x-4">
		<button class="p-2 rounded-full hover:bg-gray-800 transition">
			<UserIcon />
		</button>
		<button class="p-2 rounded-full hover:bg-gray-800 transition">
			<SettingsIcon />
		</button>
		<ThemeSwitch>
			<button class="p-2 rounded-full hover:bg-gray-800 transition">
				{#if $uitheme === 'light'}<SunIcon/>{:else}<MoonIcon />{/if}
			</button>
		</ThemeSwitch>
	</div>
</nav>
