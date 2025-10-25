<script>
	import Main from '$lib/components/Main.svelte';
	import VideoPlayer from './subcomponents/VideoPlayer.svelte';
	import Categories from '../podcasts/subcomponents/Categories.svelte';
	import PopularVideos from './subcomponents/PopularVideos.svelte';
	import Subscribed from './subcomponents/Subscribed.svelte';
	import Latest from './subcomponents/Latest.svelte';
	import Recomended from './subcomponents/Recomended.svelte';
</script>

<Main>
	<VideoPlayer/>

	<Categories />

	<PopularVideos />

	<Subscribed />

	<Latest />

	<Recomended />

</Main>
