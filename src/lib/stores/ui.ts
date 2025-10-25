import { persisted } from 'svelte-persisted-store'

export const uitheme = persisted<'light'|'dark'>('ui-theme','light',{
	storage: 'session',
	syncTabs: true,
})
