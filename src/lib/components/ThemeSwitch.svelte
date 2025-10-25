	<script>

		import { browser } from '$app/environment';
		import { uitheme } from '$lib/stores/ui';

		let { children } = $props();

		const onclick=()=>{
			let state = $uitheme;
			console.log('theme switch clicked|before', {$uitheme});
			switch(state){
				case 'dark':
					uitheme.set('light');
					document.querySelector('html')?.classList.remove('dark');
					document.querySelector('html')?.classList.add('light');
					break;
				case 'light':
					uitheme.set('dark');
					document.querySelector('html')?.classList.add('dark');
					document.querySelector('html')?.classList.remove('light');
			}
			console.log('theme switch clicked|after', {$uitheme});
		}

		if(browser){
		const html = document.querySelector('html');
		if(html){
			if($uitheme ==='dark'){
				html.classList.add('dark');
				html.classList.remove('light');
			}else{
				console.log('setting theme to light on start');
				html.classList.add('light');
				html.classList.remove('dark');
			}
		}
		}


	</script>

	<a href="#" {onclick}>
	{@render children?.()}
	</a>
