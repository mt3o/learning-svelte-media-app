<script lang="ts">
	import { io } from 'socket.io-client';

	import Header from './subcomponents/Header.svelte';
	import Main from '$lib/components/Main.svelte';
	import Tabs from './subcomponents/Tabs.svelte';

	import Status from './subcomponents/Status.svelte';
	import RecentActivity from './subcomponents/RecentActivity.svelte';

	import type { CpuState } from '$lib/types/CpuState.js';

	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const socket = io();


	let state = $state<CpuState>({
		error: false,
		result:data.cpuStatus,
	});


	socket.on('cpuStatus', (message) => {
		state = {
			error: false,
			result: message
		};
	}).on('error', (message) => {
		console.log("Socket failed", { message });
		// reconnect();
	});

</script>

<Main>
	<Header />
	<Tabs />

	<Status {state} />
	<RecentActivity />
</Main>
