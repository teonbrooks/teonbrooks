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
		breathe
		step={9}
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

	.passports {
		margin-bottom: calc(-1 * min(11rem, 18vw));
	}

	.passports :global(*) {
		max-width: none;
	}

	.passports :global(.fan.curved.breathe > li:hover),
	.passports :global(.fan.curved.breathe > li:focus-within) {
		animation: none;
	}

	.passports :global(.curved-host) {
		padding-inline: 0;
		padding-top: 0.5rem;
	}
</style>
