<script>
	import { siteTitle } from '$lib/config';
	import BusinessCard from '$lib/components/BusinessCard.svelte';
	import { CardFan } from 'passports-cards';
	import { passportCards } from '$lib/content/passport-cards.js';
	let { data } = $props();

	let portfolio = $derived(data.portfolio);

</script>

<svelte:head>
	<!-- Can add custom head here -->
	<title>{siteTitle}</title>
</svelte:head>


<section class="passports" aria-labelledby="passports-heading">
	<h2 id="passports-heading" class="sr-only">My passports</h2>
	<CardFan
		cards={passportCards}
		font="inherit"
		mode="curved"
		align="center"
		breathe
		peek={0.6}
		step={13}
		radius={30}
		label="Sample cards from each of my passports"
	/>
</section>

<div id="card">
	<BusinessCard {...portfolio.id} src={portfolio.id.imageURL} />
</div>

<style>
	#card {
		position: relative;
		z-index: 1;
		display: grid;
		justify-content: center;
	}

	/* The package's own options set the arch, the overlap and the hover (peek, hitSlop, --ps-hover-*). */
	/* A fan wider than the card, so its end cards swing down past the card's sides. */
	.passports {
		--bleed: min(5rem, 8vw);
		width: calc(100% + 2 * var(--bleed));
		max-width: none;
		margin-inline: calc(-1 * var(--bleed));
		/* The fan ends level with the Scientist | Technologist | R+D line: nothing hangs below it beside the card. */
		--fan-stop: 9rem;
		clip-path: inset(-10rem -20rem calc(100% * 0.6 - var(--fan-stop)) -20rem);
		--ps-hover-scale: 1.1;
		--ps-hover-rise: 3.5rem;
		/* room beside the fan for a lifted end card, never more than there is between the fan and the window's edge */
		--ps-clip-margin: min(8rem, max(0px, calc((100vw - 100%) / 2 - 1rem)));
	}

	.passports :global(.curved-host) {
		padding-inline: 0;
		padding-top: 0.5rem;
	}
</style>
