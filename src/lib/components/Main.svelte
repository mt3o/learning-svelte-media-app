<script>
import MainPageHeader from '$lib/components/nav/MainPageHeader.svelte';
let { children } = $props();
// console.log(children());
</script>

<main class="container mx-auto px-4 py-8">
	<MainPageHeader />
	{@render children?.()}
</main>
