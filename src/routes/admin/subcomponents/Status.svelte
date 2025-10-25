<script lang="ts">

	import type { CpuState } from '$lib/types/CpuState';

	export let state: CpuState;

	const formatMemory = (n: number) => {
		let unit='byte'

		if(n>1024){
			n/=1024;
			unit='kilobyte';
		}
		if(n>1024){
			n/=1024;
			unit='megabyte';
		}
		if(n>1024){
			n/=1024;
			unit='gigabyte';
		}
		if(n>1024){
			n/=1024;
			unit='terabyte';
		}

		return Intl.NumberFormat('en-US', {
		style: 'unit',
    unit: unit,
    unitDisplay: 'short',
    maximumFractionDigits: 2,
		}).format(n)
	}

</script>



<!-- Server Status -->
<section class="mb-8">
	<h2 class="text-2xl font-bold mb-6 flex items-center">
		<i data-feather="activity" class="mr-2 text-amber-500"></i>
		Server Status
	</h2>
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<div class="glass-card p-6 rounded-lg">
			<div class="flex items-center justify-between mb-4">
				<h3 class="font-semibold">Audiobookshelf</h3>
				<span class="px-2 py-1 bg-green-900 text-green-100 rounded-full text-xs">Online</span>
			</div>
			<div class="space-y-3">
				<div>
					<span class="text-sm text-gray-400">Version</span>
					<p class="font-medium">2.3.1</p>
				</div>
				<div>
					<span class="text-sm text-gray-400">Uptime</span>
					<p class="font-medium">12 days 4 hours</p>
				</div>
				<div>
					<span class="text-sm text-gray-400">Last Sync</span>
					<p class="font-medium">15 minutes ago</p>
				</div>
			</div>
		</div>
		<div class="glass-card p-6 rounded-lg">
			<div class="flex items-center justify-between mb-4">
				<h3 class="font-semibold">Library Stats</h3>
				<i data-feather="database" class="text-rose-500"></i>
			</div>
			<div class="space-y-3">
				<div>
					<span class="text-sm text-gray-400">Audiobooks</span>
					<p class="font-medium">1,248</p>
				</div>
				<div>
					<span class="text-sm text-gray-400">Podcasts</span>
					<p class="font-medium">342</p>
				</div>
				<div>
					<span class="text-sm text-gray-400">Authors</span>
					<p class="font-medium">876</p>
				</div>
			</div>
		</div>
		<div class="glass-card p-6 rounded-lg">
			<div class="flex items-center justify-between mb-4">
				<h3 class="font-semibold">System Resources</h3>
				<i data-feather="cpu" class="text-amber-500"></i>
			</div>
			<div class="space-y-3">
				<div>
					<span class="text-sm text-gray-400">CPU Usage</span>
					<div class="flex items-center space-x-2">
						<div class="w-full bg-gray-700 rounded-full h-2">
							<div class="bg-blue-500 h-2 rounded-full" style="width: {state?.result?.cpu ?? 0}%"></div>
						</div>
						<span class="text-xs">{state?.result?.cpu}%</span>
					</div>
				</div>
				<div>
					<span class="text-sm text-gray-400">Memory</span>
					<div class="flex items-center space-x-2">
						<div class="w-full bg-gray-700 rounded-full h-2">
							<div class="bg-purple-500 h-2 rounded-full" style="width: {state?.result?.memory?.percent??0}%"></div>
						</div>
						<span class="text-xs">{formatMemory(state?.result?.memory?.usedMB??0)} / {formatMemory(state?.result?.memory?.totalMB??0)}</span>
					</div>
				</div>
				<div>
					<span class="text-sm text-gray-400">Storage</span>
					<div class="flex items-center space-x-2">
						<div class="w-full bg-gray-700 rounded-full h-2">
							<div class="bg-green-500 h-2 rounded-full" style="width: 82%"></div>
						</div>
						<span class="text-xs">82%</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
