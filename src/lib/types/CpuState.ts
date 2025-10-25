import type { HostStatus } from '$lib/server/osinfo';

export type CpuState = {
		error?: boolean,
		result?: HostStatus,
	};
