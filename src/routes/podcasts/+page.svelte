<script>
	import Main from '$lib/components/Main.svelte';
	import Header from './subcomponents/Header.svelte';
	import NowPlaying from './subcomponents/NowPlaying.svelte';
	import Categories from './subcomponents/Categories.svelte';
	import Featured from './subcomponents/Featured.svelte';
	import RecentlyPlayed from './subcomponents/RecentlyPlayed.svelte';
	import Subscriptions from './subcomponents/Subscriptions.svelte';
</script>

<Main>

	<Header />

	<NowPlaying />

	<Categories />

	<Featured />

	<RecentlyPlayed />

	<Subscriptions />

</Main>
