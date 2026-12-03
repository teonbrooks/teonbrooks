<!-- This is the global layout file; it "wraps" every page on the site. (Or more accurately: is the parent component to every page component on the site.) -->
<script>
	import { run } from 'svelte/legacy';

	import { siteTitle, siteDescription, siteAuthor, siteURL, faviconImage } from '$lib/config';
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { currentPage, isMenuOpen } from '$lib/assets/js/store';
	import { navItems } from '$lib/config';
	import { preloadCode } from '$app/navigation';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';
	let { data, children } = $props();

	const transitionIn = { delay: 150, duration: 150 }
	const transitionOut = { duration: 100 }
	
	/**
	 * Updates the global store with the current path. (Used for highlighting
	 * the current page in the nav, but could be useful for other purposes.)
	 **/
	run(() => {
		currentPage.set(data.path);
	});

	/**
	 * This pre-fetches all top-level routes on the site in the background for faster loading.
	 * https://kit.svelte.dev/docs/modules#$app-navigation-preloaddata
	 *
	 * Any route added in src/lib/config.js will be preloaded automatically. You can add your
	 * own preloadData() calls here, too.
	 **/
	onMount(() => {
		const navRoutes = navItems.map((item) => item.route);
		preloadCode(...navRoutes);
	});
</script>

<svelte:head>
	<meta name="author" content={siteAuthor}>
	<meta name="description" content="#nobridge">
	<!-- Favicon -->
	<link rel="icon" href="{siteURL}{faviconImage}" />
	<!-- OG -->
	<meta property="og:site_name" content={siteTitle} />
	<meta property="og:image" content="{siteURL}{faviconImage}" />
	<meta property="og:description" content={siteDescription} />
	<meta name="twitter:image" content="{siteURL}{faviconImage}" />
	<meta name="twitter:card" content="summary" />
	<link
		rel="alternate"
		type="application/rss+xml"
		title={siteTitle}
		href="{siteURL}/api/rss.xml"
	/>
	<!-- Identity -->
	<!-- Sifa.id -->
	<link rel="me" href="https://sifa.id/p/teonbrooks.com">
	<!-- Indieweb -->
	<link rel="openid.delegate" href="https://teonbrooks.com/" />
	<link rel="openid.server" href="https://openid.indieauth.com/openid" />
	<!-- GitHub -->
	<link href="https://github.com/teonbrooks" rel="me">
	<!-- h-card -->
	<link href="https://teonbrooks.com/" class="h-card u-url u-uid" rel="me" />
	<!-- Bluesky -->
	<link href="https://bsky.app/profile/teonbrooks.com" rel="me" />
	<!-- Bridgy -->
	<link href="https://brid.gy/bluesky/did:plc:yl7wcldipsfnjdww2jg5mnrv" rel="me" />
	<!-- Web Mentions -->
	<link rel="webmention" href="https://webmention.io/teonbrooks.com/webmention" />
	<!-- RSS -->
	<link href="/api/rss.xml" type="application/atom+xml" rel="alternate" title="Teon's Blog Feed">
	<!-- NeuroAI -->
	<link href="https://github.com/facebookresearch/neuroai" rel="me">
	<!-- Add Google Analytics -->
	<!-- Google tag (gtag.js) -->
	<script async src="https://www.googletagmanager.com/gtag/js?id=G-GREYXSYBVM"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag(){dataLayer.push(arguments);}
		gtag('js', new Date());

		gtag('config', 'G-GREYXSYBVM');
	</script>
</svelte:head>

<!--
	The below markup is used on every page in the site. The <slot> is where the page's
	actual contents will show up.
-->
<div class="grid min-h-screen grid-cols-1 grid-rows-[auto_1fr_auto]">
	<Header />
	{#key data.path}
		<main
			id="main"
			tabindex="-1"
			class="mx-auto my-24 max-w-[80dvw] min-w-[50dvw] px-4 focus:outline-none has-[article.post]:max-w-[90dvw] has-[#card]:mt-6 has-[#card]:max-w-full sm:has-[#card]:max-w-[80dvw] max-sm:has-[#card]:overflow-x-clip" in:fade|global={transitionIn} out:fade|global={transitionOut}>
			{@render children?.()}
		</main>
	{/key}
	<Footer />
</div>
