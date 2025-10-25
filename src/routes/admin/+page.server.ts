
import type { PageServerLoad } from './$types';
import { cpuStatus } from '$lib/stores/cpu.svelte';

//@ts-ignore
const io = globalThis.io;

export const load = (async () => {

	setInterval(() => {
		io.emit('cpuStatus', cpuStatus());
	}, 1000);


	return {
		cpuStatus: cpuStatus(),
	};
}) satisfies PageServerLoad;
