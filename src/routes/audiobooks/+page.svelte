<script>
	import Main from '$lib/components/Main.svelte';
	import AudiobookPlayer from './subcomponents/AudiobookPlayer.svelte';
	import Chapters from './subcomponents/Chapters.svelte';
	import Recommended from './subcomponents/Recommended.svelte';
	import ABSConfig from './subcomponents/ABSConfig.svelte';
</script>

<Main>

	<ABSConfig />

	<AudiobookPlayer />

	<Chapters />

	<Recommended />

</Main>
