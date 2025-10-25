import {LayeredConfig} from 'config-layers';

type Config = {
	srv: {
		useMocks: boolean,
		useMock:{
			audiobookshelf: boolean,
		}
	},
	client: {

	}
}

const envint = (varname:string, base:number=10)=>{
	const value = process.env[varname];
	if(value===null || value===undefined)
		return undefined;
	const n = parseInt(value, base);
	if(isNaN(n)) {
		console.warn(`Failed to parse env var to int, assuming undefined`, { varname, value })
		return undefined;
	}
	return n;
}

const envbool = (varname:string)=>{
	const value = process.env[varname];
	if(value===null || value===undefined)
		return undefined;
	const v = value.trim().toLowerCase();
	if(['true', '1','t','y','yes'].includes(v))
		return true;
	if(['false', '0'].includes(v))
		return false;
	console.warn(`Failed to parse env var to bool, assuming undefined`,{varname, value})
	return undefined;
}

export const config = LayeredConfig.fromLayers<Config>([
	{name: 'defaults', config:{
			srv:{
				useMocks: false,
				useMock:{
					audiobookshelf: false,
				}

			}

	}},
	{name: 'env', config:{
			srv:{
				useMocks: envbool('USE_MOCKS'),
				useMock:{
					audiobookshelf: envbool('USE_MOCK_AUDIOBOOKSHELF'),
				}
			}
	}},
]);
