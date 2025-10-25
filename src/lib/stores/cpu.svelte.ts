import { getCPUUsage, getMemoryUsage, type HostStatus } from '$lib/server/osinfo';

const calculate = async ()=>{
	return {
	memory: getMemoryUsage(),
	cpu: Math.round((await getCPUUsage()) * 100)
};
}

let cpu = $state<HostStatus>(await calculate());

setInterval(async () => {
	cpu = await calculate();
}, 1000);

export const cpuStatus = () => {
	return cpu;
};
