<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import MenuTop from '$lib/components/nav/MenuTop.svelte';
	import Footer from '$lib/components/nav/Footer.svelte';

	let { children } = $props();


</script>



<svelte:head>
	<link rel="icon" href={favicon} />

</svelte:head>



<MenuTop />



{@render children?.()}

<Footer />

		<style>
				:global {
						body{
								background-position: center;
								background-size: cover;
								background-attachment: fixed;
						}
						.dark body{
								background-image: url(https://xoart.link/1920/1080/nightsky/2);
						}
						.light body{
								background-image: url(https://xoart.link/1920/1080/sky/4);
						}
            #vanta-bg {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: -1;
                opacity: 0.2;
            }

            .glass-card {
                backdrop-filter: blur(16px) saturate(180%);
                -webkit-backdrop-filter: blur(16px) saturate(180%);
                background-color: rgba(17, 24, 39, 0.15);
                border-radius: 12px;
                border: 1px solid rgba(255, 255, 255, 0.125);
            }

            .content-card {
                transition: all 0.3s ease;
            }

            .content-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            }
        }
		</style>
