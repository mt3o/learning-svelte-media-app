import os from 'os';

export type MemoryUsage = {
  usedMB: number;
  totalMB: number;
  percent: number;
}

export type HostStatus = {
  memory: MemoryUsage;
  cpu: number;
}


export function getMemoryUsage():MemoryUsage {
  const total = os.totalmem();
  const free = os.freemem();
  const used = total - free;

  const usedMB = Number((used ).toFixed(1));
  const totalMB = Number((total ).toFixed(1));
  const percent = Math.round(total ? (used / total) * 100 : 0);

  return { usedMB, totalMB, percent };
}


export function getCPUUsage(): Promise<number>{

    const stats1 = getCPUInfo();
    const startIdle = stats1.idle;
    const startTotal = stats1.total;

    return new Promise(resolve=>{
			setTimeout(()=>{
				const stats2 = getCPUInfo();
        const endIdle = stats2.idle;
        const endTotal = stats2.total;

        const idle 	= endIdle - startIdle;
        const total 	= endTotal - startTotal;
        const perc	= idle / total;

				resolve (1 - perc);

			},1000);
		}) as Promise<number>;
}

function getCPUInfo(){
    const cpus = os.cpus();

    let user = 0;
    let nice = 0;
    let sys = 0;
    let idle = 0;
    let irq = 0;

    for(const cpu in cpus){
			// eslint-disable-next-line no-prototype-builtins
        if (!cpus.hasOwnProperty(cpu)) continue;
        user += cpus[cpu].times.user;
        nice += cpus[cpu].times.nice;
        sys += cpus[cpu].times.sys;
        irq += cpus[cpu].times.irq;
        idle += cpus[cpu].times.idle;
    }

    const total = user + nice + sys + idle + irq;

    return {
        'idle': idle,
        'total': total
    };
}
